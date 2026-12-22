#!/usr/bin/env python3
"""Refresh only typed public fishing data. No source script is ever evaluated."""
import argparse
import base64
import gzip
import http.client
import io
import json
import math
import os
import re
import shutil
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

HOST = "bc-fishing-forecast.greykumquat131.chatgpt.site"
PACIFIC = ZoneInfo("America/Vancouver")
LIMIT = 24 * 1024 * 1024
CHUNK = re.compile(r"[a-f0-9]{12}-[0-9]{1,4}-[0-9]{4}-[0-9]{1,5}")
OUTLOOK = re.compile(r"outlook-([0-9]{4}-[0-9]{2}-[0-9]{2})")
FIXED = {"api/planner", "assets/shared.js", "assets/geography.js",
         "assets/weather-bulletins.js", "archive/index.js"}
PRIVATE = set("""__proto__ prototype constructor owner owner_id owner_email user_id
contributor_id share_id original_key original_url original_image rows_json contribution_json
transcription private_notes api_key token session_token password account_id vessel trip trip_id
set_id zero_inclusive_series conditions_known_before_set source_join_features source_context
authorization access_token secret cookie""".split())
ARRAYS = set("""sources bases events conditions rules quarter_shares fisheries
historical_deliveries archipelago research""".split())
OBJECTS = set("""tuna_fleet weekly economics governance habitat_grounds habitat_bounds
forage thermal_scenes benthic_habitat weather_map probability""".split())
LOCAL_SERIES = re.compile(r"\b(?:CHS|IWLS|Canadian Hydrographic Service)\b|(?:api-)?iwls\.dfo-mpo\.gc\.ca", re.I)
BAD_URL = re.compile(r"^\s*(?:javascript|vbscript|data|file):", re.I)


def check(ok, message):
    if not ok:
        raise ValueError(message)


def limited(stream):
    data = stream.read(LIMIT + 1)
    check(0 < len(data) <= LIMIT, "Empty or oversized public object")
    return data


def unzip(data):
    with gzip.GzipFile(fileobj=io.BytesIO(data)) as f:
        return limited(f)


def fetch(path):
    """No authentication, redirects, cookies, arbitrary hosts or arbitrary asset paths."""
    name = path[8:-3] if path.startswith("archive/") and path.endswith(".js") else ""
    check(path in FIXED or CHUNK.fullmatch(name) or OUTLOOK.fullmatch(name), "Unexpected source route")
    for attempt in range(3):
        conn = http.client.HTTPSConnection(HOST, timeout=45)
        try:
            conn.request("GET", "/" + path, headers={"Accept-Encoding": "gzip",
                        "Cache-Control": "no-cache", "User-Agent": "BC-Fishing-Public-Data/1.0"})
            response = conn.getresponse()
            if response.status == 429 or response.status >= 500:
                raise OSError(f"HTTP {response.status} for {path}")
            check(response.status == 200, f"HTTP {response.status} for {path}")
            mime = response.headers.get_content_type()
            expected = {"application/json"} if path == "api/planner" else {"text/javascript", "application/javascript"}
            check(mime in expected, f"Unexpected content type for {path}")
            encoding = response.getheader("Content-Encoding", "identity").lower()
            check(encoding in ("identity", "gzip"), "Unsupported content encoding")
            data = limited(response)
            return unzip(data) if encoding == "gzip" else data
        except (OSError, http.client.HTTPException, EOFError):
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)
        finally:
            conn.close()


def record(items):
    obj = {}
    for k, v in items:
        check(k not in obj and k.lower() not in PRIVATE, "Duplicate, unsafe or non-public field")
        obj[k] = v
    return obj


def finite(s):
    value = float(s)
    check(math.isfinite(value), "Invalid JSON number")
    return value


DECODER = json.JSONDecoder(object_pairs_hook=record, parse_float=finite, parse_constant=finite)


def safe(v):
    if isinstance(v, str):
        check(not BAD_URL.match(v.replace("\n", "").replace("\r", "").replace("\t", "")), "Unsafe URL")
    elif isinstance(v, dict):
        for i in v.values():
            safe(i)
    elif isinstance(v, list):
        for i in v:
            safe(i)
    return v


def parse(s):
    return safe(DECODER.decode(s))


