import assert from 'node:assert/strict';
import { readFileSync, readdirSync, lstatSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { Script } from 'node:vm';
import { gunzipSync } from 'node:zlib';

const root = 'public';
const read = name => readFileSync(join(root,name),'utf8');
const paths = new Set();
const metadata = JSON.parse(read('edition.json'));
const source = 'https://bc-fishing-forecast.greykumquat131.chatgpt.site';
const base = new URL('https://evanburkosky.github.io/bc-fishing-forecast/');
let size = 0;
function scan(dir) {
  for (const name of readdirSync(dir)) {
    const abs = join(dir,name);
    const s = lstatSync(abs);
    const path = relative(root,abs);
    assert(!s.isSymbolicLink(),path);
    if (s.isDirectory()) {
      assert(['archive','assets'].includes(path), path);
      scan(abs);
      continue;
    }
    assert(s.isFile() && s.size < 40*1024*1024,path);
    size += s.size;
    assert(/^(?:[a-z-]+\.html|edition\.json|\.nojekyll|assets\/[a-z-]+\.(?:js|css|zip|svg)|archive\/(?:index\.js|[a-f0-9]{12}-\d+-\d{4}-\d+\.js|outlook-\d{4}-\d{2}-\d{2}\.json\.gz))$/.test(path),path);
    paths.add(path);
    if(/\.(?:js|json|css|html|svg)$/.test(path)) {
      const text=read(path);
      assert(!/(?:\/Users\/|file:\/\/\/|@gmail\.com|-----BEGIN [A-Z ]*PRIVATE KEY-----|gh[pousr]_[\w-]{30,}|sk-proj-[\w-]{40,})/i.test(text),path);
      if(name.endsWith('.js'))new Script(text,{filename:path});
    }
  }
}
scan(root);
const pages = [...paths].filter(p=>p.endsWith('.html'));
assert.equal(pages.length,17);
assert(paths.has('index.html'));
for (const html of pages) {
  const text=read(html);
  assert(text.includes('data-runtime="static"'),html);
  assert(!/<iframe|http-equiv=['"]refresh/i.test(text),html);
  for (const [,attr,link] of text.matchAll(/\b(href|src)="([^"]+)"/g)) {
    const url=new URL(link,new URL(html,base));
    if(url.origin===base.origin) {
      assert(url.pathname.startsWith(base.pathname),html+' escapes project '+link);
      const file=url.pathname.slice(base.pathname.length);
      assert(paths.has(file),html+' missing '+link);
    } else {
      assert(attr==='href' && url.protocol==='https:',html+' unexpected resource '+link);
      if(url.hostname.endsWith('.chatgpt.site')) {
        assert([source+'/membership',source+'/logbook'].includes(url.href));
      }
    }
  }
  if(text.includes('assets/shared.js')) {
    assert(text.indexOf('assets/edition.js')>=0 && text.indexOf('assets/edition.js')<text.indexOf('assets/shared.js'),html);
  }
}
function value(name,marker) {
  const t=read('assets/'+name+'.js');
  assert(t.startsWith(marker) && t.endsWith(';'));
  return JSON.parse(t.slice(marker.length,-1));
}
const current=value('snapshot','window.BC_SNAPSHOT=');
const map=value('map-index','window.BC_MAP_INDEX=');
assert.equal(current.as_of,metadata.as_of);
assert.equal(map.as_of,current.as_of);
assert.deepEqual(current.fisheries,map.fisheries);
assert.equal(current.fisheries.length,metadata.fisheries);
assert.equal(metadata.status,'validated');
const issues=JSON.parse(read('assets/edition.js').split(';window.BC_NAV_WARNINGS=')[0].slice('window.BC_ISSUES='.length));
assert.equal(issues[0].as_of,metadata.as_of);
assert.equal(issues[0].through,metadata.through);
assert.equal(metadata.issues,issues.length);
assert.equal([...paths].filter(p=>p.endsWith('.gz')).length,issues.length);
for (const issue of issues) {
  const file='archive/outlook-'+issue.as_of+'.json.gz';
  assert(paths.has(file));
  const rows=JSON.parse(gunzipSync(readFileSync(join(root,file)),{maxOutputLength:24*1024*1024}).toString());
  assert.equal(rows.length,issue.count,file);
}
assert.equal([...paths].filter(p=>p.startsWith('archive/'+metadata.release+'-')).length,metadata.chunks);
for(const file of ['weather-bulletins.js','vessel-backtest-worker.js','neural-voice.js','map-data-sources.zip'])assert(existsSync(join(root,'assets',file)));
assert(!read('assets/logbook.js').includes('/api/'));
assert(!read('assets/start.js').includes('/api/'));
assert(read('logbook.html').includes(source+'/logbook'));
assert(read('membership.html').includes(source+'/membership'));
assert(!read('assets/shared.js').includes('window.BC_ISSUES='));
assert(!read('assets/geography.js').includes('window.BC_NAV_WARNINGS='));
assert(size<900*1024*1024,'Pages build is near its size limit');
console.log({pages:pages.length,files:paths.size,bytes:size, ...metadata});