def js(value):
    # Escape script delimiters without changing any data values.
    text = json.dumps(value, ensure_ascii=False, allow_nan=False, separators=(",", ":"))
    return re.sub(r"[<>&\u2028\u2029]", lambda m: "\\u%04x" % ord(m[0]), text)


def assignment(data, key, alone=False):
    source = data.decode("utf-8").strip()
    marker = "window." + key + "="
    check(source.count(marker) == 1, f"Missing or ambiguous {key}")
    before, _, rest = source.partition(marker)
    value, end = DECODER.raw_decode(rest)
    check(rest[end:].startswith(";"), f"Invalid boundary for {key}")
    if alone:
        check(not before and rest[end:] == ";", f"Unexpected code around {key}")
    return safe(value)


def day(value):
    d = date.fromisoformat(value)
    check(d.isoformat() == value, "Invalid ISO date")
    return d


def timestamp(v):
    t = datetime.fromisoformat(v.replace("Z", "+00:00"))
    check(t.tzinfo is not None, "Missing time zone")
    return t.astimezone(PACIFIC)


def count(n):
    return type(n) is int and n > 0


def table(values):
    return isinstance(values, list) and all(isinstance(row, dict) for row in values)


def validate_model(m, today):
    check(set(m) == ARRAYS | OBJECTS | {"as_of", "version"} and m["version"] == 1, "Unexpected model schema")
    issue = day(m["as_of"])
    check(today - timedelta(days=1) <= issue <= today, "Stale or future Pacific forecast date")
    check(all(table(m[k]) for k in ARRAYS) and all(isinstance(m[k], dict) for k in OBJECTS), "Invalid model fields")
    check(m["sources"] and m["bases"] and m["habitat_grounds"] and m["events"], "Incomplete model")
    for src in m["sources"]:
        check(src["name"] and re.match(r"^https://[^/@\s]+(?:/|$)", src["url"]), "Non-public source")
    ids = {f["id"] for f in m["fisheries"] if isinstance(f["name"], str) and f["name"]}
    check(len(ids) == len(m["fisheries"]) and len(ids) >= 233, "Incomplete or duplicate fisheries")
    check(all(m[k]["as_of"] == m["as_of"] for k in ("probability", "weekly", "governance")), "Mixed model dates")
    check(m["probability"]["version"] == 1 and m["probability"]["groundfish"]["forecasts"], "Missing probabilities")
    for row in m["events"] + m["rules"] + m["historical_deliveries"]:
        start = day(row["start"])
        check(row["end"] is None or start <= day(row["end"]), "Reversed date range")
    weather = m["weather_map"]
    check(weather["version"] == 1 and table(weather["frames"]) and table(weather["fallback"]), "Weather schema changed")
    for row in m["conditions"] + weather["frames"] + weather["fallback"]:
        check(row.get("metric") not in ("tide_daily_high", "tide_daily_low") and not
              LOCAL_SERIES.search(str(row.get("source", "")) + " " + str(row.get("url", ""))), "Local-only series")
    for row in m["conditions"]:
        check(day(row["day"]) <= day(row["end_day"]), "Invalid condition dates")
    available = set()
    for frame in weather["frames"]:
        if frame["kind"] != "grid forecast" or frame["layer"] not in ("wind", "waves"):
            continue
        valid = timestamp(frame["valid"])
        if valid.date() != issue or timestamp(frame["issue"]) > valid:
            continue
        grid = frame["grid"]
        wind = frame["layer"] == "wind"
        values = grid["uv" if wind else "values"]
        check(count(grid["nx"]) and count(grid["ny"]) and len(values) == grid["nx"] * grid["ny"], "Incomplete forecast grid")
        if any((isinstance(v, list) and len(v) == 2 and all(type(x) in (float, int) for x in v))
               if wind else type(v) in (float, int) for v in values):
            available.add(frame["layer"])
    check(available == {"wind", "waves"}, "No usable wind and wave forecasts on the issue date")
    return ids


def validate_sources(model, issues, nav, weather, index):
    issued = model["as_of"]
    check(table(issues) and issues and issues[0]["as_of"] == issued, "Planner and archive dates differ")
    dates = {}
    for row in issues:
        d = row["as_of"]
        check(set(row) == {"as_of", "start", "through", "count"} and count(row["count"]) and
              day(d) == day(row["start"]) <= day(row["through"]), "Invalid issue")
        dates[d] = row["count"]
    check(len(dates) == len(issues) and list(dates) == sorted(dates, reverse=True), "Disordered or duplicate issues")
    check(nav["version"] == 1 and table(nav["warnings"]) and type(nav["featureCount"]) is int
          and nav["featureCount"] >= len(nav["warnings"]), "Invalid navigation warnings")
    checked = timestamp(nav["checkedAt"])
    retrieved = timestamp(nav["retrievedAt"])
    check(checked <= retrieved + timedelta(minutes=5) and retrieved.date() <= day(issued),
          "Unexpected navigation warning timestamps")
    nav["live"] = False
    for warning in nav["warnings"]:
        check(warning["id"] and isinstance(warning["title"], str), "Invalid warning")
    check(weather["version"] == 1 and table(weather["bulletins"]), "Invalid weather bulletins")
    for row in weather["bulletins"]:
        check(row["id"] and row["location"] and timestamp(row["issuedAt"]).date() <= day(issued)
              and timestamp(row["expiresAt"]) > timestamp(row["issuedAt"]) and table(row["periods"]), "Invalid bulletin")
        for period in row["periods"]:
            day(period["date"])
    check(index["version"] == 1 and table(index["chunks"]) and index["chunks"] and
          index["sha256"] == model["probability"]["groundfish"]["release_sha256"] and
          re.fullmatch("[0-9a-f]{64}", index["sha256"]) and index["release"] == index["sha256"][:12], "Wrong DFO release")
    check(len(dates) + len(index["chunks"]) < 5000, "Oversized archive")
    chunks = {}
    totals = {"catch": 0, "effort": 0}
    for chunk in index["chunks"]:
        key = chunk["k"]
        check(CHUNK.fullmatch(key) and key not in chunks and count(chunk["n"]) and
              key.startswith(f"{index['release']}-{chunk['f']}-{chunk['y']}-"), "Malformed or duplicate DFO key")
        totals[index["files"][chunk["f"]]["dataset"]] += chunk["n"]
        chunks[key] = chunk["n"]
    check(all(n == index[k] and count(n) for k, n in totals.items()), "Incomplete DFO archive counts")
    return dates, chunks


def wrapper(key):
    match = OUTLOOK.fullmatch(key)
    if match:
        return 'window.BC_VINTAGES??={};window.BC_VINTAGES[' + js(match[1]) + ']=', ';'
    check(key == "index" or CHUNK.fullmatch(key), "Unrecognized archive key")
    return 'globalThis.bcGroundfishReceive(' + js(key) + ',', ');'


def archive_value(key, raw):
    start, end = wrapper(key)
    text = raw.decode("utf-8").strip()
    check(text.startswith(start) and text.endswith(end), "Unexpected archive wrapper for " + key)
    return parse(text[len(start):-len(end)])


def validate_archive(key, raw, expected, fisheries):
    payload = archive_value(key, raw)
    if OUTLOOK.fullmatch(key):
        rows = payload
        check(isinstance(rows, list) and len(rows) == expected and all(
            isinstance(r, list) and len(r) == 4 and all(isinstance(x, str) for x in r) and
            not re.search(r"Station (?:tide|tidal current) predictions", r[3]) for r in rows), "Invalid public outlook " + key)
        check(len({(r[0], r[1]) for r in rows}) == expected, "Duplicate outlook rows")
        if fisheries is not None:
            check({r[1] for r in rows} == fisheries, "Outlook missing fisheries")
    else:
        check(isinstance(payload, str), "Invalid DFO payload")
        rows = parse(unzip(base64.b64decode(payload, validate=True)).decode("utf-8"))
        check(isinstance(rows, list) and len(rows) == expected and all(isinstance(r, list) and len(r) == 11 and
              all(v is None or type(v) in (str, int, float) for v in r) for r in rows), "Invalid DFO records " + key)
    if OUTLOOK.fullmatch(key):
        return gzip.compress(js(payload).encode("utf-8"), compresslevel=6, mtime=0)
    start, end = wrapper(key)
    return (start + js(payload) + end).encode("utf-8")


def commit(output, stage, files):
    """All network and validation work has finished. Replace changed files, metadata last."""
    changed = []
    try:
        for name in files:
            src, dst = stage / name, output / name
            check(not dst.is_symlink() and not dst.parent.is_symlink(), "Refusing output symlink")
            backup = None
            if dst.exists():
                if dst.read_bytes() == src.read_bytes():
                    continue
                backup = stage / ("backup-" + str(len(changed)))
                shutil.copyfile(dst, backup)
            os.replace(src, dst)
            changed.append((dst, backup))
    except BaseException:
        for dst, backup in reversed(changed):
            if backup:
                os.replace(backup, dst)
            else:
                dst.unlink()
        raise


def refresh(output, get=fetch):
    output = Path(output)
    output.mkdir(parents=True, exist_ok=True)
    for name in ("assets", "archive"):
        check(not (output / name).is_symlink(), "Refusing output symlink")
        (output / name).mkdir(exist_ok=True)
    model = parse(get("api/planner").decode("utf-8"))
    ids = validate_model(model, datetime.now(PACIFIC).date())
    current = model["as_of"]
    previous = output / "edition.json"
    if previous.exists():
        old = parse(previous.read_text(encoding="utf-8"))
        check(day(old["as_of"]) <= day(current), "Refusing a forecast downgrade")
    issues = assignment(get("assets/shared.js"), "BC_ISSUES")
    nav = assignment(get("assets/geography.js"), "BC_NAV_WARNINGS")
    weather = assignment(get("assets/weather-bulletins.js"), "BC_WEATHER_BULLETINS", alone=True)
    index = archive_value("index", get("archive/index.js"))
    dates, chunks = validate_sources(model, issues, nav, weather, index)
    if previous.exists():
        check(timestamp(nav["checkedAt"]) >= timestamp(old["nav_checked_at"]), "Older navigation warnings")
    archived = {p.name[8:-8] for p in (output / "archive").glob("outlook-*.json.gz")}
    check(archived.issubset(dates), "Source dropped a previously issued forecast")
    info = dict(as_of=current, status="validated", through=issues[0]["through"], issues=len(issues),
                chunks=len(chunks), fisheries=len(ids), nav_checked_at=nav["checkedAt"],
                weather_bulletins=len(weather["bulletins"]), release=index["release"])
    with tempfile.TemporaryDirectory(prefix=".refresh-", dir=output.parent) as tmp:
        stage = Path(tmp)
        (stage / "archive").mkdir()
        (stage / "assets").mkdir()

        def prepare(item):
            key, n = item
            outlook = OUTLOOK.fullmatch(key)
            name = "archive/" + key + (".json.gz" if outlook else ".js")
            local = output / name
            latest = key == "outlook-" + current
            check(not local.is_symlink(), "Refusing archive symlink")
            previous_issue = outlook and previous.exists() and outlook[1] == old["as_of"]
            if local.is_file() and not (latest or previous_issue) and local.stat().st_size <= LIMIT:
                try:
                    data = local.read_bytes()
                    if outlook:
                        prefix, suffix = wrapper(key)
                        validate_archive(key, prefix.encode() + unzip(data) + suffix.encode(), n, None)
                    else:
                        data = validate_archive(key, data, n, None)
                except (ValueError, TypeError, OSError, EOFError):
                    data = None
            else:
                data = None
            if data is None:
                data = validate_archive(key, get("archive/" + key + ".js"), n, ids if latest else None)
            (stage / name).write_bytes(data)
            return name

        jobs = [("outlook-" + d, n) for d, n in dates.items()] + list(chunks.items())
        with ThreadPoolExecutor(max_workers=4) as pool:
            files = list(pool.map(prepare, jobs))
        start, end = wrapper("index")
        assets = {
            "archive/index.js": start + js(index) + end,
            "assets/snapshot.js": "window.BC_SNAPSHOT=" + js(model) + ";",
            "assets/map-index.js": "window.BC_MAP_INDEX=" + js({k: model[k] for k in
                ("as_of", "fisheries", "habitat_grounds", "rules")}) + ";",
            "assets/weather-bulletins.js": "window.BC_WEATHER_BULLETINS=" + js(weather) + ";",
            "assets/edition.js": "window.BC_ISSUES=" + js(issues) + ";window.BC_NAV_WARNINGS=" + js(nav) + ";",
            "edition.json": js(info) + "\n",
        }
        for name, text in assets.items():
            (stage / name).write_text(text, encoding="utf-8")
        commit(output, stage, files + list(assets))
    return info


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path("public"))
    print(js(refresh(parser.parse_args().output)))
