/* tiny-voca and the Dizione phonemizer
Code: https://github.com/n4ze3m/tiny-voca/tree/b1088725a65b55253ff225bff693a2929ed95c71/js
Model: https://huggingface.co/n4ze3m/tiny-voca/tree/5fe06641d0afecb3c04bc9faca2cf64d9b2b1600
English dictionary and homograph data carry their upstream notices.

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

CMU Pronouncing Dictionary
Copyright (C) 1993-2015 Carnegie Mellon University. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions
are met:

1. Redistributions of source code must retain the above copyright
   notice, this list of conditions and the following disclaimer.
   The contents of this file are deemed to be source code.

2. Redistributions in binary form must reproduce the above copyright
   notice, this list of conditions and the following disclaimer in
   the documentation and/or other materials provided with the
   distribution.

This work was supported in part by funding from the Defense Advanced
Research Projects Agency, the Office of Naval Research and the National
Science Foundation of the United States of America, and by member
companies of the Carnegie Mellon Sphinx Speech Consortium. We acknowledge
the contributions of many volunteers to the expansion and improvement of
this dictionary.

THIS SOFTWARE IS PROVIDED BY CARNEGIE MELLON UNIVERSITY ``AS IS'' AND
ANY EXPRESSED OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL CARNEGIE MELLON UNIVERSITY
NOR ITS EMPLOYEES BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */
/* tiny-voca + Dizione, https://github.com/n4ze3m/tiny-voca/tree/b1088725a65b55253ff225bff693a2929ed95c71/js
   ES modules wrapped for use in a standalone classic Web Worker.
   Copyright the respective upstream contributors. See included license notices. */
const neuralRuntime = (() => {
"use strict";
const modules = {};
// js/dizione/symbols.js
modules["symbols"] = (() => {
class ValueError extends Error {
  constructor(message) { super(message); this.name = "ValueError"; }
}

const PAD = "<pad>", BOS = "<bos>", EOS = "<eos>", SP = "<sp>", UNK = "<unk>";
const SPECIALS = [PAD, BOS, EOS, SP, UNK];
const PUNCTUATION = [",", ".", "?", "!", ";", ":", '"', "'", "(", ")", "—", "…"];
const CONSONANTS = ["p", "b", "t", "d", "k", "ɡ", "f", "v", "θ", "ð", "s", "z", "ʃ", "ʒ", "h",
                           "m", "n", "ŋ", "l", "ɹ", "j", "w", "tʃ", "dʒ", "ɾ", "ʔ"];
const VOWELS = ["ə", "ɐ", "ɚ", "ᵻ", "ɪ", "i", "iː", "ɛ", "æ", "ʌ", "ɑː", "ɔ", "ɔː", "ʊ", "uː", "ɜː",
                       "eɪ", "aɪ", "ɔɪ", "oʊ", "aʊ", "iə", "oː",
                       "ɑːɹ", "ɔːɹ", "oːɹ", "ɪɹ", "ɛɹ", "ʊɹ", "aɪɚ", "aɪə", "əl", "n̩"];
const PHONES = [...CONSONANTS, ...VOWELS];
const SYMBOLS = [...SPECIALS, ...PUNCTUATION, ...PHONES];
const SYMBOL_TO_ID = new Map(SYMBOLS.map((symbol, index) => [symbol, index]));
const PHONE_SET = new Set(PHONES);
const VOWEL_SET = new Set(VOWELS);
const STRESS_MARKS = { 1: "ˈ", 2: "ˌ" };

function tokenize(pieces) {
  const symbols = [BOS], stress = [0], unknown = [];
  for (const [punctuation, value] of pieces) {
    if (punctuation) {
      if (symbols.at(-1) !== value) { symbols.push(value); stress.push(0); }
      continue;
    }
    for (const word of value) {
      if (PHONE_SET.has(symbols.at(-1)) || symbols.at(-1) === UNK) { symbols.push(SP); stress.push(0); }
      for (const [phone, level] of word) {
        if (PHONE_SET.has(phone)) { symbols.push(phone); stress.push(level); }
        else { unknown.push(phone); symbols.push(UNK); stress.push(0); }
      }
    }
  }
  symbols.push(EOS);
  stress.push(0);
  if (!symbols.some((symbol) => PHONE_SET.has(symbol) || symbol === UNK)) throw new ValueError("the text has nothing to pronounce");
  return { symbols, ids: symbols.map((symbol) => SYMBOL_TO_ID.get(symbol)), stress, unknown };
}
return {ValueError, PAD, SPECIALS, PUNCTUATION, CONSONANTS, VOWELS, PHONES, SYMBOLS, SYMBOL_TO_ID, PHONE_SET, VOWEL_SET, STRESS_MARKS, tokenize};
})();
// js/dizione/pyre.js
modules["pyre"] = (() => {
const IGNORECASE = 2;
const MULTILINE = 8;
const DOTALL = 16;
const ASCII = 256;

const raw = String.raw;
const SPACE = raw`\t-\r\x1c-\x20\x85\xa0\u{1680}\u{2000}-\u{200a}\u{2028}\u{2029}\u{202f}\u{205f}\u{3000}`;
const CATEGORIES = {
  d: [raw`\p{Nd}`, "0-9"],
  w: [raw`\p{L}\p{N}_`, "A-Za-z0-9_"],
  s: [SPACE, raw`\t-\r\x20`],
};
const OTHER_DIGITS =
  raw`\xb2\xb3\xb9\u{1369}-\u{1371}\u{19da}\u{2070}\u{2074}-\u{2079}\u{2080}-\u{2089}\u{2460}-\u{2468}\u{2474}-\u{247c}` +
  raw`\u{2488}-\u{2490}\u{24ea}\u{24f5}-\u{24fd}\u{24ff}\u{2776}-\u{277e}\u{2780}-\u{2788}\u{278a}-\u{2792}` +
  raw`\u{10a40}-\u{10a43}\u{10e60}-\u{10e68}` +
  raw`\u{11052}-\u{1105a}\u{1f100}-\u{1f10a}`;
const SAME_UPPER =
  "69 131|73 17F|B5 3BC|345 3B9 1FBE|390 1FD3|3B0 1FE3|3B2 3D0|3B5 3F5|3B8 3D1|3BA 3F0|3C0 3D6|3C1 3F1|3C2 3C3|3C6 3D5|" +
  "432 1C80|434 1C81|43E 1C82|441 1C83|442 1C84 1C85|44A 1C86|463 1C87|1C88 A64B|1E61 1E9B|FB05 FB06";
const FIXES = new Map();
for (const group of SAME_UPPER.split("|")) {
  const codes = group.split(" ").map((code) => parseInt(code, 16));
  for (const code of codes) FIXES.set(code, codes.filter((other) => other !== code));
}
const ESCAPES = { n: 10, t: 9, r: 13, f: 12, v: 11, a: 7 };
const MAX_DIGITS = 4300;

const ALPHA = /^\p{L}+$/u;
const DECIMAL = /^\p{Nd}+$/u;
const DIGIT = new RegExp(`^[\\p{Nd}${OTHER_DIGITS}]+$`, "u");
const ALNUM = /^[\p{L}\p{N}]+$/u;
const SPACES = new RegExp(`^[${SPACE}]+$`, "u");
const NOT_SPACE = new RegExp(`[^${SPACE}]+`, "gu");
const LEFT_SPACE = new RegExp(`^[${SPACE}]+`, "u");
const RIGHT_SPACE = new RegExp(`[${SPACE}]+$`, "u");
const UPPER = /\p{Uppercase}/u;
const LOWER = /\p{Lowercase}/u;
const NOT_UPPER = /[\p{Lowercase}\p{Lt}]/u;
const NOT_LOWER = /[\p{Uppercase}\p{Lt}]/u;
const NOT_ASCII = /[^\x00-\x7f]/;
const INTEGER = /^([-+]?)(\p{Nd}+(?:_\p{Nd}+)*)$/u;

function error(name, message = "") {
  const raised = new Error(message);
  raised.name = name;
  return raised;
}

const isalpha = (text) => ALPHA.test(text);
const isdecimal = (text) => DECIMAL.test(text);
const isdigit = (text) => DIGIT.test(text);
const isalnum = (text) => ALNUM.test(text);
const isspace = (text) => SPACES.test(text);
const isascii = (text) => !NOT_ASCII.test(text);
const isupper = (text) => UPPER.test(text) && !NOT_UPPER.test(text);
const islower = (text) => LOWER.test(text) && !NOT_LOWER.test(text);

const len = (text) => {
  let count = 0;
  for (const _ of text) count += 1;
  return count;
};
const chars = (text) => Array.from(text);
const ord = (char) => char.codePointAt(0);

function chr(code) {
  if (!(code >= 0 && code <= 0x10ffff)) throw error("ValueError", "chr() arg not in range(0x110000)");
  return String.fromCodePoint(code);
}

function charAt(text, offset) {
  return offset >= 0 && offset < text.length ? String.fromCodePoint(text.codePointAt(offset)) : "";
}

function charBefore(text, offset) {
  if (offset <= 0 || offset > text.length) return "";
  const low = text.charCodeAt(offset - 1);
  if (low >= 0xdc00 && low <= 0xdfff && offset > 1) {
    const high = text.charCodeAt(offset - 2);
    if (high >= 0xd800 && high <= 0xdbff) return text.slice(offset - 2, offset);
  }
  return text[offset - 1];
}

function tail(text, count) {
  let start = text.length;
  for (let left = count; left > 0 && start > 0; left--) start -= charBefore(text, start).length;
  return text.slice(start);
}

function item(list, index) {
  const place = index < 0 ? index + list.length : index;
  if (!(place >= 0 && place < list.length)) throw error("IndexError", "list index out of range");
  return list[place];
}

function compare(a, b) {
  const left = Array.from(a);
  const right = Array.from(b);
  for (let index = 0; index < left.length && index < right.length; index++) {
    const difference = left[index].codePointAt(0) - right[index].codePointAt(0);
    if (difference) return difference;
  }
  return left.length - right.length;
}

function divmod(a, b) {
  const quotient = Math.floor(a / b);
  return [quotient, a - quotient * b];
}

function fields(text) {
  return text.match(NOT_SPACE) || [];
}

function strippers(characters) {
  const set = new Set(characters);
  return [(text) => {
    let start = 0;
    while (start < text.length && set.has(charAt(text, start))) start += charAt(text, start).length;
    return text.slice(start);
  }, (text) => {
    let end = text.length;
    while (end > 0 && set.has(charBefore(text, end))) end -= charBefore(text, end).length;
    return text.slice(0, end);
  }];
}

function lstrip(text, characters = null) {
  return characters === null ? text.replace(LEFT_SPACE, "") : strippers(characters)[0](text);
}

function rstrip(text, characters = null) {
  return characters === null ? text.replace(RIGHT_SPACE, "") : strippers(characters)[1](text);
}

function strip(text, characters = null) {
  return lstrip(rstrip(text, characters), characters);
}

function partition(text, separator) {
  const at = text.indexOf(separator);
  return at < 0 ? [text, "", ""] : [text.slice(0, at), separator, text.slice(at + separator.length)];
}

function rpartition(text, separator) {
  const at = text.lastIndexOf(separator);
  return at < 0 ? ["", "", text] : [text.slice(0, at), separator, text.slice(at + separator.length)];
}

function ljust(text, width, fill = " ") {
  return text + fill.repeat(Math.max(0, width - len(text)));
}

function combining(char) {
  const last = String.fromCodePoint(0x345);
  if ("\u{f73}\u{f75}\u{f81}".includes(char)) return false;
  return char === last || (last + char).normalize("NFD") !== last + char.normalize("NFD");
}

function digitValue(char) {
  const code = char.codePointAt(0);
  if (code < 0x80) return code - 48;
  let zero = code;
  while (DECIMAL.test(String.fromCodePoint(zero - 1))) zero -= 1;
  return (code - zero) % 10;
}

function int(text) {
  const found = INTEGER.exec(strip(String(text)));
  if (!found) throw error("ValueError", `invalid literal for int() with base 10: '${text}'`);
  const figures = Array.from(found[2].replaceAll("_", ""), digitValue).join("");
  if (figures.length > MAX_DIGITS) throw error("ValueError", "Exceeds the limit (4300 digits) for integer string conversion");
  const number = Number(figures);
  if (Number.isSafeInteger(number)) return found[1] === "-" ? -number : number;
  return found[1] === "-" ? -BigInt(figures) : BigInt(figures);
}

function lowerCode(code) {
  return String.fromCodePoint(code).toLowerCase().codePointAt(0);
}

function upperCode(code) {
  return String.fromCodePoint(code).toUpperCase().codePointAt(0);
}

function isCased(code, ascii) {
  if (ascii) return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
  return code !== lowerCode(code) || code !== upperCode(code);
}

let lowered = null;

function loweredTo(code) {
  if (lowered === null) {
    lowered = new Map();
    for (let other = 0; other < 0x20000; other++) {
      if (other >= 0xd800 && other <= 0xdfff) continue;
      const low = lowerCode(other);
      if (low === other) continue;
      if (!lowered.has(low)) lowered.set(low, []);
      lowered.get(low).push(other);
    }
  }
  return (lowerCode(code) === code ? [code] : []).concat(lowered.get(code) || []);
}

function caseless(codes, ascii) {
  const out = new Set();
  for (const code of codes) {
    if (ascii) {
      out.add(code);
      if (isCased(code, true)) out.add(code ^ 32);
      continue;
    }
    const low = lowerCode(code);
    for (const same of [low].concat(FIXES.get(low) || [])) for (const other of loweredTo(same)) out.add(other);
  }
  return [...out].sort((a, b) => a - b);
}

function parse(pattern, flags) {
  const text = Array.from(pattern);
  const names = new Map();
  let at = 0;
  let groups = 0;

  const fail = (message) => error("ValueError", `${message} at position ${at} of the pattern ${pattern}`);
  const eat = (char) => {
    if (text[at] !== char) return false;
    at += 1;
    return true;
  };
  const expect = (char) => {
    if (!eat(char)) throw fail(`missing ${char}`);
  };
  const until = (char) => {
    const start = at;
    while (at < text.length && text[at] !== char) at += 1;
    if (at >= text.length) throw fail(`missing ${char}`);
    at += 1;
    return text.slice(start, at - 1).join("");
  };
  const hex = (size) => {
    const value = text.slice(at, at + size).join("");
    if (value.length !== size || !/^[0-9a-fA-F]+$/.test(value)) throw fail("bad escape");
    at += size;
    return parseInt(value, 16);
  };
  const number = () => {
    const start = at;
    while (at < text.length && /^[0-9]$/.test(text[at])) at += 1;
    return text.slice(start, at).join("");
  };
  const group = (name) => {
    if (/^[0-9]+$/.test(name)) return Number(name);
    if (!names.has(name)) throw fail(`unknown group name ${name}`);
    return names.get(name);
  };

  function escape(inClass) {
    const char = text[at++];
    if (char === undefined) throw fail("bad escape");
    if ("dDwWsS".includes(char)) return { type: "category", kind: char.toLowerCase(), negate: char !== char.toLowerCase() };
    if (char === "x") return { type: "char", code: hex(2) };
    if (char === "u") return { type: "char", code: hex(4) };
    if (char === "U") return { type: "char", code: hex(8) };
    if (char === "0") return { type: "char", code: 0 };
    if (char in ESCAPES) return { type: "char", code: ESCAPES[char] };
    if (inClass) {
      if (char === "b") return { type: "char", code: 8 };
    } else {
      if (char === "b" || char === "B") return { type: "boundary", negate: char === "B" };
      if (char === "A") return { type: "start" };
      if (char === "Z") return { type: "end", last: true };
      if (/^[1-9]$/.test(char)) {
        const second = /^[0-9]$/.test(text[at] || "") ? text[at++] : "";
        return { type: "same", group: Number(char + second) };
      }
    }
    if (/^[A-Za-z0-9]$/.test(char)) throw fail(`bad escape \\${char}`);
    return { type: "char", code: char.codePointAt(0) };
  }

  function set(mode) {
    const node = { type: "set", negate: eat("^"), items: [], caseless: mode.caseless, ascii: mode.ascii };
    let first = true;
    for (;;) {
      if (at >= text.length) throw fail("unterminated character set");
      if (text[at] === "]" && !first) break;
      first = false;
      const low = text[at] === "\\" ? (at++, escape(true)) : { type: "char", code: text[at++].codePointAt(0) };
      if (low.type === "char" && text[at] === "-" && at + 1 < text.length && text[at + 1] !== "]") {
        at += 1;
        const high = text[at] === "\\" ? (at++, escape(true)) : { type: "char", code: text[at++].codePointAt(0) };
        if (high.type !== "char" || high.code < low.code) throw fail("bad character range");
        node.items.push({ type: "range", from: low.code, to: high.code });
      } else {
        node.items.push(low);
      }
    }
    at += 1;
    return node;
  }

  function scoped(mode) {
    const letters = { i: "caseless", a: "ascii", s: "dotall", m: "multiline", u: null };
    const changed = { ...mode };
    let value = true;
    for (;;) {
      const char = text[at++];
      if (char === ":" || char === ")") {
        if (char === ")") throw fail("flags for the whole pattern are given as an argument");
        return changed;
      }
      if (char === "-") value = false;
      else if (char in letters) {
        if (letters[char]) changed[letters[char]] = value;
      } else throw fail("unknown flag");
    }
  }

  function open(mode) {
    if (!eat("?")) {
      const index = ++groups;
      return { type: "group", kind: "capture", index, body: choice(mode) };
    }
    const char = text[at++];
    if (char === ":") return { type: "group", kind: "plain", body: choice(mode) };
    if (char === "=" || char === "!") return { type: "group", kind: char === "=" ? "ahead" : "notAhead", body: choice(mode) };
    if (char === "<") {
      const next = text[at++];
      if (next !== "=" && next !== "!") throw fail("unknown extension");
      return { type: "group", kind: next === "=" ? "behind" : "notBehind", body: choice(mode) };
    }
    if (char === "P") {
      if (eat("=")) {
        const node = { type: "same", group: group(until(")")) };
        at -= 1;
        return node;
      }
      expect("<");
      const name = until(">");
      const index = ++groups;
      names.set(name, index);
      return { type: "group", kind: "capture", index, body: choice(mode) };
    }
    if (char === "(") {
      const node = { type: "if", group: group(until(")")), yes: branch(mode), no: [] };
      if (eat("|")) node.no = branch(mode);
      return node;
    }
    if (char === "#") {
      until(")");
      at -= 1;
      return { type: "group", kind: "plain", body: { type: "choice", branches: [[]] } };
    }
    if (char === ">") throw fail("atomic groups are not supported");
    at -= 1;
    return { type: "group", kind: "plain", body: choice(scoped(mode)) };
  }

  function repeat(node) {
    const start = at;
    let least = 0;
    let most = Infinity;
    if (eat("*")) most = Infinity;
    else if (eat("+")) least = 1;
    else if (eat("?")) most = 1;
    else if (eat("{")) {
      const low = number();
      const comma = eat(",");
      const high = comma ? number() : low;
      if (!eat("}") || (low === "" && high === "")) {
        at = start;
        return null;
      }
      least = low === "" ? 0 : Number(low);
      most = high === "" ? Infinity : Number(high);
    } else return null;
    const lazy = eat("?");
    if (!lazy && text[at] === "+") throw fail("possessive repeats are not supported");
    return { type: "repeat", node, least, most, lazy };
  }

  function branch(mode) {
    const nodes = [];
    while (at < text.length && text[at] !== "|" && text[at] !== ")") {
      const char = text[at++];
      let node;
      if (char === "(") {
        node = open(mode);
        expect(")");
      } else if (char === "[") node = set(mode);
      else if (char === ".") node = { type: "any", dotall: mode.dotall };
      else if (char === "^") node = { type: "start", multiline: mode.multiline };
      else if (char === "$") node = { type: "end", multiline: mode.multiline };
      else if (char === "\\") node = escape(false);
      else node = { type: "char", code: char.codePointAt(0) };
      if (node.type === "char" || node.type === "category" || node.type === "boundary" || node.type === "same") {
        node.caseless = mode.caseless;
        node.ascii = mode.ascii;
      }
      const repeated = "*+?{".includes(text[at] || " ") ? repeat(node) : null;
      nodes.push(repeated || node);
    }
    return nodes;
  }

  function choice(mode) {
    const branches = [branch(mode)];
    while (eat("|")) branches.push(branch(mode));
    return { type: "choice", branches };
  }

  const tree = choice({
    caseless: Boolean(flags & IGNORECASE),
    ascii: Boolean(flags & ASCII),
    dotall: Boolean(flags & DOTALL),
    multiline: Boolean(flags & MULTILINE),
  });
  if (at < text.length) throw fail("unbalanced parenthesis");
  return { tree, groups, names };
}

function quote(code) {
  const char = String.fromCodePoint(code);
  return /^[A-Za-z0-9]$/.test(char) ? char : `\\u{${code.toString(16)}}`;
}

function listed(codes) {
  let out = "";
  for (let index = 0; index < codes.length; index++) {
    let end = index;
    while (end + 1 < codes.length && codes[end + 1] === codes[end] + 1) end += 1;
    out += end > index + 1 ? `${quote(codes[index])}-${quote(codes[end])}` : quote(codes[index]) + (end > index ? quote(codes[end]) : "");
    index = end;
  }
  return out;
}

function contains(node, index) {
  if (node.type === "group") return (node.kind === "capture" && node.index === index) || node.body.branches.some((nodes) => nodes.some((inner) => contains(inner, index)));
  if (node.type === "repeat") return contains(node.node, index);
  return false;
}

function build(parsed, shift) {
  const map = Array.from({ length: parsed.groups + 1 }, () => []);
  const latest = new Map();
  let count = shift;
  map[0].push(0);

  const category = (node) => CATEGORIES[node.kind][node.ascii ? 1 : 0];

  function setSource(node) {
    let codes = [];
    let simple = "";
    const others = [];
    let cased = false;
    for (const part of node.items) {
      if (part.type === "category") {
        const inner = CATEGORIES[part.kind][node.ascii ? 1 : 0];
        if (part.negate) others.push(`[^${inner}]`);
        else simple += inner;
      } else if (!node.caseless) {
        simple += part.type === "char" ? quote(part.code) : `${quote(part.from)}-${quote(part.to)}`;
      } else {
        const from = part.type === "char" ? part.code : part.from;
        const to = part.type === "char" ? part.code : part.to;
        for (let code = from; code <= to; code++) {
          codes.push(code);
          cased = cased || isCased(code, node.ascii);
        }
      }
    }
    if (codes.length) simple += listed(cased ? caseless(codes, node.ascii) : codes.sort((a, b) => a - b));
    if (!others.length) return `[${node.negate ? "^" : ""}${simple}]`;
    const any = (simple ? [`[${simple}]`] : []).concat(others).join("|");
    return node.negate ? `(?:(?!${any})[^])` : `(?:${any})`;
  }

  function one(node) {
    if (node.type === "char") {
      if (!node.caseless || !isCased(node.code, node.ascii)) return quote(node.code);
      const codes = caseless([node.code], node.ascii);
      return codes.length === 1 ? quote(codes[0]) : `[${listed(codes)}]`;
    }
    if (node.type === "category") return `[${node.negate ? "^" : ""}${category(node)}]`;
    if (node.type === "set") return setSource(node);
    if (node.type === "any") return node.dotall ? "[^]" : "[^\\n]";
    if (node.type === "start") return node.multiline ? "(?<![^\\n])" : "^";
    if (node.type === "end") return node.last ? "$" : node.multiline ? "(?=\\n|$)" : "(?=\\n?$)";
    if (node.type === "boundary") {
      const word = `[${CATEGORIES.w[node.ascii ? 1 : 0]}]`;
      return node.negate
        ? `(?:(?<=${word})(?=${word})|(?<!${word})(?!${word}))`
        : `(?:(?<=${word})(?!${word})|(?<!${word})(?=${word}))`;
    }
    if (node.type === "same") {
      if (node.caseless) throw error("ValueError", "a group repeated without regard to case is not supported");
      if (!latest.has(node.group)) throw error("ValueError", `group ${node.group} is repeated before it is closed`);
      return `(?:\\${latest.get(node.group)})`;
    }
    if (node.type === "repeat") {
      const inner = one(node.node);
      const unit = ["char", "category", "set", "any", "group"].includes(node.node.type) && !/^\(\?<?[=!]/.test(inner) ? inner : `(?:${inner})`;
      const most = node.most === Infinity ? "" : String(node.most);
      const times =
        node.least === 0 && node.most === Infinity ? "*"
        : node.least === 1 && node.most === Infinity ? "+"
        : node.least === 0 && node.most === 1 ? "?"
        : node.least === node.most ? `{${node.least}}` : `{${node.least},${most}}`;
      return unit + times + (node.lazy ? "?" : "");
    }
    if (node.type === "group") {
      if (node.kind === "capture") {
        const index = ++count;
        map[node.index].push(index);
        const inner = any(node.body);
        latest.set(node.index, index);
        return `(${inner})`;
      }
      const opening = { plain: "(?:", ahead: "(?=", notAhead: "(?!", behind: "(?<=", notBehind: "(?<!" }[node.kind];
      return `${opening}${any(node.body)})`;
    }
    throw error("ValueError", "a test for a group can only follow that group in the same sequence");
  }

  function sequence(nodes) {
    const at = nodes.findIndex((node) => node.type === "if");
    if (at < 0) return nodes.map(one).join("");
    const test = nodes[at];
    const where = nodes.findIndex((node, index) => index < at && contains(node, test.group));
    if (where < 0) throw error("ValueError", "a test for a group can only follow that group in the same sequence");
    const holder = nodes[where];
    const head = nodes.slice(0, where);
    const middle = nodes.slice(where + 1, at);
    const rest = nodes.slice(at + 1);
    const optional = holder.type === "repeat" && holder.least === 0 && holder.most === 1;
    if (!optional && !(holder.type === "group" && holder.kind === "capture" && holder.index === test.group)) {
      throw error("ValueError", "a test for a group needs that group to be optional or always present");
    }
    if (!optional) return sequence([...head, holder, ...middle, ...test.yes, ...rest]);
    const present = [holder.node, ...middle, ...test.yes, ...rest];
    const absent = [...middle, ...test.no, ...rest];
    const order = holder.lazy ? [absent, present] : [present, absent];
    return `${sequence(head)}(?:${order.map(sequence).join("|")})`;
  }

  function any(node) {
    return node.branches.map(sequence).join("|");
  }

  const source = any(parsed.tree);
  return { source: shift ? `(?=([^]*))(?:${source})(?!\\1)` : source, map };
}

function translate(pattern, flags = 0) {
  const parsed = parse(pattern, flags);
  const { source, map } = build(parsed, 0);
  return { source, flags: "u", groups: parsed.groups, names: Object.fromEntries(parsed.names), map };
}

function toRegExp(pattern, flags = 0, jsFlags = "gu") {
  return new RegExp(translate(pattern, flags).source, jsFlags.includes("u") ? jsFlags : jsFlags + "u");
}

class Match {
  constructor(pattern, regex, found, text) {
    this.re = pattern;
    this.regex = regex;
    this.found = found;
    this.string = text;
    this.from = found.index;
    this.to = found.index + found[0].length;
    this.spans = null;
  }

  place(id) {
    const index = typeof id === "string" ? this.re.names.get(id) : id;
    if (index === undefined || !(index >= 0 && index <= this.re.groups)) throw error("IndexError", "no such group");
    for (const place of this.regex.map[index]) if (this.found[place] !== undefined) return place;
    return -1;
  }

  value(id) {
    const place = this.place(id);
    return place < 0 ? null : this.found[place];
  }

  group(...ids) {
    if (ids.length === 0) return this.found[0];
    return ids.length === 1 ? this.value(ids[0]) : ids.map((id) => this.value(id));
  }

  groups(missing = null) {
    const out = [];
    for (let index = 1; index <= this.re.groups; index++) out.push(this.value(index) ?? missing);
    return out;
  }

  groupdict(missing = null) {
    const out = {};
    for (const [name, index] of this.re.names) out[name] = this.value(index) ?? missing;
    return out;
  }

  span(id = 0) {
    if (id === 0) return [this.from, this.to];
    const place = this.place(id);
    if (place < 0) return [-1, -1];
    if (this.spans === null) {
      const twin = this.re.twin(this.regex);
      twin.lastIndex = this.from;
      this.spans = twin.exec(this.string).indices;
    }
    return this.spans[place];
  }

  start(id = 0) {
    return this.span(id)[0];
  }

  end(id = 0) {
    return this.span(id)[1];
  }
}

class Pattern {
  constructor(pattern, flags = 0) {
    this.pattern = pattern;
    this.flags = flags;
    this.parsed = parse(pattern, flags);
    this.groups = this.parsed.groups;
    this.names = this.parsed.names;
    const { source, map } = build(this.parsed, 0);
    this.source = source;
    this.map = map;
    this.made = new Map();
    this.twins = new Map();
  }

  regex(kind) {
    if (!this.made.has(kind)) {
      let regex;
      if (kind === "search") regex = new RegExp(this.source, "gu");
      else if (kind === "match") regex = new RegExp(this.source, "yu");
      else if (kind === "full") regex = new RegExp(`(?:${this.source})$`, "yu");
      else {
        const { source, map } = build(this.parsed, 1);
        regex = new RegExp(source, "yu");
        regex.map = map;
      }
      regex.map = regex.map || this.map;
      this.made.set(kind, regex);
    }
    return this.made.get(kind);
  }

  twin(regex) {
    if (!this.twins.has(regex)) this.twins.set(regex, new RegExp(regex.source, "dyu"));
    return this.twins.get(regex);
  }

  run(kind, text, start) {
    const regex = this.regex(kind);
    regex.lastIndex = start;
    const found = regex.exec(text);
    return found === null ? null : new Match(this, regex, found, text);
  }

  search(text, start = 0) {
    return this.run("search", text, start);
  }

  match(text, start = 0) {
    return this.run("match", text, start);
  }

  fullmatch(text) {
    return this.run("full", text, 0);
  }

  finditer(text) {
    const out = [];
    let at = 0;
    while (at <= text.length) {
      const found = this.run("search", text, at);
      if (found === null) break;
      out.push(found);
      at = found.to;
      if (found.to > found.from) continue;
      const more = this.run("advance", text, at);
      if (more !== null) {
        out.push(more);
        at = more.to;
      } else {
        at += Math.max(1, charAt(text, at).length);
      }
    }
    return out;
  }

  findall(text) {
    return this.finditer(text).map((found) => (this.groups === 0 ? found.group(0) : this.groups === 1 ? found.value(1) ?? "" : found.groups("")));
  }

  sub(replacement, text) {
    const found = this.finditer(text);
    if (!found.length) return text;
    const fill = typeof replacement === "function" ? replacement : template(replacement);
    let out = "";
    let at = 0;
    for (const match of found) {
      out += text.slice(at, match.from) + fill(match);
      at = match.to;
    }
    return out + text.slice(at);
  }

  split(text) {
    const out = [];
    let at = 0;
    for (const match of this.finditer(text)) {
      out.push(text.slice(at, match.from), ...match.groups());
      at = match.to;
    }
    out.push(text.slice(at));
    return out;
  }
}

function template(text) {
  const parts = [];
  const pattern = /\\(?:g<([^>]*)>|([1-9][0-9]?)|([\s\S]))|([^\\]+)/g;
  for (const [, name, index, escaped, plain] of text.matchAll(pattern)) {
    if (plain !== undefined) parts.push(plain);
    else if (name !== undefined) parts.push({ group: /^[0-9]+$/.test(name) ? Number(name) : name });
    else if (index !== undefined) parts.push({ group: Number(index) });
    else if (escaped in ESCAPES) parts.push(String.fromCodePoint(ESCAPES[escaped]));
    else if (escaped === "\\") parts.push("\\");
    else if (/^[A-Za-z0-9]$/.test(escaped)) throw error("ValueError", `bad escape \\${escaped}`);
    else parts.push("\\" + escaped);
  }
  return (match) => parts.map((part) => (typeof part === "string" ? part : match.value(part.group) ?? "")).join("");
}

const compiled = new Map();

function compile(pattern, flags = 0) {
  if (pattern instanceof Pattern) return pattern;
  const key = flags + ":" + pattern;
  let made = compiled.get(key);
  if (made === undefined) {
    if (compiled.size >= 2000) compiled.clear();
    made = new Pattern(pattern, flags);
    compiled.set(key, made);
  }
  return made;
}

const search = (pattern, text, flags = 0) => compile(pattern, flags).search(text);
const match = (pattern, text, flags = 0) => compile(pattern, flags).match(text);
const fullmatch = (pattern, text, flags = 0) => compile(pattern, flags).fullmatch(text);
const finditer = (pattern, text, flags = 0) => compile(pattern, flags).finditer(text);
const findall = (pattern, text, flags = 0) => compile(pattern, flags).findall(text);
const sub = (pattern, replacement, text, flags = 0) => compile(pattern, flags).sub(replacement, text);
const split = (pattern, text, flags = 0) => compile(pattern, flags).split(text);

function escape(text) {
  return text.replace(/[()[\]{}?*+\-|^$\\.&~# \t\n\r\v\f]/g, "\\$&");
}
return {IGNORECASE, MULTILINE, DOTALL, ASCII, error, isalpha, isdecimal, isdigit, isalnum, isspace, isascii, isupper, islower, len, chars, ord, chr, charAt, charBefore, tail, item, compare, divmod, fields, lstrip, rstrip, strip, partition, rpartition, ljust, combining, int, translate, toRegExp, compile, search, match, fullmatch, finditer, findall, sub, split, escape};
})();
// js/dizione/align.js
modules["align"] = (() => {
const MAX_RUN = 4, UNSEEN = -14.0;

const base = (symbol) => symbol.replace(/[012]+$/, "");

class Aligner {
  constructor(table) {
    this.table = new Map(Object.entries(table).map(([phone, runs]) => [phone, new Map(Object.entries(runs))]));
  }

  score(phone, run) {
    const value = this.table.get(phone)?.get(run);
    return value !== undefined && value !== null ? value : UNSEEN - 2.0 * Math.abs(run.length - 1);
  }

  align(word, symbols) {
    const phones = symbols.map(base), letters = word.length, count = phones.length;
    if (!count || letters > MAX_RUN * count) return null;
    const low = -1e18;
    const best = Array.from({ length: count + 1 }, () => new Array(letters + 1).fill(low));
    const step = Array.from({ length: count + 1 }, () => new Array(letters + 1).fill(0));
    best[0][0] = 0.0;
    for (let j = 1; j <= count; j++) {
      const phone = phones[j - 1], previous = best[j - 1], row = best[j], trace = step[j];
      for (let i = 0; i <= letters; i++) {
        for (let k = 0; k <= Math.min(MAX_RUN, i); k++) {
          if (previous[i - k] > low) {
            const value = previous[i - k] + this.score(phone, word.slice(i - k, i));
            if (value > row[i]) { row[i] = value; trace[i] = k; }
          }
        }
      }
    }
    if (best[count][letters] <= low) return null;
    const runs = [];
    for (let j = count, i = letters; j > 0; j--) {
      const k = step[j][i];
      runs.push(word.slice(i - k, i));
      i -= k;
    }
    return runs.reverse();
  }
}
return {base, Aligner};
})();
// js/dizione/convert.js
modules["convert"] = (() => {
const { PHONE_SET, VOWEL_SET, STRESS_MARKS, ValueError } = modules["symbols"];
const { base } = modules["align"];

const ARPA_VOWELS = new Set("AA AE AH AO AW AY EH ER EY IH IY OW OY UH UW".split(" "));
const CONSONANTS = { B: "b", CH: "tʃ", D: "d", DH: "ð", F: "f", G: "ɡ", HH: "h", JH: "dʒ", K: "k", L: "l",
                            M: "m", N: "n", NG: "ŋ", P: "p", R: "ɹ", S: "s", SH: "ʃ", T: "t", TH: "θ", V: "v",
                            W: "w", Y: "j", Z: "z", ZH: "ʒ" };
const FULL_VOWELS = { AA: "ɑː", AE: "æ", AH: "ʌ", AO: "ɔː", AW: "aʊ", AY: "aɪ", EH: "ɛ", ER: "ɜː", EY: "eɪ",
                      IH: "ɪ", IY: "iː", OW: "oʊ", OY: "ɔɪ", UH: "ʊ", UW: "uː" };
const ARPABET = new Set([...Object.keys(CONSONANTS), ...[...ARPA_VOWELS].flatMap((vowel) => ["0", "1", "2"].map((digit) => vowel + digit))]);
const SIBILANTS = new Set(["S", "Z", "SH", "ZH", "CH", "JH"]);
const VOWEL_LETTERS = new Set("aeiouy");
const FORCE_SPELLINGS = ["forc", "ford", "sword", "worn", "torn", "sworn", "borne", "shorn", "pork", "divorc"];
const PREFIXES = ["dis", "mis", "un", "in", "re", "non", "over", "pre"];
const WEAK_PREFIXES = ["be", "de", "re", "pre"];
const IRE_ENDINGS = ["ing", "ings", "ingly", "able", "y", "er", "ers", "est"];
const starts = (text, ...options) => options.some((option) => text.startsWith(option));

const isArpabet = (symbols) => symbols.length > 0 && symbols.every((symbol) => ARPABET.has(symbol));

const vowelLetters = (run) => [...run].filter((letter) => VOWEL_LETTERS.has(letter)).join("");

const toText = (phones) => phones.map(([phone, stress]) => (STRESS_MARKS[stress] || "") + phone).join(" ");

function fromText(text) {
  const phones = [];
  for (const unit of text.trim().split(/\s+/).filter(Boolean)) {
    const stress = unit[0] === "ˈ" ? 1 : unit[0] === "ˌ" ? 2 : 0, phone = stress ? unit.slice(1) : unit;
    if (!PHONE_SET.has(phone)) throw new ValueError(`'${phone}' is not a phone of the inventory`);
    if (stress && !VOWEL_SET.has(phone)) throw new ValueError(`stress mark on the consonant '${phone}'`);
    phones.push([phone, stress]);
  }
  return phones;
}

class Word {
  constructor(word, arpabet, runs) {
    this.word = word;
    this.bases = arpabet.map(base);
    this.stress = arpabet.map((symbol) => ("012".includes(symbol.at(-1)) ? Number(symbol.at(-1)) : null));
    arpabet.forEach((symbol, i) => {
      if (!(this.bases[i] in CONSONANTS) && !ARPA_VOWELS.has(this.bases[i])) throw new ValueError(`'${symbol}' is not an ARPABET symbol`);
    });
    this.aligned = runs !== null && runs !== undefined;
    this.runs = this.aligned ? [...runs] : arpabet.map(() => "");
    this.starts = [];
    let position = 0;
    for (const run of this.runs) { this.starts.push(position); position += run.length; }
    this.count = this.bases.length;
  }

  base(i) { return i >= 0 && i < this.count ? this.bases[i] : null; }
  vowel(i) { return i >= 0 && i < this.count && ARPA_VOWELS.has(this.bases[i]); }
  unstressed(i) { return this.vowel(i) && !this.stress[i]; }
  letters(i) { return vowelLetters(this.runs[i]); }
  before(i) { return this.aligned ? this.word.slice(0, this.starts[i]) : ""; }
  after(i) { return this.aligned ? this.word.slice(this.starts[i] + this.runs[i].length) : ""; }
  endsWith(i, ...symbols) { return this.bases.slice(i + 1).join(" ") === symbols.join(" "); }
  firstVowel(i) { return !this.bases.slice(0, i).some((name) => ARPA_VOWELS.has(name)); }

  nextVowelStress(i) {
    for (let j = i + 1; j < this.count; j++) if (ARPA_VOWELS.has(this.bases[j])) return this.stress[j];
    return null;
  }

  weakPrefix(i) {
    return this.aligned && this.firstVowel(i) && this.letters(i) === "e" && starts(this.word, ...WEAK_PREFIXES)
      && ["b", "d", "r", "pr"].includes(this.before(i));
  }
}

function northOrForce(w, i, beforeVowel) {
  if (!w.aligned) return "ɔː";
  const spelled = w.letters(i);
  if (["oa", "oo", "ou"].includes(spelled)) return "oː";
  if (spelled !== "o") return "ɔː";
  const run = w.runs[i], tail = run.slice(run.indexOf("o") + 1) + w.after(i), rest = tail.slice(1);
  if (!beforeVowel) {
    if (rest.startsWith("e")) return "oː";
    if (w.before(i).endsWith("p") && rest.startsWith("t")) return "oː";
    return FORCE_SPELLINGS.some((spelling) => w.word.includes(spelling)) ? "oː" : "ɔː";
  }
  if (rest.startsWith("r")) return "ɔː";
  if (["y", "ies", "ied", "a", "as", "ah", "er", "ers"].includes(rest) || starts(rest, "ia", "io", "iu", "ing", "age")) return "oː";
  return "ɔː";
}

function weakI(w, i) {
  const nxt = w.base(i + 1), nxt2 = w.base(i + 2);
  if (nxt === "F" && nxt2 === "AH" && w.base(i + 3) === "L") return "i";
  if ((nxt === "T" && nxt2 === "IY") || (nxt === "B" && ["AH", "L"].includes(nxt2)) || (nxt === "F" && nxt2 === "AY")) return "ᵻ";
  if (nxt === "T" && w.endsWith(i, "T") && ["R", "ER"].includes(w.base(i - 1)) && w.word.endsWith("ite")) return "ᵻ";
  return "ɪ";
}

function weakE(w, i) {
  const nxt = w.base(i + 1), prev = w.base(i - 1);
  if (nxt === "T" && (w.endsWith(i, "T") || w.endsWith(i, "T", "S"))) return prev === "L" ? "ə" : prev === "R" ? "ᵻ" : "ɪ";
  if (nxt === "S" && (w.endsWith(i, "S", "T") || w.endsWith(i, "S", "T", "L", "IY"))) return "ɪ";
  if (nxt === "JH") return "ɪ";
  if (nxt === "K" && w.base(i + 2) === "T") return "ɛ";
  if (nxt === "D" && w.endsWith(i, "D")) return "ɪ";
  return "ə";
}

function inflection(w, i) {
  if (i + 1 >= w.count || (w.aligned && !(w.runs[i] + w.runs[i + 1]).includes("e"))) return false;
  const nxt = w.base(i + 1), prev = w.base(i - 1);
  if (nxt === "D" && ["T", "D"].includes(prev) && (w.endsWith(i, "D") || w.endsWith(i, "D", "L", "IY"))) return true;
  return nxt === "Z" && SIBILANTS.has(prev) && w.endsWith(i, "Z");
}

function firstSyllable(w, i) {
  if (!w.aligned || !w.firstVowel(i) || !w.nextVowelStress(i)) return null;
  const word = w.word;
  if (i === 0 && word.startsWith("e")) {
    if (word.startsWith("ex")) return "ɛ";
    if (["n", "m", "s"].includes(word.slice(1, 2)) && word.slice(2, 3) && !VOWEL_LETTERS.has(word[2]) && word[2] !== word[1]) return "ɛ";
    return "ɪ";
  }
  if (w.weakPrefix(i)) {
    if (word.startsWith("pre") || (word.startsWith("be") && ["c", "g"].includes(word.slice(2, 3)))) return "ɪ";
    return "ᵻ";
  }
  if (w.letters(i) === "i" && word.startsWith("di") && word.length > 3 && !VOWEL_LETTERS.has(word[2])
      && word[2] !== "s" && VOWEL_LETTERS.has(word[3])) return "ᵻ";
  return null;
}

function reduced(w, i) {
  const name = w.bases[i], spelled = w.letters(i), nxt = w.base(i + 1), prev = w.base(i - 1);
  if (name === "IH" && nxt === "NG") return "ɪ";
  if (inflection(w, i)) return "ᵻ";
  if (name === "AH") {
    if (prev === "Y" && (w.runs[i - 1] + w.runs[i]).includes("u")) return "ʊ";
    if (i === 0 && w.word.startsWith("a")) return "ɐ";
    if (i === 0 && nxt === "N" && w.word.startsWith("un")) return "ʌ";
    if (spelled === "a" && PREFIXES.includes(w.before(i)) && w.runs[i].startsWith("a")) return "ɐ";
  }
  const prefix = firstSyllable(w, i);
  if (prefix) return prefix;
  if (spelled === "e" && ["K", "G"].includes(nxt) && w.runs[i + 1].startsWith("x") && w.nextVowelStress(i)) return "ɛ";
  if (["i", "ai", "ui", "y"].includes(spelled)) return weakI(w, i);
  if (spelled === "e") return weakE(w, i);
  if (spelled === "a") {
    if (nxt === "JH" || (nxt === "N" && w.base(i + 2) === "JH")) return "ɪ";
    if (nxt === "S" && w.endsWith(i, "S") && w.word.endsWith("ace")) return "ɪ";
    if (name === "IH" && !(nxt === "T" && w.endsWith(i, "T"))) return "ɪ";
    return "ə";
  }
  if (name === "AH" && nxt === "M" && w.endsWith(i, "M") && w.word.endsWith("ome")) return "ʌ";
  return name === "IH" && !["o", "u", "ou"].includes(spelled) ? "ɪ" : "ə";
}

function unstressedIy(w, i) {
  const nxt = w.base(i + 1);
  if (nxt === null || w.endsWith(i, "Z") || w.endsWith(i, "D")) return ["i", 0];
  if (w.vowel(i + 1)) return [nxt === "IH" && w.base(i + 2) === "NG" ? "i" : "ɪ", 0];
  if (w.weakPrefix(i)) return w.nextVowelStress(i) === 1 ? ["ᵻ", 0] : ["iː", 2];
  return ["ɪ", 0];
}

function convert(word, arpabet, runs = null) {
  const w = new Word(word, [...arpabet], runs), out = [];
  const emit = (phone, stress = 0) => out.push([phone, stress || 0]);
  for (let i = 0; i < w.count; i++) {
    const name = w.bases[i], stress = w.stress[i] || 0, nxt = w.base(i + 1);
    if (!ARPA_VOWELS.has(name)) {
      if (name === "Y" && nxt === "AH" && w.unstressed(i + 1) && ["N", "L"].includes(w.base(i - 1)) && w.base(i + 2) !== "L"
          && (!w.aligned || (w.runs[i] + w.runs[i + 1]).includes("i"))) {
        emit("iə");
        i++;
        continue;
      }
      emit(CONSONANTS[name]);
      continue;
    }
    const beforeVowel = w.vowel(i + 2);
    if (name === "ER") {
      emit(stress ? "ɜː" : "ɚ", stress);
      if (nxt === "R") i++;
      if (w.vowel(i + 1)) emit("ɹ");
    } else if (nxt === "R" && name === "AW") {
      emit("aʊ", stress);
      emit("ɚ");
      if (beforeVowel) emit("ɹ");
      i++;
    } else if (nxt === "R" && ["AA", "AO", "IH", "IY", "EH", "UH", "UW", "AY"].includes(name)) {
      let quality, single;
      if (name === "AA") {
        [quality, single] = ["ɑː", "ɑːɹ"];
      } else if (name === "AO") {
        quality = northOrForce(w, i, beforeVowel);
        single = quality + "ɹ";
      } else if (name === "IH" || name === "IY") {
        quality = stress && ["e", "eo"].includes(w.letters(i)) ? "iə" : "ɪ";
        single = "ɪɹ";
      } else if (name === "EH") {
        const doubled = (w.runs[i + 1] + w.after(i + 1)).startsWith("rr") || (w.runs[i].endsWith("r") && w.runs[i + 1].startsWith("r"));
        [quality, single] = [w.letters(i) === "a" && doubled ? "æ" : "ɛ", "ɛɹ"];
      } else if (name === "UH" || name === "UW") {
        quality = single = "ʊɹ";
      } else {
        [quality, single] = [!w.aligned || IRE_ENDINGS.includes(w.after(i + 1)) ? "aɪɚ" : "aɪ", "aɪɚ"];
      }
      if (beforeVowel) { emit(quality, stress); emit("ɹ"); } else emit(single, stress);
      i++;
    } else if (name === "AY" && nxt === "ER" && w.unstressed(i + 1) && w.runs[i + 1] === "er" && w.runs[i] !== "i") {
      emit("aɪ", stress);
    } else if (name === "AY" && nxt === "ER" && w.unstressed(i + 1)) {
      emit("aɪɚ", stress);
      i++;
      if (w.vowel(i + 1)) emit("ɹ");
    } else if (name === "AY" && nxt === "AH" && w.unstressed(i + 1)) {
      emit("aɪə", stress);
      i++;
    } else if (name === "IY" && nxt === "AH" && w.unstressed(i + 1) && !w.weakPrefix(i)) {
      const after = w.base(i + 2);
      if (stress !== 1 && (["L", "D", "T"].includes(after) || (after === "N" && w.base(i + 3) === "S"))) {
        emit("ɪ");
      } else {
        emit("iə", stress);
        i++;
      }
    } else if (!stress && name === "AH" && nxt === "N" && w.base(i - 1) === "T" && w.base(i + 2) !== "T"
               && out.length >= 2 && out.at(-1)[0] === "t" && VOWEL_SET.has(out.at(-2)[0]) && out.at(-2)[1]) {
      out.at(-1)[0] = "ʔ";
      emit("n̩");
      i++;
    } else if (!stress && name === "AH" && nxt === "W" && w.base(i + 2) === "AH" && w.unstressed(i + 2)
               && (w.runs[i] + w.runs[i + 1]).includes("u")) {
      emit("uː");
      i++;
    } else if (!stress && name === "AH" && nxt === "L" && i > 0 && !(w.vowel(i + 2) && w.stress[i + 2])) {
      if (w.letters(i) === "i" && w.vowel(i + 2)) {
        emit("ɪ");
      } else if (w.base(i - 1) === "Y" && (w.runs[i - 1] + w.runs[i]).includes("u")) {
        emit("ʊ");
      } else {
        emit("əl");
        i++;
      }
    } else if (!stress && (name === "AH" || name === "IH")) {
      emit(reduced(w, i));
    } else if (name === "IY" && (!stress || (stress === 2 && nxt === null))) {
      emit(...unstressedIy(w, i));
    } else if (!stress && name === "AE" && i === 0 && starts(w.word, "ad", "acc") && ["D", "K"].includes(nxt)) {
      emit("ɐ");
    } else if (!stress && name === "ER") {
      emit("ɚ");
    } else if (["AA", "AO"].includes(name) && w.letters(i) === "a" && (w.before(i).endsWith("w") || w.before(i).endsWith("qu")) && nxt === "N") {
      emit("ɔ", stress);
    } else if (name === "AO" && w.letters(i) === "o") {
      emit("ɔ", stress);
    } else {
      emit(FULL_VOWELS[name], stress);
    }
  }
  flap(out);
  for (let k = 0; k < out.length - 1; k++) if (out[k][0] === "n" && ["k", "ɡ"].includes(out[k + 1][0])) out[k][0] = "ŋ";
  settle(out);
  return out;
}

function flap(out) {
  for (let k = 1; k < out.length - 1; k++) {
    if (out[k][0] !== "t") continue;
    const before = out[k - 1][0], [after, stress] = out[k + 1];
    if ((!VOWEL_SET.has(before) && before !== "ɹ") || ["n̩", "əl"].includes(before) || !VOWEL_SET.has(after) || after === "n̩") continue;
    const finalO = after === "oʊ" && (k + 2 === out.length || (k + 3 === out.length && out[k + 2][0] === "z"));
    if (stress && !finalO) continue;
    if (["ə", "ɚ"].includes(after) && k + 2 < out.length && out[k + 2][0] === "n") continue;
    out[k][0] = "ɾ";
  }
}

function settleStress(phones) {
  const out = phones.map(([phone, stress]) => [phone, stress]);
  settle(out);
  return out;
}

function settle(out) {
  const vowels = out.flatMap(([phone], k) => (VOWEL_SET.has(phone) ? [k] : []));
  const primaries = vowels.filter((k) => out[k][1] === 1);
  for (const k of primaries.slice(0, -1)) out[k][1] = 2;
  vowels.forEach((k, position) => {
    if (out[k][1] !== 2) return;
    const neighbours = [position - 1, position + 1].filter((p) => p >= 0 && p < vowels.length).map((p) => vowels[p]);
    if (neighbours.some((n) => out[n][1] === 1)) out[k][1] = 0;
  });
}
return {ARPA_VOWELS, CONSONANTS, isArpabet, vowelLetters, toText, fromText, convert, settleStress};
})();
// js/dizione/tables.js
modules["tables"] = (() => {
const { fromText, isArpabet } = modules["convert"];
const { ValueError } = modules["symbols"];

const DATA = {};
const COLUMNS = /\t+| {2,}/;
const STRESS_CLASSES = new Set(["u", "uf", "ur", "s", "ss", "si", "pf", "p"]);
const words = (text) => text.trim().split(/\s+/).filter(Boolean);

function rows(source) {
  const text = /\n| {2}|\t/.test(source) ? source : DATA[source], out = [];
  text.split("\n").forEach((raw, index) => {
    const line = raw.trim();
    if (line && !line.startsWith("#")) out.push([index + 1, line.split(COLUMNS).map((column) => column.trim())]);
  });
  return out;
}

function functionWords() {
  const table = new Map();
  for (const [number, columns] of rows("function_words.txt")) {
    if (![3, 4].includes(columns.length) || !STRESS_CLASSES.has(columns[1])) {
      throw new ValueError(`function_words.txt line ${number}: expected word, class, form[, final form]`);
    }
    table.set(columns[0], [columns[1], fromText(columns[2]), columns.length === 4 ? fromText(columns[3]) : null]);
  }
  return table;
}

function phrases() {
  const table = new Map();
  for (const [number, columns] of rows("phrases.txt")) {
    if (![3, 4].includes(columns.length) || !STRESS_CLASSES.has(columns[1])) {
      throw new ValueError(`phrases.txt line ${number}: expected words, class, form[, final form]`);
    }
    const forms = columns[2].split("|").map(fromText), key = words(columns[0]);
    if (forms.length > 1 && (columns[1] !== "p" || forms.length !== key.length)) {
      throw new ValueError(`phrases.txt line ${number}: a form with boundaries needs class p and one part per word`);
    }
    table.set(key.join(" "), [columns[1], forms, columns.length === 4 ? fromText(columns[3]) : null]);
  }
  return table;
}

function entries(source) {
  if (typeof source !== "string") return Object.entries(source).map(([word, pronunciation]) => [word, [word, pronunciation]]);
  return rows(source);
}

function pronunciation(text) {
  const symbols = words(text);
  return isArpabet(symbols) ? ["arpabet", symbols] : ["phones", fromText(text)];
}

function pronunciations(source) {
  const table = new Map();
  for (const [where, columns] of entries(source)) {
    if (columns.length !== 2) throw new ValueError(`${where}: expected a word and its pronunciation, separated by a tab or two spaces`);
    if (words(columns[0]).length === 1) table.set(columns[0].toLowerCase(), pronunciation(columns[1]));
  }
  return table;
}

function names(source) {
  const table = new Map();
  for (const [where, columns] of entries(source)) {
    const key = words(columns[0].toLowerCase());
    if (columns.length !== 2 || key.length < 2) continue;
    const parts = columns[1].split("|").map((part) => part.trim());
    if (parts.length !== key.length) {
      throw new ValueError(`${where}: '${columns[0]}' has ${key.length} words and ${parts.length} pronunciations; write one per word, separated by |`);
    }
    table.set(key.join(" "), parts.map(pronunciation));
  }
  return table;
}

function mapping(name) {
  return new Map(rows(name).map(([, columns]) => [columns[0], columns.length > 1 ? columns[1] : ""]));
}
return {DATA, rows, functionWords, phrases, pronunciations, names, mapping};
})();
// js/dizione/g2p.js
modules["g2p"] = (() => {
const sigmoid = (x) => 1 / (1 + Math.exp(-x));

function affine(x, rows, { data, shape: [outputs, inputs] }, bias) {
  const y = new Float64Array(rows * outputs);
  for (let t = 0; t < rows; t++) {
    for (let o = 0; o < outputs; o++) {
      let sum = bias ? bias.data[o] : 0;
      for (let i = 0; i < inputs; i++) sum += data[o * inputs + i] * x[t * inputs + i];
      y[t * outputs + o] = sum;
    }
  }
  return y;
}

function layerNorm(x, rows, weight, bias) {
  const width = weight.data.length, y = new Float64Array(x.length);
  for (let t = 0; t < rows; t++) {
    let mean = 0, variance = 0;
    for (let i = 0; i < width; i++) mean += x[t * width + i] / width;
    for (let i = 0; i < width; i++) variance += (x[t * width + i] - mean) ** 2 / width;
    for (let i = 0; i < width; i++) y[t * width + i] = (x[t * width + i] - mean) / Math.sqrt(variance + 1e-5) * weight.data[i] + bias.data[i];
  }
  return y;
}

function conv(x, rows, { data, shape: [outputs, inputs, kernel] }, bias) {
  const y = new Float64Array(rows * outputs), pad = kernel >> 1;
  for (let t = 0; t < rows; t++) {
    for (let o = 0; o < outputs; o++) {
      let sum = bias.data[o];
      for (let k = 0; k < kernel; k++) {
        const from = t + k - pad;
        if (from < 0 || from >= rows) continue;
        for (let i = 0; i < inputs; i++) sum += data[(o * inputs + i) * kernel + k] * x[from * inputs + i];
      }
      y[t * outputs + o] = sum;
    }
  }
  return y;
}

function gru(x, rows, inputWeight, stateWeight, inputBias, stateBias, reverse) {
  const size = stateWeight.shape[1], inputs = affine(x, rows, inputWeight, inputBias), out = new Float64Array(rows * size);
  let state = new Float64Array(size);
  for (let n = 0; n < rows; n++) {
    const t = reverse ? rows - 1 - n : n, at = t * 3 * size, recurrent = affine(state, 1, stateWeight, stateBias), next = new Float64Array(size);
    for (let i = 0; i < size; i++) {
      const reset = sigmoid(inputs[at + i] + recurrent[i]), update = sigmoid(inputs[at + size + i] + recurrent[size + i]);
      const candidate = Math.tanh(inputs[at + 2 * size + i] + reset * recurrent[2 * size + i]);
      next[i] = (1 - update) * candidate + update * state[i];
    }
    state = next;
    out.set(state, t * size);
  }
  return out;
}

class Model {
  constructor(settings, tensor) {
    this.settings = settings;
    this.tensor = tensor;
    this.letters = new Map([...settings.letters].map((letter, index) => [letter, index + 1]));
    this.symbols = settings.symbols;
  }

  spellable(word) {
    return [...word.toLowerCase().normalize("NFKD")].filter((letter) => this.letters.has(letter)).join("").replace(/^'+|'+$/g, "");
  }

  logits(word) {
    const w = this.tensor, { slots, convs, layers } = this.settings, ids = [...word].map((letter) => this.letters.get(letter));
    const embed = w("embed__weight"), slot = w("slot"), width = embed.shape[1], rows = ids.length * slots;
    let x = new Float64Array(rows * width);
    ids.forEach((id, n) => {
      for (let s = 0; s < slots; s++) {
        for (let i = 0; i < width; i++) x[(n * slots + s) * width + i] = embed.data[id * width + i] + slot.data[s * width + i];
      }
    });
    for (let block = 0; block < convs; block++) {
      const normed = layerNorm(x, rows, w(`norms__${block}__weight`), w(`norms__${block}__bias`));
      const y = conv(normed, rows, w(`convs__${block}__weight`), w(`convs__${block}__bias`));
      x = x.map((value, i) => value + Math.max(y[i], 0));
    }
    for (let layer = 0; layer < layers; layer++) {
      const both = ["", "_reverse"].map((suffix) => gru(x, rows, w(`gru__weight_ih_l${layer}${suffix}`), w(`gru__weight_hh_l${layer}${suffix}`),
                                                        w(`gru__bias_ih_l${layer}${suffix}`), w(`gru__bias_hh_l${layer}${suffix}`), suffix !== ""));
      const size = both[0].length / rows;
      x = new Float64Array(rows * 2 * size);
      for (let t = 0; t < rows; t++) {
        x.set(both[0].subarray(t * size, (t + 1) * size), t * 2 * size);
        x.set(both[1].subarray(t * size, (t + 1) * size), t * 2 * size + size);
      }
    }
    return { rows, values: affine(x, rows, w("out__weight"), w("out__bias")) };
  }

  predict(word) {
    word = this.spellable(word);
    if (!word) return [];
    const { rows, values } = this.logits(word), labels = values.length / rows, out = [];
    let previous = 0;
    for (let t = 0; t < rows; t++) {
      let label = 0;
      for (let i = 1; i < labels; i++) if (values[t * labels + i] > values[t * labels + label]) label = i;
      if (label !== previous && label !== 0) out.push(this.symbols[label - 1]);
      previous = label;
    }
    return out;
  }
}
return {Model};
})();
// js/dizione/homographs.js
modules["homographs"] = (() => {
const { rows } = modules["tables"];
const { ValueError } = modules["symbols"];

const CLASSES = [
  ["TO", "to"],
  ["DET", "the a an this that these those every each no some any another such what which whose"],
  ["POSS", "my your his her its our their"],
  ["SUBJ", "i you he she it we they who"],
  ["OBJ", "me him us them"],
  ["MODAL", "will would shall should can could may might must 'll 'd won't can't cannot couldn't shouldn't wouldn't let's please"],
  ["DO", "do does did don't doesn't didn't"],
  ["BE", "am is are was were be been being isn't aren't wasn't weren't i'm you're we're they're he's she's it's that's there's"],
  ["HAVE", "have has had having haven't hasn't hadn't i've you've we've they've"],
  ["NEG", "not never"],
  ["PREP", "of in on at by for from with into onto over under about after before between through during without within "
           + "against among around across behind beside near upon toward towards as than like"],
  ["CONJ", "and or but nor so yet if because although though while when where unless until since whether"],
  ["ADV", "very too quite rather more most less least also just only even still always often sometimes usually again "
          + "now then here there soon already almost"],
];
const TAG = new Map(CLASSES.flatMap(([name, words]) => words.split(" ").map((word) => [word, name])));
const SENTENCE_END = new Set([".", "?", "!"]);
const WINDOW = 6;
const isAlpha = (text) => /^\p{L}/u.test(text);
const isDigit = (text) => /^[\p{Nd}²³¹⁰⁴-⁹₀-₉①-⑨⑴-⑼⒈-⒐⓪⓵-⓽⓿❶-❾➀-➈➊-➒]/u.test(text);
const isUpper = (text) => /^\p{Uppercase}/u.test(text);
const lower = (text) => text.toLowerCase();

function tag(token) {
  if (token === "<s>" || token === "</s>") return token;
  if (!isAlpha(token)) return isDigit(token) ? "NUM" : "PUNCT";
  const word = lower(token);
  if (TAG.has(word)) return TAG.get(word);
  for (const [ending, name] of [["'s", "POS"], ["ly", "LY"], ["ing", "ING"], ["ed", "ED"]]) {
    if (word.endsWith(ending) && [...word].length > ending.length + 1) return name;
  }
  if (word.endsWith("s") && !word.endsWith("ss") && [...word].length > 3) return "S";
  return isUpper(token) ? "CAP" : "W";
}

function features(tokens, index) {
  const at = (offset) => {
    const position = index + offset;
    return position >= 0 && position < tokens.length ? tokens[position] : offset < 0 ? "<s>" : "</s>";
  };
  const p2 = at(-2), p1 = at(-1), n1 = at(1), n2 = at(2), tp2 = tag(p2), tp1 = tag(p1), tn1 = tag(n1), tn2 = tag(n2);
  const out = ["tp1=" + tp1, "tp2=" + tp2, "tn1=" + tn1, "tn2=" + tn2, "tp2p1=" + tp2 + "+" + tp1, "tp1n1=" + tp1 + "+" + tn1,
               "tn1n2=" + tn1 + "+" + tn2];
  if (index === 0) out.push("first");
  else if (isUpper(tokens[index])) out.push("cap");
  out.push("p1=" + lower(p1), "p2=" + lower(p2), "n1=" + lower(n1), "n2=" + lower(n2));
  const target = lower(tokens[index]);
  const nearby = new Set(tokens.slice(Math.max(0, index - WINDOW), index + WINDOW + 1).filter(isAlpha).map(lower));
  nearby.delete(target);
  const byCodePoint = (a, b) => {
    const x = [...a], y = [...b];
    for (let i = 0; i < x.length && i < y.length; i++) if (x[i] !== y[i]) return x[i].codePointAt(0) - y[i].codePointAt(0);
    return x.length - y.length;
  };
  out.push(...[...nearby].sort(byCodePoint).map((word) => "w=" + word));
  return out;
}

const shared = (names) => names.filter((name) => name[0] === "t" || name === "first" || name === "cap");

function sentenceOf(tokens, index) {
  let start = index, end = index;
  while (start > 0 && !SENTENCE_END.has(tokens[start - 1])) start--;
  while (end < tokens.length && !SENTENCE_END.has(tokens[end])) end++;
  return [tokens.slice(start, end + 1), index - start];
}

const SKIP_FOR_BEFORE = new Set(["ADV", "NEG", "LY"]);
const SKIP_FOR_AUX = new Set([...SKIP_FOR_BEFORE, "SUBJ", "OBJ", "DET", "POSS"]);

function left(tokens, index, skip) {
  for (let position = index - 1; position > Math.max(index - 6, -1); position--) {
    const token = tokens[position];
    if (skip.has(tag(token))) continue;
    const word = lower(token);
    return word.endsWith("'ll") ? "will" : word.endsWith("'ve") ? "have" : word;
  }
  return "<s>";
}

function readRules(source = "homograph_rules.txt") {
  const rules = new Map();
  for (const [number, columns] of rows(source)) {
    if (columns.length !== 3) throw new ValueError(`homograph_rules.txt line ${number}: expected word, sense, conditions`);
    const conditions = columns[2].split(";").map((part) => {
      const text = part.trim(), cut = text.indexOf(":"), name = cut < 0 ? text : text.slice(0, cut);
      const words = (cut < 0 ? "" : text.slice(cut + 1)).trim().split(/\s+/).filter(Boolean);
      if (!["aux", "before", "next", "near", "first", "joined"].includes(name) || (name === "first") === (words.length > 0)) {
        throw new ValueError(`homograph_rules.txt line ${number}: bad condition '${text}'`);
      }
      return [name, new Set(words)];
    });
    if (!rules.has(columns[0])) rules.set(columns[0], []);
    rules.get(columns[0]).push([columns[1], conditions]);
  }
  return rules;
}

function holds(condition, words, tokens, index, joined) {
  if (condition === "first") return index === 0;
  if (condition === "joined") return joined && index > 0 && words.has(lower(tokens[index - 1]));
  if (condition === "aux") return words.has(left(tokens, index, SKIP_FOR_AUX));
  if (condition === "before") return words.has(left(tokens, index, SKIP_FOR_BEFORE));
  if (condition === "next") return words.has(index + 1 < tokens.length ? lower(tokens[index + 1]) : "</s>");
  return tokens.slice(Math.max(0, index - WINDOW), index + WINDOW + 1).some((token) => words.has(lower(token)));
}

class Homographs {
  constructor(data, rules = null) {
    this.words = new Map(Object.entries(data.words));
    this.pooled = data.pooled;
    this.pluralBases = new Set(data.plural_bases || []);
    this.rules = rules === null ? readRules() : rules;
    for (const [word, wordRules] of this.rules) {
      const known = new Set(this.words.has(word) ? this.words.get(word).senses.map((sense) => sense.id) : []);
      for (const [sense] of wordRules) {
        if (!known.has(sense)) throw new ValueError(`homograph rule for '${word}' names the unknown sense '${sense}'`);
      }
    }
  }

  covers(word) {
    return this.words.has(word) || (word.endsWith("s") && this.pluralBases.has(word.slice(0, -1)));
  }

  pronounce(word, tokens, index, joined = false) {
    if (this.words.has(word)) return [this.choose(word, tokens, index, joined).phones, false];
    const entry = this.words.get(word.slice(0, -1)), adjective = entry.senses.find((sense) => sense.role === "n");
    if (adjective && adjective.id === "adj") return [entry.senses.find((sense) => sense.role === "v").phones, true];
    return [this.choose(word.slice(0, -1), tokens, index, joined).phones, true];
  }

  scores(word, tokens, index) {
    const entry = this.words.get(word), names = features(...sentenceOf(tokens, index)), model = entry.model;
    const weigh = (weights, list) => list.reduce((sum, name) => sum + (Object.hasOwn(weights, name) ? weights[name] : 0), 0);
    if (model.kind === "noun-verb") {
      let verb = this.pooled.bias + weigh(this.pooled.weights, shared(names));
      verb += model.bias + weigh(model.weights, names);
      return entry.senses.map((sense) => (sense.role === "v" ? verb : -verb));
    }
    return model.bias.map((bias, i) => bias + weigh(model.weights[i], names));
  }

  choose(word, tokens, index, joined = false) {
    const entry = this.words.get(word), [sentence, position] = sentenceOf(tokens, index);
    for (const [sense, conditions] of this.rules.get(word) || []) {
      if (conditions.every(([name, words]) => holds(name, words, sentence, position, joined))) {
        return entry.senses.find((candidate) => candidate.id === sense);
      }
    }
    const scores = this.scores(word, tokens, index);
    return entry.senses[scores.indexOf(Math.max(...scores))];
  }
}
return {tag, features, sentenceOf, readRules, Homographs};
})();
// js/dizione/lexicon.js
modules["lexicon"] = (() => {
const { PHONES } = modules["symbols"];

const PACKED = "lexicon.packed.gz";
const MARKS = ["", "ˈ", "ˌ"];
const code = (unit) => {
  const stress = Math.max(MARKS.indexOf(unit[0]), 0);
  return 1 + PHONES.indexOf(stress ? unit.slice(1) : unit) + PHONES.length * stress;
};
const unit = (byte) => MARKS[Math.floor((byte - 1) / PHONES.length)] + PHONES[(byte - 1) % PHONES.length];
const shared = (a, b) => {
  let size = 0;
  while (size < a.length && size < b.length && size < 255 && a[size] === b[size]) size++;
  return size;
};

function packLexicon(entries) {
  const encoder = new TextEncoder(), out = [...new Uint8Array(new Uint32Array([entries.length]).buffer)];
  const words = entries.map(([word]) => encoder.encode(word)), sounds = entries.map(([, text]) => text.split(" ").map(code));
  for (const list of [words, sounds]) {
    list.forEach((item, i) => {
      const same = i ? shared(item, list[i - 1]) : 0;
      out.push(same, ...item.slice(same), 0);
    });
  }
  return Uint8Array.from(out);
}

function unpackLexicon(bytes) {
  const count = new DataView(bytes.buffer, bytes.byteOffset).getUint32(0, true), decoder = new TextDecoder();
  const item = new Uint8Array(4096), words = new Array(count), lexicon = new Map();
  let at = 4;
  const next = () => {
    const same = bytes[at++], end = bytes.indexOf(0, at), length = same + end - at;
    item.set(bytes.subarray(at, end), same);
    at = end + 1;
    return length;
  };
  for (let i = 0; i < count; i++) words[i] = decoder.decode(item.subarray(0, next()));
  for (let i = 0; i < count; i++) lexicon.set(words[i], Array.from(item.subarray(0, next()), unit).join(" "));
  return lexicon;
}

async function gunzip(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}
return {PACKED, packLexicon, unpackLexicon, gunzip};
})();
// js/dizione/morphology.js
modules["morphology"] = (() => {
const { VOWEL_SET } = modules["symbols"];

const SHORT_STEM = /(?:^|[^aeiou])[aeiou](?:[bcdfgklmnprstvz]|th)$/;
const SIBILANT = new Set(["s", "z", "ʃ", "ʒ", "tʃ", "dʒ"]);
const VOICELESS = new Set(["p", "t", "k", "f", "θ", "ʔ"]);
const SPLIT = { "ɑːɹ": "ɑː", "ɔːɹ": "ɔː", "oːɹ": "oː", "ɪɹ": "ɪ", "ɛɹ": "ɛ" };
const RHOTIC = new Set(["ɚ", "ɜː", "aɪɚ", "ʊɹ"]);
const CONSONANT_LETTERS = new Set("bcdfghjklmnpqrstvwxz");
const P = (...phones) => phones.map((phone) => [phone, 0]);
const some = (phones) => (phones && phones.length ? phones : null);

const ENDINGS = [
  ["fully", P("f", "əl", "i")], ["lessly", P("l", "ə", "s", "l", "i")], ["ness", P("n", "ə", "s")],
  ["less", P("l", "ə", "s")], ["ments", P("m", "ə", "n", "t", "s")], ["ment", P("m", "ə", "n", "t")],
  ["ful", P("f", "əl")], ["ship", [["ʃ", 0], ["ɪ", 2], ["p", 0]]], ["hood", [["h", 0], ["ʊ", 2], ["d", 0]]],
  ["like", [["l", 0], ["aɪ", 2], ["k", 0]]], ["dom", P("d", "ə", "m")], ["ish", P("ɪ", "ʃ")],
  ["able", P("ə", "b", "əl")], ["ism", P("ɪ", "z", "ə", "m")], ["ist", P("ɪ", "s", "t")],
  ["wards", P("w", "ɚ", "d", "z")], ["ward", P("w", "ɚ", "d")], ["age", P("ɪ", "dʒ")],
  ["ers", P("ɚ", "z")], ["er", P("ɚ")], ["est", P("ɪ", "s", "t")], ["y", P("i")],
];
const twice = (form) => [form, form];
const PREFIXES = [
  ["under", twice([["ʌ", 2], ["n", 0], ["d", 0], ["ɚ", 0]])], ["over", twice([["oʊ", 2], ["v", 0], ["ɚ", 0]])],
  ["anti", twice([["æ", 2], ["n", 0], ["t", 0], ["i", 0]])], ["semi", twice([["s", 0], ["ɛ", 2], ["m", 0], ["i", 0]])],
  ["non", twice([["n", 0], ["ɑː", 2], ["n", 0]])], ["out", twice([["aʊ", 2], ["t", 0]])],
  ["dis", [P("d", "ɪ", "s"), [["d", 0], ["ɪ", 2], ["s", 0]]]], ["mis", [P("m", "ɪ", "s"), [["m", 0], ["ɪ", 2], ["s", 0]]]],
  ["un", [P("ʌ", "n"), [["ʌ", 2], ["n", 0]]]], ["in", [P("ɪ", "n"), [["ɪ", 2], ["n", 0]]]],
  ["re", [P("ɹ", "ᵻ"), [["ɹ", 0], ["iː", 2]]]], ["pre", twice([["p", 0], ["ɹ", 0], ["iː", 2]])],
];
const BRITISH = [["isation", "ization"], ["ising", "izing"], ["ised", "ized"], ["ises", "izes"], ["ise", "ize"], ["yse", "yze"],
                 ["our", "or"], ["ourable", "orable"], ["ours", "ors"], ["oured", "ored"], ["ouring", "oring"],
                 ["tre", "ter"], ["tres", "ters"], ["bre", "ber"], ["ence", "ense"], ["ogue", "og"], ["mme", "m"],
                 ["lled", "led"], ["lling", "ling"], ["ller", "ler"], ["oul", "ol"], ["ae", "e"], ["enqui", "inqui"]];

function join(stemPhones, ending) {
  const stem = [...stemPhones];
  if (!stem.length || !ending.length) return [...stem, ...ending];
  const [last, stress] = stem.at(-1), [first, firstStress] = ending[0];
  if (VOWEL_SET.has(first)) {
    if (SPLIT[last]) {
      stem.splice(-1, 1, [SPLIT[last], stress], ["ɹ", 0]);
    } else if (RHOTIC.has(last)) {
      stem.push(["ɹ", 0]);
    } else if (last === "t" && stem.length > 1 && (VOWEL_SET.has(stem.at(-2)[0]) || stem.at(-2)[0] === "ɹ") && !firstStress
               && !(first === "ə" && ending.length > 1 && ending[1][0] === "n")) {
      stem[stem.length - 1] = ["ɾ", 0];
    } else if (last === "i") {
      stem[stem.length - 1] = first !== "ɪ" ? ["ɪ", stress] : ["i", stress];
    }
  } else if (last === "i" && ["n", "l", "f", "m"].includes(first)) {
    stem[stem.length - 1] = ["ɪ", stress];
  } else if (last === "n" && ["k", "ɡ"].includes(first)) {
    stem[stem.length - 1] = ["ŋ", 0];
  }
  return [...stem, ...ending];
}

function plural(stem) {
  const last = stem.at(-1)[0];
  return join(stem, SIBILANT.has(last) ? P("ᵻ", "z") : VOICELESS.has(last) ? P("s") : P("z"));
}

function past(stem) {
  const last = stem.at(-1)[0];
  if (["t", "d", "ɾ"].includes(last)) return join(stem, P("ᵻ", "d"));
  return join(stem, VOICELESS.has(last) || ["s", "ʃ", "tʃ"].includes(last) ? P("t") : P("d"));
}

function adverb(stem) {
  const last = stem.at(-1)[0];
  return join(stem, ["əl", "l"].includes(last) ? P("i") : P("l", "i"));
}

function stems(body) {
  const out = [body];
  if (body.length > 2 && body.at(-1) === body.at(-2) && CONSONANT_LETTERS.has(body.at(-1))) out.push(body.slice(0, -1));
  if (body && (CONSONANT_LETTERS.has(body.at(-1)) || body.at(-1) === "u")) {
    out.splice(SHORT_STEM.test(body) ? 0 : out.length, 0, body + "e");
  }
  if (body.endsWith("i") && body.length > 2) out.push(body.slice(0, -1) + "y");
  return out;
}

const secondary = (phones) => phones.map(([phone, stress]) => [phone, stress === 1 ? 2 : stress]);

const compound = (first, second) => join(first, secondary(second));

function derive(word, lookup, part = null, depth = 0) {
  part = part || lookup;
  const stem = (spelling) => {
    if (spelling.length < 2) return null;
    return some(lookup(spelling)) || (depth < 2 ? some(derive(spelling, lookup, part, depth + 1)) : null);
  };
  const first = (candidates, build) => {
    for (const spelling of candidates) {
      const found = stem(spelling);
      if (found) return some(build(found));
    }
    return null;
  };
  const size = word.length;
  let found;
  if (word.endsWith("'s")) return first([word.slice(0, -2)], plural);
  if (word.endsWith("s'")) return first([word.slice(0, -1)], (f) => f);
  if (word.endsWith("ies") && size > 4 && (found = first([word.slice(0, -3) + "y"], plural))) return found;
  if (word.endsWith("ves") && size > 4) {
    found = first([word.slice(0, -3) + "f", word.slice(0, -3) + "fe"],
                  (f) => (f.at(-1)[0] === "f" ? join([...f.slice(0, -1), ["v", 0]], P("z")) : null));
    if (found) return found;
  }
  if (word.endsWith("es") && size > 3 && (found = first("sxzh".includes(word.at(-3)) ? [word.slice(0, -2)] : [], plural))) return found;
  if (word.endsWith("s") && !["ss", "us", "is"].some((end) => word.endsWith(end)) && size > 3 && (found = first([word.slice(0, -1)], plural))) return found;
  if (word.endsWith("ied") && size > 4 && (found = first([word.slice(0, -3) + "y"], past))) return found;
  if (word.endsWith("ed") && size > 3 && (found = first(stems(word.slice(0, -2)), past))) return found;
  if (word.endsWith("ing") && size > 4 && (found = first(stems(word.slice(0, -3)), (f) => join(f, P("ɪ", "ŋ"))))) return found;
  if (word.endsWith("ily") && size > 4 && (found = first([word.slice(0, -3) + "y"], adverb))) return found;
  if (word.endsWith("ly") && size > 3) {
    found = first(word.endsWith("bly") || word.endsWith("ply") ? [word.slice(0, -2), word.slice(0, -2) + "le", word.slice(0, -1) + "e"]
                                                                : [word.slice(0, -2)], adverb);
    if (found) return found;
  }
  for (const [spelling, phones] of ENDINGS) {
    if (!word.endsWith(spelling) || size - spelling.length <= 2) continue;
    const body = word.slice(0, -spelling.length);
    if (spelling === "y" && !CONSONANT_LETTERS.has(body.at(-1))) continue;
    const candidates = VOWEL_SET.has(phones[0][0]) ? stems(body) : body.endsWith("i") ? [body.slice(0, -1) + "y", body] : [body];
    if ((found = first(candidates, (f) => join(f, phones)))) return found;
  }
  for (const [spelling, [plain, stressed]] of PREFIXES) {
    if (!word.startsWith(spelling) || size - spelling.length <= 2) continue;
    if ((found = stem(word.slice(spelling.length)))) {
      const vowels = found.filter(([phone]) => VOWEL_SET.has(phone)).map(([, stress]) => stress);
      return join(vowels.length && vowels[0] === 1 ? plain : stressed, found);
    }
  }
  for (const [old, fresh] of BRITISH) {
    if (word.includes(old) && (found = stem(word.replace(old, fresh)))) return found;
  }
  if (depth === 0) {
    let best = null;
    for (let cut = 4; cut < size - 3; cut++) {
      const left = some(part(word.slice(0, cut))), right = some(part(word.slice(cut)));
      if (left && right) {
        const score = Math.min(cut, size - cut);
        if (best === null || score > best[0]) best = [score, left, right];
      }
    }
    if (best) return compound(best[1], best[2]);
  }
  return null;
}
return {join, plural, past, adverb, compound, derive};
})();
// js/dizione/sentence.js
modules["sentence"] = (() => {
const { VOWEL_SET } = modules["symbols"];

const SPLIT = { "ɑːɹ": "ɑː", "ɔːɹ": "ɔː", "oːɹ": "oː", "ɪɹ": "ɪ", "ɛɹ": "ɛ", "ʊɹ": "ʊ" };
const RHOTIC = new Set(["ɚ", "ɜː", "aɪɚ"]);
const NO_LINK_BEFORE = new Set(["and", "or", "if"]);
const FLAP_BEFORE_VOWEL = new Set(["it", "at"]);

class Unit {
  constructor(word, phones, kind = "c", final = null, attach = false, source = "") {
    Object.assign(this, { word, phones, kind, final, attach, source });
  }

  get lastWord() { return this.word.slice(this.word.lastIndexOf(" ") + 1); }
  get firstWord() { return this.word.split(" ", 1)[0]; }
}

const unstress = (phones) => phones.map(([phone]) => [phone, 0]);

function promote(phones) {
  const marks = phones.map(([, stress]) => stress);
  if (marks.includes(1)) return [...phones];
  const target = marks.includes(2) ? marks.lastIndexOf(2) : phones.findIndex(([phone]) => VOWEL_SET.has(phone));
  return phones.map(([phone, stress], i) => [phone, i === target ? 1 : stress]);
}

function stressClause(units) {
  let primaryFollows = false;
  for (let index = units.length - 1; index >= 0; index--) {
    const unit = units[index], last = index === units.length - 1;
    const promoted = () => (unit.final !== null ? unit.final : promote(unit.phones));
    let phones = unit.phones;
    if (unit.kind === "u") phones = unstress(unit.phones);
    else if (unit.kind === "uf") phones = last ? promoted() : unstress(unit.phones);
    else if (unit.kind === "ur") phones = primaryFollows ? unstress(unit.phones) : promoted();
    else if (unit.kind === "s") phones = primaryFollows ? unit.phones : promoted();
    else if (unit.kind === "si") phones = !primaryFollows ? promoted() : index === 0 ? unit.phones : unstress(unit.phones);
    else if (unit.kind === "pf") phones = last ? promoted() : unit.phones;
    unit.phones = [...phones];
    primaryFollows = primaryFollows || unit.phones.some(([, stress]) => stress === 1);
  }
  if (units.length && !units.some((unit) => unit.phones.some(([, stress]) => stress))) {
    for (const unit of [...units].reverse()) {
      if (unit.phones.some(([phone]) => VOWEL_SET.has(phone))) {
        unit.phones = promote(unit.phones);
        break;
      }
    }
  }
}

function joinClause(units) {
  for (let index = 0; index + 1 < units.length; index++) {
    const unit = units[index], following = units[index + 1];
    if (!unit.phones.length || !following.phones.length || !VOWEL_SET.has(following.phones[0][0])) continue;
    const [last, stress] = unit.phones.at(-1), head = unit.phones.slice(0, -1);
    if (unit.lastWord === "the" && last === "ə") unit.phones = [...head, ["ɪ", stress]];
    else if (unit.lastWord === "to" && last === "ə") unit.phones = [...head, ["ʊ", stress]];
    else if (NO_LINK_BEFORE.has(following.firstWord)) continue;
    else if (SPLIT[last]) unit.phones = [...head, [SPLIT[last], stress], ["ɹ", 0]];
    else if (RHOTIC.has(last)) unit.phones = [...unit.phones, ["ɹ", 0]];
    else if (last === "t" && FLAP_BEFORE_VOWEL.has(unit.word) && unit.phones.length > 1 && VOWEL_SET.has(unit.phones.at(-2)[0])) {
      unit.phones = [...head, ["ɾ", 0]];
    }
  }
}

function groups(units) {
  const out = [];
  for (const unit of units) {
    if (unit.attach && out.length) out[out.length - 1] = [...out.at(-1), ...unit.phones];
    else out.push([...unit.phones]);
  }
  return out.filter((group) => group.length);
}
return {Unit, unstress, promote, stressClause, joinClause, groups};
})();
// js/dizione/normalize.js
modules["normalize"] = (() => {
const { PUNCTUATION } = modules["symbols"];
const tables = modules["tables"];
const { convert, fromText, isArpabet } = modules["convert"];
const re = modules["pyre"];
const {
  charAt, charBefore, chars, chr, combining, compare, divmod, error, fields, int, isalnum, isalpha, isascii, isdigit,
  islower, isspace, isupper, item, len, ljust, lstrip, ord, partition, rpartition, rstrip, strip, tail,
} = modules["pyre"];

const r = String.raw;

const Word = (text, rest = {}) => ({ text, attach: false, raw: "", spell: false, phones: null, ...rest });
const Punct = (mark) => ({ mark });
const isPunct = (token) => token.mark !== undefined;

const _SPELL = chr(0xe000), _END = chr(0xe001), _INLINE = chr(0xe003), _INLINE_BASE = 0xe100;
const _ONES = fields("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen " +
  "seventeen eighteen nineteen");
const _TENS = fields("twenty thirty forty fifty sixty seventy eighty ninety");
const _SCALES = ["thousand", "million", "billion", "trillion", "quadrillion", "quintillion"];
const _ORDINAL = new Map([["one", "first"], ["two", "second"], ["three", "third"], ["five", "fifth"], ["eight", "eighth"],
  ["nine", "ninth"], ["twelve", "twelfth"]]);
const _MONTHS = fields("January February March April May June July August September October November December");
const _MONTH_NUMBER = new Map(_MONTHS.map((name, index) => [name.toLowerCase().slice(0, 3), index + 1]));
const _MONTH_PATTERN = _MONTHS.join("|") + "|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept|Sep|Oct|Nov|Dec";
const _DAY_NAMES = new Map([["mon", "Monday"], ["tue", "Tuesday"], ["wed", "Wednesday"], ["thu", "Thursday"], ["fri", "Friday"],
  ["sat", "Saturday"], ["sun", "Sunday"]]);
const _DAY_PATTERN = "Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Thurs|Thur|Tues|Mon|Tue|Wed|Thu|Fri|Sat|Sun";
const _CURRENCY = new Map([["$", ["dollar", "dollars", "cent", "cents"]], ["£", ["pound", "pounds", "penny", "pence"]],
  ["€", ["euro", "euros", "cent", "cents"]], ["¥", ["yen", "yen", "", ""]], ["₹", ["rupee", "rupees", "paisa", "paise"]]]);
for (const [code, names] of [["USD", _CURRENCY.get("$")], ["EUR", _CURRENCY.get("€")], ["GBP", _CURRENCY.get("£")],
  ["JPY", _CURRENCY.get("¥")], ["INR", _CURRENCY.get("₹")], ["CHF", ["Swiss franc", "Swiss francs", "centime", "centimes"]],
  ["CAD", ["Canadian dollar", "Canadian dollars", "cent", "cents"]],
  ["AUD", ["Australian dollar", "Australian dollars", "cent", "cents"]], ["CNY", ["yuan", "yuan", "", ""]]]) {
  _CURRENCY.set(code, names);
}
const _CURRENCY_CODES = "USD|EUR|GBP|JPY|INR|CHF|CAD|AUD|CNY";
const _SCALE_LETTER = new Map([["k", "thousand"], ["m", "million"], ["b", "billion"], ["bn", "billion"], ["t", "trillion"]]);
const _FRACTION = new Map([[2, ["half", "halves"]], [4, ["quarter", "quarters"]]]);
const _SYMBOL_WORDS = new Map([["&", "and"], ["@", "at"], ["+", "plus"], ["=", "equals"], ["%", "percent"], ["×", "times"],
  ["÷", "divided by"], ["±", "plus or minus"], ["©", "copyright"], ["§", "section"], ["°", "degrees"],
  ["≥", "greater than or equal to"], ["≤", "less than or equal to"], ["≠", "not equal to"], ["≈", "approximately"],
  ["∞", "infinity"], ["√", "square root of"], ["π", "pi"]]);
const _COMPARISONS = new Map([[">=", "greater than or equal to"], ["<=", "less than or equal to"], ["!=", "not equal to"]]);
const _INITIALISMS = new Set(fields("US IT AI ID UN EU UK LA AD BC AM PM OS PE PA MA LED SAT RIP ER"));
const _SOUNDS = new Set(fields("sh shh ss zz hm hmm mm tsk psst pfft hmph psh pssh"));
const _IS = chr(0xe006);
const _COMPARED = re.compile(r`(?P<gap>[ \t]?)(?P<sign>>=|<=|!=|[<>≥≤≠])(?P=gap)`);
const _VALUE_BEFORE = re.compile(r`(?:(?<![\w.,])\d[\d.,]*%?|(?<![\w'’.-])[A-Za-z]|[)\]])$`);
const _VALUE_AFTER = re.compile(r`(?:[-+]?[$£€¥₹]?\d[\d.,]*%?(?!\w)|\.\d|[A-Za-z](?![\w'’])|[(\[])`);
const _CLAUSE_OPENERS = new Set(fields("if elif while when whenever where whether that because since as and or but so then think thinks " +
  "thought know knows say says said suppose assume means implies hence thus therefore although though " +
  "unless until once else also clearly obviously indeed here now again first next finally similarly " +
  "otherwise however moreover"));
const _SIGN = r`[<>+*/^≤≥≠≈×÷±]`;
const _SPACED_SIGN = r` [<>+*≤≥≠≈×÷±] `;
const _NO_PHRASE = r`(?![\w'’-]|\s+(?!(?:and|or|then|if|when|where|while|for|is|are|was|but|so|in|to)\b)[A-Za-z])`;
const _LETTER_PLACES = [
  r`(?<![\w'’.-])(?P<letter>[Aakur])(?=` + _IS + r`?\s?[<>!=]?=)`,
  r`[<>!=]?=\s?(?P<letter>[Aakur])` + _NO_PHRASE,
  r`(?<![\w'’.-])(?P<letter>[Aakur])(?=` + _IS + r`?` + _SIGN + r`(?:[\w($]|\.\d))`,
  r`(?<=[\w)` + _IS + r`]` + _SIGN + r`)(?<![Ww]/)(?P<letter>[Aakur])(?![\w'’-])`,
  r`(?<![\w'’.-])(?P<letter>[Aakur])(?=` + _IS + r`?` + _SPACED_SIGN + r`(?:[A-Za-z]|\d[\d.,]*)(?![\w'’]))`,
  r`(?<![\w'’.])(?:[A-Za-z]|\d[\d.,]*)` + _IS + r`?` + _SPACED_SIGN + r`(?P<letter>[Aakur])` + _NO_PHRASE,
  r`(?<=\()(?P<letter>[Aakur])(?=\)|, )`,
  r`(?<=, )(?P<letter>[Aakur])(?=\))`,
  r`(?:(?<=\s)|^)(?P<letter>[akur])(?=\)\s)`,
].map((pattern) => re.compile(pattern));
const _ANGLES = re.compile(r`(?<![\w)` + _END + _IS + r`])<[A-Za-z0-9/!?][^<>(){}+*;|\n]*>` +
  r`|(?<=[\w` + _END + _IS + r`])<[^<>(){}+*;|\n]{1,80}>(?![\w$])` +
  r`|</?[A-Za-z][\w-]+/?>`);
const _ANGLE_MARK = chr(0xe005);

function _withoutAngles(text) {
  while (text.includes("<") && text.includes(">")) {
    const marked = _ANGLES.sub((match) => _ANGLE_MARK + match.group(0).slice(1, -1) + _ANGLE_MARK, text);
    if (marked === text) break;
    text = marked;
  }
  return text;
}

const _JOINED_COMPARISON = re.compile(r`(?<=[\w)` + _END + _IS + r`])[<>](?=[\w(` + _SPELL + r`]|\.\d| minus \d)`);
const _FIGURE_BEFORE = re.compile(r`(?<![\w.,])\d[\d.,]*%?$`);
const _FIGURE_AFTER = re.compile(r`(?:\d[\d.,]*%?(?!\w)|\.\d| minus \d)`);
const _LETTER_BEFORE = re.compile(r`(?:(?<![\w'’.])[A-Za-z]|[)` + _END + r`])$`);
const _LETTER_AFTER = re.compile(r`(?:[A-Za-z](?![\w'’])|[(` + _SPELL + r`])`);
const _SENTENCE_STARTERS = new Set(fields("the he she it i we they this that there but and in on at a an if when what why how who my our " +
  "you then so now after before however"));
const _YEAR_CONTEXT = new Set(fields("in since by from until till before after during around circa of year early late mid summer winter " +
  "spring fall autumn class"));
const _CARDINAL_AFTER = new Set(fields("war chapter part book volume act scene section phase type class level stage title article " +
  "appendix world"));
const _LABELLED = new Set(fields("plan vitamin grade type option class section part team group exhibit appendix point model series " +
  "hepatitis level"));
const _ROMAN = new Map([["II", 2], ["III", 3], ["IV", 4], ["VI", 6], ["VII", 7], ["VIII", 8], ["IX", 9], ["XI", 11], ["XII", 12],
  ["XIII", 13], ["XIV", 14], ["XV", 15], ["XVI", 16], ["XVIII", 18], ["XX", 20]]);
const _LEADING_APOSTROPHE = new Set(["'em", "'tis", "'twas", "'til", "'cause", "'bout", "'round", "'n"]);
const _EMOJI = re.compile("[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F1E6}-\u{1F1FF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]+");
const _EMOTICON = re.compile(
  r`(?<![A-Za-z0-9])(?:[:;=]['^-]?[DPpOo3|/\\*\]\[}{><]+|[)(\]\[][-^']?[:;=]|<3+|</3|\^_?\^|-_-|[oO]_[oO]|>_<|T_T|\\o/|:'[()])(?![A-Za-z0-9])` +
  r`|[:;]['^-]?[)(]+` +
  r`|(?<![A-Za-z0-9)])=['^-]?[)(]+|=['^-]?[)(]+(?![A-Za-z0-9(.$-])` +
  r`|(?<=[A-Za-z]{2})<3+(?![.,]?\d)`);

const _PHONE_WORDS = new Set(fields("call dial ring phone telephone tel mobile cell fax hotline text sms whatsapp"));
const _PHONE_LINKS = new Set(fields("to on at or us me him her them back"));
const _PIN_WORDS = new Set(fields("code pin extension ext passcode password zip postcode cvv cvc otp"));
const _STRONG_WORDS = new Set(fields("number id reference ref serial account tracking booking confirmation"));
const _WEAK_WORDS = new Set(fields("order ticket invoice case claim policy receipt transaction parcel shipment container payment " +
  "reservation membership customer batch lot item job issue bug request"));
const _LINK_WORDS = new Set(fields("is was are were ends ending in with starts starting begins beginning"));
const _NOT_COUNTED = new Set(fields("is was has does goes ships arrives departs leaves shows needs blocks remains includes contains " +
  "says reads starts ends closes opens runs takes comes this his its us as yes plus minus less"));
const _NUMBERED = new Set(fields("ref reference serial account order invoice tracking part model phone tel fax id room flight case " +
  "ticket policy licence license booking customer vat tax reg registration"));
const _DATE_BEFORE = new Set(fields("on dated due until till by since from before after for shipped delivered arriving arrives arrive " +
  "arrived expires expired ends ending starts starting begins beginning monday tuesday wednesday " +
  "thursday friday saturday sunday mon tue tues wed thu thur thurs fri sat sun"));
const _CLASSIC_FRACTIONS = new Set([2, 3, 4, 5, 6, 8, 10, 16, 32, 64, 100]);
const _RATIO_WORDS = new Set(fields("ratio ratios scale odds aspect mix split proportion"));
const _DURATION_WORDS = new Set(fields("lasted took duration runtime recording video clip track lap pace length long"));
const _CLOCK_WORDS = new Set(fields("window slot open opens opening hours shift session served service available booked appointment " +
  "delivery arrive arrives arriving"));
const _CAPITAL_WORDS = new Set(fields("IN ON AT TO OF BY OR IS AS IF NO SO WE HE MY ME DO GO UP AN AM PM BE IT US THE AND FOR BUT NOT " +
  "ALL"));
const _SHORT_WORDS = new Set(fields("my to in on of go up no do me we us it is at by be so or an as if he hi ok"));
const _ZONES = "ET|CT|MT|PT|EST|EDT|CST|CDT|MST|MDT|PST|PDT|GMT|UTC|BST|CET|CEST|IST|AEST|AEDT|JST";
const _SIZES = "XXXL|XXL|XXS|XL|XS|S|M|L";
const _LENGTHS = "mm|cm|km|m|ft|in|inch|inches|feet|foot|metres?|meters?|yards?|yd|px|pixels?";
const _VERSIONED = "version|ver|release|firmware|patch|kernel|build|python|node|nodejs|ios|ipados|macos|watchos|tvos|android|" +
  "chrome|firefox|safari|java|php|ruby|rust|swift|kotlin|golang|django|rails|react|angular|vue|docker|" +
  "kubernetes|ubuntu|debian|fedora|windows|linux|postgres|postgresql|mysql|redis|numpy|pytorch|tensorflow|cuda|" +
  "xcode|gcc|clang|unity|minecraft|typescript|bluetooth|usb|hdmi|opengl|vulkan|directx|" +
  "upgrade[ds]?|update[ds]?|downgrade[ds]?";
const _SEPARATORS = new Map([[".", "dot"], ["/", "slash"], ["@", "at"], ["-", "dash"], ["_", "underscore"], [":", "colon"],
  ["=", "equals"], ["&", "and"], ["+", "plus"]]);
const _HALF_DAY = r`(?:\s?([AaPp])\.[Mm]\.?|\s?([AaPp])[Mm]\b)`;
const _AMOUNT = r`(?P<whole>\d{1,3}(?:,\d{3})+|\d+)(?:\.(?P<fraction>\d+))?`;
const _MONEY = re.compile(r`(?:(?<![\w.])(?P<minus>-)\s?)?(?P<symbol>[$£€¥₹]|(?<![A-Za-z])(?:` + _CURRENCY_CODES + r`)(?![A-Za-z]))\s?` +
  r`(?P<inner>-)?` + _AMOUNT + r`(?:\s?(?P<scale>thousand|million|billion|trillion|bn|[kKmMbB])(?![A-Za-z]))?`);
const _SIGN_AFTER = r`[$£€¥₹](?![\w$£€¥₹])|(?:` + _CURRENCY_CODES + r`)(?![A-Za-z])`;
const _MONEY_AFTER = re.compile(r`(?:(?<![\w.])(?P<minus>-)\s?)?(?<![\w.,^])` +
  r`(?P<whole>\d{1,3}(?:,\d{3})+|[1-9]\d{0,2}(?: \d{3})+|\d+)(?:\.(?P<fraction>\d+))?` +
  r`\s?(?P<symbol>` + _SIGN_AFTER + r`)`);
const _RANGE_BEFORE_SIGN = re.compile(r`(?<![\w.,-])(\d[\d,]*(?:\.\d+)?)-(?=\d[\d,]*(?:\.\d+)?\s?(?:` + _SIGN_AFTER + r`))`);
const _CONTINENTAL = re.compile(r`(?<![\w.,])([1-9]\d{0,2}(?:\.\d{3})+),(\d{1,2})(?!\d|[.,]\d)`);
const _COMMA_AFTER_SIGN = re.compile(r`((?:[$£€¥₹]|(?<![A-Za-z])(?:` + _CURRENCY_CODES + r`))\s?-?\d+),(\d{1,2})(?!\d|[.,]\d)`);
const _COMMA_BEFORE_SIGN = re.compile(r`(?<![\w.,])(\d+),(\d{1,2})(?=\s?(?:%|` + _SIGN_AFTER + r`))`);
const _FORMULA_SIGN = chr(0xe004);
const _FORMULA_END = re.compile(r`(?<![\w$])(?<!\d\s)\$(?:(?=[^\s\d$.,;:!?)])[^$\n]{0,80}` +
  r`|(?=\d)[^$\n]{0,80}[=^_\\{}+*/<>][^$\n]{0,80}` +
  r`|(?=\s)[^$\n]{0,80}[=^_\\{}+*<>][^$\n]{0,80})\d\s?\$(?![\w$])`);
const _VULGAR = re.compile(r`(?<![\d.,/])(?:(\d+)\s?)?([½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅐⅛⅜⅝⅞⅑⅒])`);
const _ADDRESS = re.compile(
  r`(?P<url>(?:https?://|www\.)[^\s<>\"']+)` +
  r`|(?P<mail>[\w.+-]+@[\w-]+(?:\.[\w-]+)+)` +
  r`|(?P<file>(?<![\w@./-])(?P<folder>/?(?:[\w~-]+/)+)?(?P<stem>[\w-]+(?:\.[\w-]+)*)\.(?P<ending>[A-Za-z][A-Za-z0-9]{0,9})` +
  r`(?![\w-])(?P<path>/[^\s<>\"']*)?)`);
const _DAY_RANGE = re.compile(r`\b(` + _DAY_PATTERN + "|" + _MONTH_PATTERN + r`)\b(\.?)\s?[-–]\s?(` + _DAY_PATTERN + "|" +
  _MONTH_PATTERN + r`)\b(\.?)`);
const _RATIO = re.compile(r`(?<![\d:.,])(\d{1,3}):(\d{1,3}(?:,\d{3})+|\d+)(?![\d:]|[.,]\d)`);
const _CODE = re.compile(r`(?<![\w.,/-])(#)?([A-Za-z0-9]+(?:-[A-Za-z0-9]+)+)(?![\w-]|[.,]\d)`);
const _SLASHED = re.compile(r`(?<![\w.,/-])(\d+(?:/\d+){2,})(?![\w/]|[.,]\d)`);
const _GROUPED = re.compile(
  r`(?<![\w.,:/#+-])(?P<plus>\+)?(?:(?P<lead>[A-Z]{2}) )?` +
  r`(?P<core>[A-Z0-9]*\d[A-Z0-9]*(?: [A-Z0-9]*\d[A-Z0-9]*)+)` +
  r`(?(lead)(?: (?P<trail>[A-Z]{2})(?![\w]))?)` +
  r`(?![\w]|[.,:/-]\d|\s?[%°])`);
const _GLUED = re.compile(r`(?<![\w'.])(?=[A-Za-z0-9]*[A-Za-z])(?=[A-Za-z0-9]*\d)[A-Za-z0-9]+(?![\w']|\.\d)`);

const _ACCENT_DECIDES = new Map([["résumé", "R EH1 Z AH0 M EY2"], ["resumé", "R EH1 Z AH0 M EY2"], ["exposé", "EH2 K S P OW0 Z EY1"],
  ["rosé", "R OW0 Z EY1"], ["pâté", "P AA0 T EY1"], ["maté", "M AA1 T EY2"], ["saké", "S AA1 K EY2"],
  ["lamé", "L AA0 M EY1"]]);
const _ACCENTED = re.compile(r`\b(` + [..._ACCENT_DECIDES.keys()].join("|") + r`)(s?)\b`, re.IGNORECASE);
const _LETTER_FORMS = new Map([["ß", "ss"], ["æ", "ae"], ["Æ", "Ae"], ["œ", "oe"], ["Œ", "Oe"], ["ø", "o"], ["Ø", "O"], ["đ", "d"],
  ["ł", "l"], ["Ł", "L"]]);

function _plainLetter(char) {
  if (isascii(char) || !isalpha(char)) return char;
  if (_LETTER_FORMS.has(char)) return _LETTER_FORMS.get(char);
  const base = chars(char.normalize("NFKD")).filter((c) => !combining(c)).join("");
  return isascii(base) && isalpha(base) ? base : char;
}

function cardinal(number) {
  if (number < 0) return "minus " + cardinal(-number);
  if (number < 20) return _ONES[number];
  if (number < 100) {
    const [tens, ones] = divmod(number, 10);
    return _TENS[tens - 2] + (ones ? " " + _ONES[ones] : "");
  }
  if (number < 1000) {
    const [hundreds, rest] = divmod(number, 100);
    return _ONES[hundreds] + " hundred" + (rest ? " " + cardinal(rest) : "");
  }
  let left = BigInt(number);
  if (left >= 1000n ** BigInt(_SCALES.length + 1)) return digits(String(left));
  const parts = [];
  for (let power = _SCALES.length; power > 0; power--) {
    const count = Number(left / 1000n ** BigInt(power));
    left %= 1000n ** BigInt(power);
    if (count) parts.push(cardinal(count) + " " + _SCALES[power - 1]);
  }
  if (left) parts.push(cardinal(Number(left)));
  return parts.join(" ");
}

function ordinal(number) {
  const words = cardinal(number).split(" ");
  const last = words[words.length - 1];
  words[words.length - 1] = _ORDINAL.get(last) || (last.endsWith("y") ? last.slice(0, -1) + "ieth" : last + "th");
  return words.join(" ");
}

function digits(text, zero = "zero") {
  return chars(text).filter(isdigit).map((c) => (c === "0" ? zero : _ONES[int(c)])).join(" ");
}

function year(number) {
  if (!(1000 <= number && number <= 2999)) return cardinal(number);
  const [high, low] = divmod(number, 100);
  if (low === 0) return high % 10 === 0 ? cardinal(number) : cardinal(high) + " hundred";
  if (high === 20 && low < 10) return "two thousand " + _ONES[low];
  return cardinal(high) + (low < 10 ? " oh " + _ONES[low] : " " + cardinal(low));
}

function pairs(number) {
  const [high, low] = divmod(number, 100);
  if (!(100 <= number && number <= 9999) || (low === 0 && (high < 10 || high % 10 === 0))) return cardinal(number);
  if (low === 0) return cardinal(high) + " hundred";
  return cardinal(high) + (low < 10 ? " oh " + _ONES[low] : " " + cardinal(low));
}

function numberWords(text) {
  const [whole, , fraction] = partition(text.replaceAll(",", ""), ".");
  if (fraction) return (whole ? cardinal(int(whole)) : "") + " point " + digits(fraction);
  if ((len(whole) > 1 && whole.startsWith("0")) || len(whole) > 18) return digits(whole);
  return cardinal(int(whole));
}

function duration(hours, minutes, seconds) {
  const parts = [[hours, "hour"], [minutes, "minute"], [seconds, "second"]].filter(([count]) => count)
    .map(([count, name]) => `${cardinal(count)} ${count === 1 ? name : name + "s"}`);
  if (parts.length < 2) return parts.length ? parts[0] : "zero seconds";
  return parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1];
}

function _pluralOf(words) {
  let [head, , last] = rpartition(words, " ");
  last = last.endsWith("y") ? last.slice(0, -1) + "ies" : last + "s";
  return (head ? head + " " : "") + last;
}

function _fractionWords(top, bottom, article = false) {
  const [one, many] = _FRACTION.get(bottom) || [ordinal(bottom), ordinal(bottom) + "s"];
  if (top !== 1) return `${cardinal(top)} ${many}`;
  return (article ? ("aeiou".includes(one[0]) ? "an " : "a ") : "one ") + one;
}

function _versionPart(part) {
  return len(part) > 2 ? digits(part) : numberWords(part);
}

function _minor(part) {
  return part.startsWith("0") ? digits(part, "oh") : cardinal(int(part));
}

function _shortNumber(text) {
  if (text.startsWith("0")) return false;
  const rest = chars(text).slice(1);
  return len(text) <= 2 || (rest.length > 0 && rest.every((c) => c === "0"));
}

function _spelled(letters) {
  return `${_SPELL}${letters}${_END}`;
}

function _before(text, position, count = 4) {
  const clause = re.split(r`[.!?;…]\s|[()\"]`, tail(text.slice(0, position), 80)).at(-1);
  return re.findall(r`[A-Za-z]+`, clause).map((word) => word.toLowerCase()).slice(-count);
}

function _identifier(text, position) {
  const words = _before(text, position);
  if (!words.length) return null;
  if (_PHONE_WORDS.has(words.at(-1)) || (_PHONE_LINKS.has(words.at(-1)) && words.slice(-3, -1).some((word) => _PHONE_WORDS.has(word)))) {
    return "phone";
  }
  let index = words.length - 1;
  while (index > 0 && _LINK_WORDS.has(words[index])) index -= 1;
  for (const [kind, group] of [["phone", _PHONE_WORDS], ["pin", _PIN_WORDS], ["strong", _STRONG_WORDS], ["weak", _WEAK_WORDS]]) {
    if (group.has(words[index])) return kind;
  }
  return words.at(-1) === "enter" ? "enter" : null;
}

function _decimalComma(text) {
  return re.fullmatch(r`\d+,\d{1,2}`, text) ? text.replaceAll(",", ".") : text;
}

function _addressDigits(text) {
  if (len(text) <= 2 && !(len(text) === 2 && text[0] === "0")) return cardinal(int(text));
  if (len(text) === 4 && 1900 <= int(text) && int(text) <= 2099) return year(int(text));
  return digits(text);
}

class Normalizer {
  constructor(isWord = null) {
    this.isWord = isWord || (() => true);
    this.abbreviations = new Map(tables.rows("abbreviations.txt").map(([, columns]) => [columns[0], [columns[1], columns[2]]]));
    const short = [...this.abbreviations.keys(), "st", "dr"].filter((key) => len(key) === 2);
    const titles = [...new Set(short.flatMap((key) => [key[0].toUpperCase() + key.slice(1).toLowerCase(), key.toUpperCase()]))].sort(compare).join("|");
    const part = r`(?:[A-Za-z]|(?!(?:` + titles + r`)\.)[A-Z][A-Za-z])\.`;
    const last = r`(?:(?:(?<=[a-z]\.)[a-z]|(?<=[A-Z]\.)[A-Z])(?![A-Za-z\d]))`;
    this._dottedForm = re.compile(r`\b(?:(?:` + part + r`){2,}` + last + r`?` +
      r`|(?:[A-Z]|(?!(?:` + titles + r`)\.)[B-DF-HJ-NP-TV-Z][b-df-hj-np-tv-z])\.[A-Z](?![A-Za-z\d])` +
      r`|(?:[Ee]\.[Gg]|[Ii]\.[Ee])(?![A-Za-z\d]))`);
    this.units = new Map();
    this.exactUnits = new Map();
    for (const [, columns] of tables.rows("units.txt")) {
      if (columns.length > 3 && columns[3] === "exact") this.exactUnits.set(columns[0], [columns[1], columns[2]]);
      else this.units.set(columns[0].toLowerCase(), [columns[1], columns[2]]);
    }
    this.chat = new Map();
    this.replies = new Set();
    for (const [number, columns] of tables.rows("chat.txt")) {
      if (columns.length > 2 && !(columns.length === 3 && columns[2] === "alone")) {
        throw error("ValueError", `chat.txt line ${number}: after the words to say there can only be "alone"`);
      }
      this.chat.set(columns[0], columns.length > 1 ? columns[1] : "-");
      if (columns.length > 2) this.replies.add(columns[0]);
    }
    this.endings = tables.mapping("endings.txt");
    const names = [...new Set([...this.units.keys(), ...this.exactUnits.keys()].map(re.escape))]
      .sort((a, b) => len(b) - len(a) || compare(a, b));
    this._unitNames = names.join("|");
    this._unit = re.compile(r`(?<![\w.])(\d(?:[\d,]*\d)?(?:\.\d+)?)(?:[-–](\d(?:[\d,]*\d)?(?:\.\d+)?))?\s?(` + this._unitNames +
      r`)(?![A-Za-z])(\.(?=\s+(?-i:[a-z])))?`, re.IGNORECASE);
    this._area = re.compile(r`(?<![\w.])(\d[\d,]*(?:\.\d+)?)\s?(km|cm|mm|m|ft|mi|yd|in)([²³])`);
    this._areaPlain = re.compile(r`(?<![\w.])(\d[\d,]*(?:\.\d+)?)\s?(km|cm|mm|m|ft)([23])(?![\w])`);
    this.inline = [];
    this.dayFirst = false;
    this.dated = false;
  }

  _amount(symbol, whole, fraction, scale) {
    const [one, many, cent, cents] = _CURRENCY.get(symbol);
    if (scale) {
      scale = _SCALE_LETTER.get(scale.toLowerCase()) || scale.toLowerCase();
      return `${numberWords(whole + (fraction ? "." + fraction : ""))} ${scale} ${many}`;
    }
    if (fraction && (len(fraction) > 2 || !cent)) return `${numberWords(whole + "." + fraction)} ${many}`;
    const amount = int(whole), change = int(ljust(fraction || "0", 2, "0"));
    const parts = [];
    if (amount || !change) parts.push(`${cardinal(amount)} ${amount === 1 ? one : many}`);
    if (change && cent) parts.push(`${cardinal(change)} ${change === 1 ? cent : cents}`);
    return parts.join(" and ");
  }

  static _continental(match) {
    const groups = match.group(1).split(".");
    if (groups.length === 4 && groups.every((group) => int(group) <= 255)) return match.group(0);
    return groups.join(",") + "." + match.group(2);
  }

  _money(match) {
    const found = match.groupdict();
    const whole = found["whole"].replaceAll(",", "").replaceAll(" ", "");
    const words = this._amount(found["symbol"], whole, found["fraction"], found["scale"]);
    return (found["minus"] || found["inner"] ? " minus " : " ") + words + " ";
  }

  static _halfDay(match, dotted, plain) {
    if (!(dotted || plain)) return "";
    const following = lstrip(match.string.slice(match.end()));
    const first = re.match(r`[A-Za-z']+`, following);
    const closes = Boolean(dotted) && match.group(0).endsWith(".") && (
      !following || (isupper(charAt(following, 0)) && first !== null && _SENTENCE_STARTERS.has(first.group(0).toLowerCase())));
    return `${_SPELL}${(dotted || plain).toUpperCase()}M${_END}${closes ? " ." : ""} `;
  }

  _time(match) {
    const hour = int(match.group(1)), minute = int(match.group(2)), second = match.group(3);
    const half = match.group(4) || match.group(5);
    const before = _before(match.string, match.start(), 3);
    if (second !== null && !half && !(before.length && before.at(-1) === "at")) {
      return ` ${duration(hour, minute, int(second))} `;
    }
    if (hour > 24 && second === null && !half) {
      const after = re.match(r`\s*([A-Za-z]+)`, match.string.slice(match.end()));
      if (before.some((word) => _DURATION_WORDS.has(word)) || (after && _DURATION_WORDS.has(after.group(1).toLowerCase()))) {
        return ` ${duration(0, hour, minute)} `;
      }
      return ` ${cardinal(hour)} ${minute < 10 ? "oh " : ""}${cardinal(minute)} `;
    }
    if (hour > 24) return match.group(0);
    let words = cardinal(hour);
    if (minute === 0) {
      if (!half) {
        if (hour === 0) {
          words = "midnight";
        } else if (hour > 12) {
          words += " hundred";
        } else {
          words += " o'clock";
        }
      }
    } else {
      words += (minute < 10 ? " oh " : " ") + cardinal(minute);
    }
    if (second) words += " and " + cardinal(int(second)) + (int(second) === 1 ? " second" : " seconds");
    return ` ${words} ` + Normalizer._halfDay(match, match.group(4), match.group(5));
  }

  _dotTimes(match) {
    const following = match.string.slice(match.end());
    if (int(match.group(1)) > 23 || int(match.group(4)) > 23 || !_before(match.string, match.start()).some((word) => _CLOCK_WORDS.has(word)) ||
        re.match(r`\s?(?:%|percent|million|billion|` + this._unitNames + r`)(?![A-Za-z])`, following, re.IGNORECASE)) {
      return match.group(0);
    }
    return `${match.group(1)}:${match.group(2)}${match.group(3)}${match.group(4)}:${match.group(5)}`;
  }

  _ratio(match) {
    const first = match.group(1), second = match.group(2);
    if (len(first) <= 2 && len(second) === 2 && "012345".includes(second[0])) {
      const after = re.match(r`\s*([A-Za-z]+)`, match.string.slice(match.end()));
      if (!(_before(match.string, match.start(), 3).some((word) => _RATIO_WORDS.has(word)) ||
            (after && _RATIO_WORDS.has(after.group(1).toLowerCase())))) {
        return match.group(0);
      }
    }
    return ` ${numberWords(first)} to ${numberWords(second)} `;
  }

  _date(month, day, yearText = null, the = false) {
    if (!(1 <= month && month <= 12) || !(1 <= day && day <= 31)) return null;
    let words = the ? `the ${ordinal(day)} of ${_MONTHS[month - 1]}` : `${_MONTHS[month - 1]} ${ordinal(day)}`;
    if (yearText) {
      words += " " + (len(yearText) === 4 ? year(int(yearText)) : (int(yearText) < 10 ? "oh " : "") + cardinal(int(yearText)));
    }
    return ` ${words} `;
  }

  _slashDate(match) {
    let first = int(match.group(1)), second = int(match.group(2));
    if ((first > 12 && 12 >= second) || (this.dayFirst && second <= 12)) [first, second] = [second, first];
    return this._date(first, second, match.group(3)) || match.group(0);
  }

  _dotDate(match) {
    let day = int(match.group(1)), month = int(match.group(2));
    if (month > 12 && 12 >= day) [day, month] = [month, day];
    return this._date(month, day, match.group(3)) || match.group(0);
  }

  _dayMonth(match) {
    const month = match.group(2);
    const spoken = this._date(_MONTH_NUMBER.get(month.toLowerCase().slice(0, 3)), int(match.group(1)), match.group(4), true);
    if (spoken === null) return match.group(0);
    return spoken + (match.group(3) && _MONTHS.includes(month) ? ". " : "");
  }

  _daysOfMonth(match) {
    const monthFirst = isalpha(charAt(match.group(1), 0));
    let [month, first, second] = monthFirst ? [match.group(1), match.group(2), match.group(3)] :
      [match.group(3), match.group(1), match.group(2)];
    first = int(first);
    second = int(second);
    if (!(1 <= first && first <= 31 && 1 <= second && second <= 31)) return match.group(0);
    const name = _MONTHS[_MONTH_NUMBER.get(month.toLowerCase().slice(0, 3)) - 1];
    const words = monthFirst ? `${name} ${ordinal(first)} to ${ordinal(second)}` :
      `the ${ordinal(first)} to the ${ordinal(second)} of ${name}`;
    return ` ${words}${match.group(4) ? " " + year(int(match.group(4))) : ""} `;
  }

  _dayRange(match) {
    const names = [];
    for (const name of [match.group(1), match.group(3)]) {
      const key = name.toLowerCase();
      names.push(this.abbreviations.has(key) ? this.abbreviations.get(key)[1] : _DAY_NAMES.get(key) ?? name);
    }
    const following = lstrip(match.string.slice(match.end()));
    const first = re.match(r`[A-Za-z']+`, following);
    const ends = Boolean(match.group(4)) && (!following || (isupper(charAt(following, 0)) && first !== null &&
                                                            _SENTENCE_STARTERS.has(first.group(0).toLowerCase())));
    return `${names[0]} to ${names[1]}${ends ? " ." : ""}`;
  }

  _shortDate(match) {
    const firstText = match.group(1), secondText = match.group(2);
    if (len(firstText) > 2 || len(secondText) > 2) return null;
    let first = int(firstText), second = int(secondText);
    const before = _before(match.string, match.start());
    if (1 <= first && first <= 12 && 20 <= second && second <= 49 && before.includes("card")) {
      return ` ${_MONTHS[first - 1]} ${year(2000 + second)} `;
    }
    const last = before.length ? before.at(-1) : "";
    const classic = first < second && _CLASSIC_FRACTIONS.has(second);
    const zero = (len(firstText) === 2 && firstText[0] === "0") || (len(secondText) === 2 && secondText[0] === "0");
    if (!(zero || (12 < first && first <= 31 && second <= 12 && !(first === 24 && second === 7)) ||
          (_DATE_BEFORE.has(last) && (!classic || last === "on")) ||
          (this.dated && !classic && first !== second))) {
      return null;
    }
    if (first > 12 || (this.dayFirst && second <= 12)) [first, second] = [second, first];
    return this._date(first, second);
  }

  _fraction(match) {
    const spoken = this._shortDate(match);
    if (spoken) return spoken;
    const top = int(match.group(1)), bottom = int(match.group(2));
    if ((top === 24 && bottom === 7) || top === bottom) return ` ${cardinal(top)} ${cardinal(bottom)} `;
    if (!(0 < top && top < 100) || !(1 < bottom && bottom <= 100)) return ` ${cardinal(top)} over ${cardinal(bottom)} `;
    return ` ${_fractionWords(top, bottom)} `;
  }

  _mixedFraction(match) {
    const top = int(match.group(2)), bottom = int(match.group(3));
    if (!(0 < top && top < bottom)) return match.group(0);
    return ` ${numberWords(match.group(1))} and ${_fractionWords(top, bottom, true)} `;
  }

  _vulgar(match) {
    const [top, bottom] = match.group(2).normalize("NFKC").split("⁄").map((part) => int(part));
    if (match.group(1) === null) return ` ${top}/${bottom} `;
    return ` ${cardinal(int(match.group(1)))} and ${_fractionWords(top, bottom, true)} `;
  }

  _phone(match) {
    const groups = match.groups().filter((g) => g);
    return " " + groups.map((g) => (g === "800" ? "eight hundred" : digits(g, "oh"))).join(", ") + " ";
  }

  _measure(match) {
    const unit = match.group(3);
    const names = this.exactUnits.get(unit) || this.units.get(unit.toLowerCase());
    if (names === undefined || (len(unit) === 1 && ["-", "'", "/"].includes(charAt(match.string, match.end(3))))) {
      return match.group(0);
    }
    if (unit === "p" && isspace(charBefore(match.string, match.end(3) - 1)) && re.match(r`\.\s?\d`, match.string.slice(match.end(3)))) {
      return match.group(0);
    }
    const [one, many] = names;
    const value = _decimalComma(match.group(1)), upper = match.group(2) && _decimalComma(match.group(2));
    if (upper) return ` ${numberWords(value)} to ${numberWords(upper)} ${many} `;
    return ` ${numberWords(value)} ${["1", "1.0"].includes(value) ? one : many} `;
  }

  _square(match) {
    const unit = match.group(2);
    const names = new Map([["in", ["inch", "inches"]]]).get(unit) || this.exactUnits.get(unit) || this.units.get(unit);
    if (names === undefined) throw error("KeyError", unit);
    const [one, many] = names;
    const kind = "²2".includes(match.group(3)) ? "square" : "cubic";
    const value = _decimalComma(match.group(1));
    return ` ${numberWords(value)} ${kind} ${["1", "1.0"].includes(value) ? one : many} `;
  }

  _counted(text, end) {
    const after = re.match(r`\s*([A-Za-z]+)`, text.slice(end));
    if (!after) return false;
    const word = after.group(1).toLowerCase();
    if (["people", "men", "women", "children", "feet", "miles"].includes(word)) return true;
    return word.length > 3 && word.endsWith("s") && !word.endsWith("ss") && !_NOT_COUNTED.has(word) &&
      this.isWord(word.slice(0, -1));
  }

  _number(match, text) {
    const value = match.group(0);
    const plain = value.replaceAll(",", "");
    if (!plain.includes(".") && !value.includes(",") && !plain.startsWith("0") && len(plain) > 2) {
      const kind = _identifier(text, match.start());
      const limit = new Map([["phone", 3], ["pin", 3], ["strong", 4], ["enter", 4], ["weak", 5]]).get(kind) ?? 7;
      if (len(plain) >= limit && !(kind === null && plain.endsWith("000")) &&
          !(kind === "enter" && len(plain) === 4 && 1900 <= int(plain) && int(plain) <= 2099) &&
          !([null, "phone", "weak"].includes(kind) && this._counted(text, match.end()))) {
        return ` ${digits(plain, kind === "phone" ? "oh" : "zero")} `;
      }
    }
    if (!plain.includes(".") && !value.includes(",") && len(plain) === 4 && !plain.startsWith("0")) {
      const number = int(plain);
      const before = re.findall(r`[A-Za-z]+`, tail(text.slice(0, match.start()), 24));
      const after = re.match(r`\s*([A-Za-z]+)`, text.slice(match.end()));
      const counted = Boolean(after) && re.search(r`(?:[^s]s|people|men|women|children|feet|miles)$`, after.group(1).toLowerCase()) !== null;
      const dated = Boolean(before.length) && (_YEAR_CONTEXT.has(before.at(-1).toLowerCase()) ||
                                               _MONTH_NUMBER.has(before.at(-1).toLowerCase().slice(0, 3)));
      const model = re.search(r`(?<![A-Za-z])([A-Z]{2,5}) $`, text.slice(0, match.start()));
      if (model && !_CAPITAL_WORDS.has(model.group(1)) && !counted) return ` ${pairs(number)} `;
      if ((1100 <= number && number <= 1999) || (2000 <= number && number <= 2099 && (dated || !counted))) return ` ${year(number)} `;
    }
    return ` ${numberWords(value)} `;
  }

  _readsAsWord(letters) {
    const lower = letters.toLowerCase();
    if (lower.length < 3 || !this.isWord(lower)) return false;
    return lower.length > 3 || ["s", "es", "ed", "ing"].some((ending) => this.isWord(lower + ending));
  }

  static _alnum(group, zero = "zero") {
    return re.findall(r`[A-Za-z]+|\d+`, group).map((run) => (isdigit(run) ? digits(run, zero) : _spelled(run))).join(" ");
  }

  static _digitGroups(groups, zero = "zero") {
    if (groups.every((group) => _shortNumber(group) && len(group) <= 2)) {
      return groups.map((group) => cardinal(int(group))).join(" , ");
    }
    return groups.map((group) => digits(group, zero)).join(" , ");
  }

  _codeWords(groups, match) {
    const token = groups.join("-");
    if (!chars(token).some((char) => isdigit(char))) return null;
    const kinds = groups.map((g) => (isdigit(g) ? "d" : chars(g).some((c) => isdigit(c)) ? "m" : isupper(g) ? "u" : "l"));
    if (kinds.every((kind) => kind === "d")) {
      if (groups.length === 2) {
        const years = groups.every((g) => len(g) === 4 && 1000 <= int(g) && int(g) <= 2100);
        if (!(match.group(1) || groups.some((g) => len(g) > 1 && g[0] === "0") ||
              (Math.min(...groups.map((g) => len(g))) >= 4 && !years) ||
              ["strong", "pin"].includes(_identifier(match.string, match.start())))) {
          return null;
        }
      }
      return Normalizer._digitGroups(groups);
    }
    if (groups.length === 2 && kinds[1] === "d" && "ul".includes(kinds[0])) {
      const [letters, number] = groups;
      if ((kinds[0] === "l" && len(letters) > 1) || this._readsAsWord(letters)) return null;
      if (_shortNumber(number)) return `${_spelled(letters)} ${cardinal(int(number))}`;
      return `${_spelled(letters)} , ${digits(number)}`;
    }
    if (groups.length === 2 && kinds[0] === "d" && (kinds[1] === "l" || len(groups[1]) === 1 ||
                                                    re.fullmatch(r`\d+[A-Za-z]+`, groups[1]))) {
      return null;
    }
    if (groups.some((g, index) => (kinds[index] === "l" && len(g) > 2) ||
                                  (kinds[index] === "m" && re.fullmatch(r`\d+(?:s|st|nd|rd|th)`, g)))) {
      return null;
    }
    if (!chars(token).some((char) => isupper(char)) && (kinds.includes("l") || kinds.some((kind) => kind === "m"))) {
      return null;
    }
    const parts = [];
    groups.forEach((group, index) => {
      const kind = kinds[index];
      if (kind === "d") {
        parts.push(digits(group));
      } else if (kind === "m") {
        parts.push(Normalizer._alnum(group));
      } else if (len(group) > 3 && this.isWord(group.toLowerCase())) {
        parts.push(group);
      } else {
        parts.push(len(group) <= 5 ? _spelled(group) : group);
      }
    });
    return parts.join(" , ");
  }

  _code(match) {
    const words = this._codeWords(match.group(2).split("-"), match);
    if (words === null) return match.group(0);
    return (match.group(1) ? " number " : " ") + words + " ";
  }

  _grouped(match) {
    const text = match.string, plus = match.group("plus");
    let lead = match.group("lead"), trail = match.group("trail");
    const core = match.group("core").split(" ");
    let head = "", tail = "";
    if (_CAPITAL_WORDS.has(lead)) {
      [head, tail, lead, trail] = [lead + " ", trail ? " " + trail : "", null, null];
    }
    const kind = _identifier(text, match.start());
    const pure = core.every((part) => isdigit(part));
    if (pure && !plus && !lead) {
      const following = text.slice(match.end());
      const amount = this._counted(text, match.end()) || re.match(r`\s?(?:` + this._unitNames + r`)(?![A-Za-z])`, following,
        re.IGNORECASE) !== null;
      if (kind === null && core[0][0] !== "0" && len(core[0]) <= 3 && core.slice(1).every((part) => len(part) === 3) &&
          (core.at(-1) === "000" || (amount && core.length > 2))) {
        return head + core.join(",") + tail;
      }
      if (!(kind || (len(core[0]) > 1 && core[0][0] === "0") || (core.length > 2 && core.some((part) => len(part) > 2)))) {
        return match.group(0);
      }
    } else if (!pure && !lead && !plus && kind === null) {
      return match.group(0);
    }
    const zero = plus || kind === "phone" || (pure && core[0][0] === "0" && core.reduce((sum, part) => sum + len(part), 0) >= 10) ? "oh" : "zero";
    let spoken;
    if (pure) {
      spoken = Normalizer._digitGroups(core, zero);
    } else {
      spoken = core.map((part) => (isdigit(part) ? digits(part, zero) : Normalizer._alnum(part, zero))).join(" , ");
    }
    if (lead) spoken = `${_spelled(lead)} , ${spoken}`;
    if (trail) spoken = `${spoken} , ${_spelled(trail)}`;
    return head + (plus ? " plus " : " ") + spoken + " " + tail;
  }

  _glued(match) {
    const out = [];
    for (const run of re.findall(r`[A-Za-z]+|\d+`, match.group(0))) {
      if (isdigit(run)) {
        out.push(_shortNumber(run) ? cardinal(int(run)) : digits(run));
      } else if (len(run) === 1 || ((isupper(run) || len(run) <= 3) && !this._readsAsWord(run))) {
        out.push(_spelled(run));
      } else {
        out.push(run);
      }
    }
    return " " + out.join(" ") + " ";
  }

  _addressPart(part) {
    const lower = part.toLowerCase();
    if (len(part) > 1 && this.isWord(lower) && (len(part) > 2 || _SHORT_WORDS.has(lower))) return part;
    return len(part) <= 3 ? _spelled(part) : part;
  }

  _spokenAddress(core) {
    const pieces = re.findall(r`[A-Za-z]+|\d+|.`, core);
    const mail = core.includes("@");
    let host = false;
    const out = [];
    pieces.forEach((piece, index) => {
      const following = index + 1 < pieces.length ? pieces[index + 1] : "";
      if (piece === "@") host = true;
      if (isdigit(piece)) {
        out.push(_addressDigits(piece));
      } else if (!isalpha(piece)) {
        out.push(_SEPARATORS.get(piece) ?? "");
      } else if (index && pieces[index - 1] === "." && (host || !mail) && (
        ["", "/", ":", "?", "#"].includes(following) ||
          (len(piece) <= 3 && (this.endings.has(piece.toLowerCase()) || !this.isWord(piece.toLowerCase()))))) {
        out.push(this.endings.get(piece.toLowerCase()) === "word" ? piece.toLowerCase() : _spelled(piece));
      } else {
        let letters = "";
        for (const part of re.findall(r`[A-Z]?[a-z]+|[A-Z]+(?![a-z])`, piece)) {
          const spoken = this._addressPart(part);
          if (spoken.startsWith(_SPELL)) {
            letters += part;
            continue;
          }
          if (letters) {
            out.push(_spelled(letters));
            letters = "";
          }
          out.push(spoken);
        }
        if (letters) out.push(_spelled(letters));
      }
    });
    return out.filter((piece) => piece).join(" ");
  }

  _address(match) {
    const whole = match.group(0);
    const text = rstrip(whole, ".,;:!?)");
    const tail = whole.slice(text.length);
    if (match.group("file")) {
      const ending = match.group("ending");
      const known = this.endings.has(ending.toLowerCase());
      const marked = Boolean(match.group("folder") || match.group("path")) || match.group("stem").includes("_");
      if (!(known || (marked && len(ending) <= 5 && (islower(ending) || isupper(ending)) &&
                      !this.isWord(ending.toLowerCase())))) {
        return whole;
      }
    }
    const core = rstrip(re.sub(r`^(?:https?://)?(?:www\.)?`, "", text), "/");
    return ` ${this._spokenAddress(core)} ${tail}`;
  }

  _chatForm(match) {
    const said = this.chat.get(match.group(0).toLowerCase());
    if (said === undefined) return match.group(0);
    if (said === "-") return " ";
    return " " + fields(said).map((part) => (part.startsWith("*") ? `${_SPELL}${part.slice(1)}${_END}` : part)).join(" ") + " ";
  }

  _inline(match) {
    const symbols = fields(match.group(2));
    if (!symbols.length || symbols.every((symbol) => len(symbol) === 1 && isascii(symbol))) return match.group(0);
    let phones;
    try {
      phones = isArpabet(symbols) ? convert("", symbols) : fromText(symbols.join(" "));
    } catch {
      return match.group(0);
    }
    this.inline.push([match.group(1) || "", phones]);
    return ` ${_INLINE}${chr(_INLINE_BASE + this.inline.length - 1)}${_INLINE} `;
  }

  _dotted(match, text) {
    const letters = match.group(0).replaceAll(".", "");
    const key = letters.toLowerCase();
    const following = lstrip(text.slice(match.end()));
    let words;
    if (key === "eg") {
      words = "for example";
    } else if (key === "ie") {
      words = "that is";
    } else {
      words = `${_SPELL}${letters.toUpperCase()}${_END}`;
    }
    const first = re.match(r`[A-Za-z']+`, following);
    const endsSentence = !following || (isupper(charAt(following, 0)) && first && _SENTENCE_STARTERS.has(first.group(0).toLowerCase()));
    return ` ${words}${endsSentence && match.group(0).endsWith(".") ? " ." : ""} `;
  }

  _abbreviation(match, text) {
    const token = match.group(1), stop = match.group(2);
    const key = token.toLowerCase();
    const following = text.slice(match.end());
    const nextWord = re.match(r`\s*([A-Za-z]+|\d)`, following);
    const capitalNext = Boolean(nextWord) && isupper(nextWord.group(1)[0]);
    const capitalBefore = re.search(r`[A-Z][a-z]+\s+$`, text.slice(0, match.start())) !== null;
    if (["st", "dr"].includes(key) && isupper(token[0])) {
      if (capitalNext && (stop || key === "dr")) return key === "st" ? " saint " : " doctor ";
      if (capitalBefore && stop) return (key === "st" ? " street" : " drive") + (!strip(following) ? " ." : " ");
      return match.group(0);
    }
    if (!this.abbreviations.has(key)) return match.group(0);
    let [when, words] = this.abbreviations.get(key);
    const numberNext = Boolean(nextWord) && isdigit(nextWord.group(1));
    if (when === "title") {
      if (!(isupper(token[0]) && (capitalNext || stop))) return match.group(0);
    } else if (when === "number") {
      const previous = re.search(r`([A-Za-z]+)\.?\s+$`, text.slice(0, match.start()));
      if (!(stop && (numberNext || (key === "no" && previous && _NUMBERED.has(previous.group(1).toLowerCase()))))) {
        return match.group(0);
      }
    } else if (!stop || (when === "small" && isupper(token))) {
      return match.group(0);
    } else if (["mar", "sun", "sat", "jan", "dec", "max", "min", "est", "no"].includes(key) && !isupper(token[0]) && !numberNext) {
      if (!(["max", "min", "est"].includes(key) && nextWord && islower(nextWord.group(1)[0]))) return match.group(0);
    }
    if (key === "est" && !numberNext) words = "estimated";
    const endsSentence = when !== "title" && (!strip(following) || (capitalNext && _SENTENCE_STARTERS.has(nextWord.group(1).toLowerCase())));
    return ` ${words}${endsSentence ? " ." : ""} `;
  }

  rewrite(text) {
    text = _VULGAR.sub((match) => this._vulgar(match), text);
    text = this._area.sub((match) => this._square(match), text);
    text = text.replaceAll("²", " squared ").replaceAll("³", " cubed ");
    text = text.normalize("NFKC").replaceAll("⁄", "/").replaceAll("−", " minus ");
    if (!isascii(text)) {
      text = _ACCENTED.sub((m) => "{" + _ACCENT_DECIDES.get(m.group(1).toLowerCase()) + (m.group(2) ? " Z" : "") + "}", text);
      text = chars(text).map((char) => _plainLetter(char)).join("");
    }
    text = re.sub(r`(?<=\d)–(?=\d)`, "-", text);
    text = _DAY_RANGE.sub((match) => this._dayRange(match), text);
    for (const [old, fresh] of [["‘", "'"], ["’", "'"], ["‚", "'"], ["‛", "'"], ["`", "'"], ["´", "'"], ["“", '"'], ["”", '"'],
      ["„", '"'], ["‟", '"'], ["«", '"'], ["»", '"'], ["–", "—"], ["―", "—"], ["[", "("], ["]", ")"]]) {
      text = text.replaceAll(old, fresh);
    }
    this.inline = [];
    text = re.sub(r`([A-Za-z']+)?\{([^{}]*)\}`, (match) => this._inline(match), text);
    text = text.replaceAll("{", "(").replaceAll("}", ")");
    text = _ADDRESS.sub((match) => this._address(match), text);
    text = text.replaceAll("→", " to ");
    text = _EMOJI.sub(" ", text);
    text = _EMOTICON.sub(" ", text);
    text = re.sub(r`\.{3,}`, "…", text);
    text = re.sub(r`(?<=\d)\s-\s(?=\d[\d.,]*\s?=)`, " minus ", text);
    text = re.sub(r`(?<![\d.,/-])(\d[\d.,]*)-(?=\d[\d.,]*=)`, r`\1 minus `, text);
    text = re.sub(r`-{2,}|\s-\s`, "—", text);
    text = re.sub(r`\bw/o\b`, " without ", text, re.IGNORECASE);
    text = re.sub(r`\bw/(?=\s|$)`, " with ", text, re.IGNORECASE);
    text = re.sub(r`\bn/a\b`, " not applicable ", text, re.IGNORECASE);
    text = text.replaceAll("'n'", " 'n ");
    if (re.search(r`[<>≥≤≠]|!=`, text)) text = Normalizer._markComparisons(text);
    if (re.search(r`\d`, text)) text = this._figures(text);
    return this._signs(text);
  }

  _figures(text) {
    text = _FORMULA_END.sub((match) => match.group(0).slice(0, -1) + _FORMULA_SIGN, text);
    text = _CONTINENTAL.sub((match) => Normalizer._continental(match), text);
    text = _COMMA_AFTER_SIGN.sub(r`\1.\2`, text);
    text = _COMMA_BEFORE_SIGN.sub(r`\1.\2`, text);
    text = _MONEY.sub((match) => this._money(match), text);
    text = _RANGE_BEFORE_SIGN.sub(r`\1 to `, text);
    text = _MONEY_AFTER.sub((match) => this._money(match), text);
    text = re.sub(r`(?<![\w.])(\d[\d,]*(?:\.\d+)?)\s?¢`,
      (m) => ` ${numberWords(m.group(1))} ${m.group(1) === "1" ? "cent" : "cents"} `, text);

    const clock = r`\d{1,2}:[0-5]\d(?:\s?[AaPp]\.?[Mm]\.?)?|\b\d{1,2}\s?[AaPp]\.?[Mm]\.?`;
    text = re.sub(r`(` + clock + r`)\s(` + _ZONES + r`)\b`, (m) => `${m.group(1)} ${_spelled(m.group(2))}`, text);
    text = re.sub(r`(?<![\d.,:])(\d{1,2})\.([0-5]\d)(?=\s?[AaPp]\.?[Mm]\b)`, r`\1:\2`, text);
    text = re.sub(r`(?<![\d.,:])(\d{1,2})\.(00|15|30|45)(\s?(?:to|until|till|and|[-—])\s?)(\d{1,2})\.(00|15|30|45)(?!\d|\.\d)`,
      (match) => this._dotTimes(match), text);
    text = re.sub(r`(` + clock + r`)\s?[-—]\s?(?=\d{1,2}(?::[0-5]\d|\s?[AaPp]\.?[Mm]\b))`, r`\1 to `, text);
    text = _RATIO.sub((match) => this._ratio(match), text);
    text = re.sub(r`(?<![\d:])(\d{1,2}):([0-5]\d)(?::([0-5]\d))?` + _HALF_DAY + r`?(?![\d:])`, (match) => this._time(match), text);
    text = re.sub(r`(?<![\d.:,])(\d{1,2})` + _HALF_DAY + r`(?![A-Za-z])`,
      (m) => ` ${cardinal(int(m.group(1)))} ` + Normalizer._halfDay(m, m.group(2), m.group(3)), text);

    let seen = re.findall(r`(?<![\d/.])(\d{1,2})/(\d{1,2})(?:/(?:\d{4}|\d{2}))?(?![\d/])`, text).map(([a, b]) => [int(a), int(b)]);
    seen = seen.filter(([a, b]) => !(a === 24 && b === 7));
    this.dayFirst = seen.some(([a, b]) => a > 12 && 12 >= b) && !seen.some(([a, b]) => b > 12 && 12 >= a);
    this.dated = re.search(r`(?<![\d/])\d{1,2}/\d{1,2}/(?:\d{4}|\d{2})(?![\d/])`, text) !== null;
    text = re.sub(r`(?<![\d-])(\d{4})-(\d{1,2})-(\d{1,2})(?![\d-])`,
      (m) => this._date(int(m.group(2)), int(m.group(3)), m.group(1)) || m.group(0), text);
    text = re.sub(r`(?<![\d/])(\d{4})/(\d{1,2})/(\d{1,2})(?![\d/])`,
      (m) => this._date(int(m.group(2)), int(m.group(3)), m.group(1)) || m.group(0), text);
    text = re.sub(r`(?<![\d.])(\d{1,2})\.(\d{1,2})\.(\d{4})(?!\d|\.\d)`, (match) => this._dotDate(match), text);
    text = re.sub(r`(?<![\d/])(\d{1,2})/(\d{1,2})/(\d{4}|\d{2})(?![\d/])`, (match) => this._slashDate(match), text);
    text = re.sub(r`\b(` + _MONTH_PATTERN + r`)\.?\s+(\d{1,2})(?:st|nd|rd|th)?\s?[-—]\s?(\d{1,2})(?:st|nd|rd|th)?(?:,?\s+(\d{4}))?(?![\d:])`,
      (match) => this._daysOfMonth(match), text);
    text = re.sub(r`(?<![\d.,/:-])(\d{1,2})(?:st|nd|rd|th)?\s?[-—]\s?(\d{1,2})(?:st|nd|rd|th)?\s+(` + _MONTH_PATTERN + r`)\b(?:,?\s+(\d{4}))?`,
      (match) => this._daysOfMonth(match), text);
    text = re.sub(r`\b(` + _MONTH_PATTERN + r`)\.?\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s+(\d{4}))?(?![\d:])`,
      (m) => this._date(_MONTH_NUMBER.get(m.group(1).toLowerCase().slice(0, 3)), int(m.group(2)), m.group(3)) || m.group(0), text);
    text = re.sub(r`(?<![\d.,/:-])(\d{1,2})(?:st|nd|rd|th)?\s+(` + _MONTH_PATTERN + r`)\b(\.(?=\s+[a-z\d]))?(?:,?\s+(\d{4}))?`,
      (match) => this._dayMonth(match), text);

    text = re.sub(r`(?<![\d-])(?:\+?(1)[-.\s])?\(?(\d{3})\)?[-.\s](\d{3})[-.\s](\d{4})(?![\d-])`, (match) => this._phone(match), text);
    text = re.sub(r`(?<![\w.,-])(\d{3})-(\d{4})(?![\w-])`, (match) => this._phone(match), text);
    text = re.sub(r`(?<![\w.])([vV])?(\d+(?:\.\d+){2,})(?:-(\d+)(?![\w-]|\.\d))?(?![\w])`,
      (m) => " " + (m.group(1) ? _spelled(m.group(1)) + " " : "") +
        m.group(2).split(".").map((part) => _versionPart(part)).join(" point ") +
        (m.group(3) ? " dash " + numberWords(m.group(3)) : "") + " ", text);
    text = re.sub(r`(?<![\w.])([vV])(\d+)\.(\d{2,3})(?!\d|\.\d|\w)`,
      (m) => ` ${_spelled(m.group(1))} ${cardinal(int(m.group(2)))} point ${_minor(m.group(3))} `, text);
    text = re.sub(r`\b(` + _VERSIONED + r`)(\.?\s(?:(?:from|to)\s)?)(\d+)\.(\d{2,3})(?:(\s(?:to|or|and)\s)(\d+)\.(\d{2,3}))?(?!\d|\.\d|\s?%|\s(?:percent|million|billion)\b)`,
      (m) => `${m.group(1)}${m.group(2)}${cardinal(int(m.group(3)))} point ${_minor(m.group(4))}` +
        (m.group(5) ? `${m.group(5)}${cardinal(int(m.group(6)))} point ${_minor(m.group(7))}` : "") + " ",
      text, re.IGNORECASE);
    text = _CODE.sub((match) => this._code(match), text);
    text = _SLASHED.sub((m) => " " + Normalizer._digitGroups(m.group(1).split("/")) + " ", text);
    text = _GROUPED.sub((match) => this._grouped(match), text);

    text = re.sub(r`(?<![\w.])-(?=\d)`, " minus ", text);
    text = re.sub(r`(?:(?<=\d)\s?[xX×]|×)\s?(?=\d[\d.,]*\s?(?:` + _LENGTHS + r`)\b)`, " by ", text);
    text = re.sub(r`(?<=\d)\s[xX×]\s(?=\d)`, " times ", text);
    text = re.sub(r`(?<![\w/'])[A-Za-z0-9/]*[0-9/][A-Za-z0-9/]*(?![\w/'])`, (match) => this._chatForm(match), text);
    text = re.sub(r`(?<![\w.])'?(\d{2}|\d{4})'?s\b`,
      (m) => " " + _pluralOf(len(m.group(1)) === 4 ? year(int(m.group(1))) : cardinal(int(m.group(1)))) + " ", text);
    text = re.sub(r`(?<![\w.])(\d+)(?:st|nd|rd|th)\b`, (m) => ` ${ordinal(int(m.group(1)))} `, text);
    text = re.sub(r`(?<![\w.])(144|240|360|480|540|576|720|900|1080|1440|2160|4320)([pi])\b`,
      (m) => ` ${pairs(int(m.group(1)))} ${_spelled(m.group(2))} `, text);
    text = re.sub(r`(\d[\d,]*(?:\.\d+)?)\s?%`, (m) => ` ${numberWords(m.group(1))} percent `, text);
    text = this._areaPlain.sub((match) => this._square(match), text);
    text = this._unit.sub((match) => this._measure(match), text);
    text = re.sub(r`(?<![\d/.,-])(\d+) (\d)/(2|3|4|5|6|8|10|16)(?![\d/]|\.\d)`, (match) => this._mixedFraction(match), text);
    text = re.sub(r`(?<![\d/.])(\d+)/(\d+)(?![\d/]|\.\d)`, (match) => this._fraction(match), text);
    text = re.sub(r`(?<![\w.,-])(\d{4})[-–](\d{4})(?![\w.,-])`, (m) => ` ${year(int(m.group(1)))} to ${year(int(m.group(2)))} `, text);
    text = re.sub(r`(?<![\w.,-])(\d+)[-–](\d+)(?![\w-]|[.,]\d)`, (m) => ` ${numberWords(m.group(1))} to ${numberWords(m.group(2))} `, text);
    text = re.sub(r`(?<![\w.])(\d+)x\b`, (m) => ` ${numberWords(m.group(1))} times `, text);
    text = re.sub(r`(?<=\d)\^(?=\d)`, " to the power of ", text);
    return text;
  }

  static _namedLetters(text) {
    if (!chars("=<>+*/^()≤≥≠≈×÷±").some((sign) => text.includes(sign))) return text;
    const plain = _withoutAngles(text);
    const places = new Set(_LETTER_PLACES.flatMap((pattern) => pattern.finditer(plain).map((match) => match.start("letter"))));
    if (!places.size) return text;
    let out = "", index = 0;
    for (const char of text) {
      out += places.has(index) ? `${_SPELL}${char.toUpperCase()}${_END}` : char;
      index += char.length;
    }
    return out;
  }

  static _markComparisons(text) {
    const plain = _withoutAngles(text);

    const mark = (match) => {
      const before = plain.slice(0, match.start()), after = plain.slice(match.end());
      const value = _VALUE_BEFORE.search(before);
      if (plain[match.start("sign")] !== match.group("sign")[0] || value === null || !_VALUE_AFTER.match(after)) {
        return match.group(0);
      }
      let start = value.start();
      if (")]".includes(value.group(0))) {
        let depth = 0;
        while (start >= 0) {
          depth += (")]".includes(before[start]) ? 1 : 0) - ("([".includes(before[start]) ? 1 : 0);
          if (depth === 0) break;
          start -= 1;
        }
        while (start > 0 && (isalnum(charBefore(before, start)) || "_.".includes(before[start - 1]))) {
          start -= charBefore(before, start).length;
        }
      }
      const word = re.search(r`[A-Za-z']+$`, rstrip(before.slice(0, Math.max(start, 0))));
      if (word && !_CLAUSE_OPENERS.has(word.group(0).toLowerCase())) return match.group(0);
      return _IS + match.group(0);
    };

    return _COMPARED.sub(mark, text);
  }

  static _compared(match, words) {
    const marked = match.group(0).startsWith(_IS) || rstrip(match.string.slice(0, match.start()), " ").endsWith(_IS);
    return ` ${marked ? "is " : ""}${words} `;
  }

  _joinedComparisons(text) {
    const plain = _withoutAngles(text);

    const read = (match) => {
      const before = rstrip(text.slice(0, match.start()), _IS), after = text.slice(match.end());
      if (plain[match.start()] !== match.group(0)) return match.group(0);
      if (!(_FIGURE_BEFORE.search(before) || _FIGURE_AFTER.match(after) ||
            (_LETTER_BEFORE.search(before) && _LETTER_AFTER.match(after)))) {
        return match.group(0);
      }
      return Normalizer._compared(match, match.group(0) === "<" ? "less than" : "greater than");
    };

    return _JOINED_COMPARISON.sub(read, text);
  }

  _signs(text) {
    text = Normalizer._namedLetters(text);
    if (text.includes("<") || text.includes(">")) text = this._joinedComparisons(text);
    text = re.sub(r`(?<![\w-])(` + _SIZES + r`)-(` + _SIZES + r`)(?![\w-])`,
      (m) => ` ${_spelled(m.group(1))} to ${_spelled(m.group(2))} `, text);
    text = re.sub(r`#(?=\d)`, " number ", text);
    text = re.sub(r`#(?=[A-Z]{1,4}-?\d)`, " number ", text);
    text = re.sub(r`#(?=[A-Za-z])`, " hashtag ", text);
    text = re.sub(r`~(?=\s?\d)`, " about ", text);
    text = re.sub(r`(?<=[\w\s` + _END + _IS + r`])(>=|<=|!=)(?=[\w\s` + _SPELL + r`])`,
      (m) => Normalizer._compared(m, _COMPARISONS.get(m.group(1))), text);
    text = re.sub(r`(?<=\d) Ti\b`, ` ${_spelled("TI")}`, text);
    text = re.sub(r`\b([Rr])ef\.\s?[Nn]o\.(?=\s)`, r`\1eference number`, text);
    if (text.includes(".")) {
      text = re.sub(r`(?<![\w.])(?:[A-Z]\.(?: [A-Z]\.)+|[Ee]\. g\.|[Ii]\. e\.)`,
        (m) => (["E. G.", "I. E."].includes(m.group(0)) ? ` ${_spelled(m.group(0)[0] + m.group(0)[3])} ` : m.group(0).replaceAll(" ", "")), text);
      text = this._dottedForm.sub((m) => this._dotted(m, text), text);
    }
    text = re.sub(r`\b([A-Za-z]{1,6})\b(\.?)(?![A-Za-z'’])`, (m) => this._abbreviation(m, text), text);
    if (re.search(r`\d`, text)) {
      text = _GLUED.sub((match) => this._glued(match), text);
      text = re.sub(r`(?<![\w.])\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?|(?<![\w.])\.\d+`, (m) => this._number(m, text), text);
    }
    text = re.sub(r`(?<=[A-Za-z])/(?=[A-Za-z])`, " ", text);
    text = re.sub(r`(?<=\d)` + _IS + r`?\s?[<>]\s?(?=\d)|(?<=\s)[<>](?=\s)`,
      (m) => Normalizer._compared(m, m.group(0).includes("<") ? "less than" : "greater than"), text);
    text = re.sub("[" + re.escape([..._SYMBOL_WORDS.keys()].join("")) + "]",
      (m) => ("≥≤≠".includes(m.group(0)) ? Normalizer._compared(m, _SYMBOL_WORDS.get(m.group(0))) : ` ${_SYMBOL_WORDS.get(m.group(0))} `), text);
    return text.replaceAll(_IS, "");
  }

  static _unstretched(word) {
    if (!re.search(r`(.)\1\1`, word)) return [];
    const cut = (doubleInside, doubleFinal) => {
      const replace = (match) => {
        const final = match.end() === word.length;
        return match.group(1).repeat((final ? doubleFinal : doubleInside) ? 2 : 1);
      };
      return re.sub(r`(.)\1{2,}`, replace, word);
    };
    const liked = Boolean(re.search(r`([lfsz])\1\1+$`, word)) || (word.length > 0 && chars(word).every((c) => c === "m")) ||
      re.sub(r`(.)\1{2,}$`, r`\1`, word) === "to";
    const ordered = [cut(true, liked), cut(true, !liked), cut(false, liked), cut(false, !liked)];
    return [...new Set(ordered)];
  }

  static _chatWords(chat, raw) {
    if (chat === "-") return [];
    return fields(chat).map((part) => (part.startsWith("*") ? Word(part.slice(1).toLowerCase(), { raw, spell: true }) :
      Word(part.toLowerCase(), { raw: part })));
  }

  static _reply(out, place) {
    const marks = [];
    for (const step of [-1, 1]) {
      let index = place + step;
      while (0 <= index && index < out.length && isPunct(out[index]) && "\"'()".includes(out[index].mark)) index += step;
      if (!(0 <= index && index < out.length)) {
        marks.push("");
      } else if (!isPunct(out[index])) {
        return false;
      } else {
        marks.push(out[index].mark);
        const beyond = 0 <= index + step && index + step < out.length ? out[index + step] : null;
        if (out[index].mark === "," && beyond !== null && !isPunct(beyond) && len(beyond.text) === 1 && beyond.text !== "i") {
          return false;
        }
      }
    }
    return !(marks[0] === "," && marks[1] === ",");
  }

  _wordTokens(raw, allCaps, previous, following = true, fresh = false) {
    const lower = raw.toLowerCase();
    const chat = this.chat.get(lower);
    if (chat !== undefined && (len(raw) > 1 || islower(raw)) && !this.replies.has(lower)) {
      return Normalizer._chatWords(chat, raw);
    }
    if (_ROMAN.has(raw) && previous && isupper(previous[0])) {
      const number = _ROMAN.get(raw);
      const words = _CARDINAL_AFTER.has(previous.toLowerCase()) ? cardinal(number) : "the " + ordinal(number);
      return fields(words).map((word) => Word(word, { raw }));
    }
    const letters = raw.replaceAll("'", "");
    const possessive = lower.endsWith("'s");
    const stem = possessive ? raw.slice(0, -2) : raw;
    if (len(stem) === 1 && isalpha(stem)) {
      const label = stem === "A" && previous && (!following || (!fresh && _LABELLED.has(previous.toLowerCase())));
      if (["a", "A", "I", "i"].includes(stem) && !possessive && !label) return [Word(stem.toLowerCase(), { raw })];
      return [Word(lower, { raw, spell: true })];
    }
    if (len(stem) > 2 && "SsZz".includes(stem[0]) && new Set(lower).size === 1 && (allCaps || !isupper(stem))) {
      return [Word(lower, { raw, phones: [[lower[0], 0]] })];
    }
    if (isupper(stem) && isalpha(stem) && 2 <= len(stem) && len(stem) <= 5 && (!allCaps || !this.isWord(stem.toLowerCase()))) {
      if (_INITIALISMS.has(stem) || !this.isWord(stem.toLowerCase())) return [Word(lower, { raw, spell: true })];
    }
    if (!isalpha(letters)) return [];
    const capitals = re.fullmatch(r`[a-z]+(?:[A-Z][a-z]+)*[A-Z]{2,}(?:'s)?`, raw) !== null;
    if (capitals || !this.isWord(lower)) {
      for (const candidate of capitals ? [] : Normalizer._unstretched(lower)) {
        if (this.isWord(candidate)) return [Word(candidate, { raw })];
      }
      const parts = re.findall(r`[A-Z]?[a-z']+|[A-Z]+(?![a-z])`, raw);
      if (parts.length > 1 && parts.join("") === raw) {
        const out = [];
        for (const part of parts) {
          const named = capitals && isupper(part) ? _INITIALISMS.has(part) : false;
          const spelled = len(part) === 1 || named || (isupper(part) && !this.isWord(part.toLowerCase()));
          if (capitals && out.length && out.at(-1).spell && (spelled || part === "'s")) {
            out[out.length - 1] = { ...out.at(-1), text: out.at(-1).text + part.toLowerCase(), raw: out.at(-1).raw + part };
          } else {
            out.push(Word(part.toLowerCase(), { attach: Boolean(out.length), raw: part, spell: spelled }));
          }
        }
        return out;
      }
    }
    return [Word(lower, { raw })];
  }

  tokens(text) {
    text = this.rewrite(text);
    const runs = re.findall(r`[A-Za-z]{2,}`, text);
    const allCaps = runs.length >= 3 && runs.filter((run) => isupper(run)).length >= 0.6 * runs.length;
    const out = [];
    const pattern = re.compile(
      _SPELL + r`([A-Za-z ]+)` + _END + r`|` + _INLINE + r`(.)` + _INLINE +
      r`|('?[A-Za-z]+(?:'[A-Za-z]+)*)|(\d+)|(-)|(\S)`);
    let attach = false;
    let previous = "";
    let fresh = true;
    const short = [];
    const replies = [];
    for (const match of pattern.finditer(text)) {
      let [spelled, inline, word, number, hyphen, other] = match.groups();
      const before = match.start() ? charBefore(text, match.start()) : " ";
      if (hyphen) {
        attach = Boolean(out.length) && !isPunct(out.at(-1)) && !isspace(before) &&
          match.end() < text.length && isalnum(charAt(text, match.end()));
        continue;
      }
      let added = [];
      if (spelled !== null) {
        added = [Word(spelled.replaceAll(" ", "").toLowerCase(), { raw: spelled, spell: true })];
      } else if (inline !== null) {
        const [written, phones] = item(this.inline, ord(inline) - _INLINE_BASE);
        added = [Word(written.toLowerCase(), { raw: written, phones })];
      } else if (word !== null) {
        if (word.startsWith("'") && !_LEADING_APOSTROPHE.has(word.toLowerCase())) {
          out.push(Punct("'"));
          word = word.slice(1);
        } else if (word.startsWith("'") && !this.isWord(word.toLowerCase())) {
          word = word.slice(1);
        }
        added = this._wordTokens(word, allCaps, previous, re.match(r`\s*[A-Za-z]`, text.slice(match.end())) !== null, fresh);
        previous = word;
        if (["Ss", "ss", "Zz", "zz"].includes(word) && added.length === 1 && (isspace(before) || "\"'(".includes(before)) &&
            re.match(r`[.!?…,;:—\"')]*(?:\s|$)`, text.slice(match.end()))) {
          short.push(out.length);
        }
        if (this.replies.has(word.toLowerCase()) && (len(word) > 1 || islower(word)) && added.length === 1 &&
            (isspace(before) || "\"'".includes(before)) &&
            re.match(r`(?:[.?…,;—]*[\"']?(?:\s|$)|!+[\"']?\s*$)`, text.slice(match.end()))) {
          replies.push(out.length);
        }
      } else if (number !== null) {
        added = fields(numberWords(number)).map((part) => Word(part, { raw: number }));
      } else if (PUNCTUATION.includes(other)) {
        if (!(other === "'" && isalnum(before) && match.end() < text.length && isalnum(charAt(text, match.end())))) {
          out.push(Punct(other));
        }
        if (".!?;…".includes(other)) fresh = true;
        attach = false;
        continue;
      }
      if (added.length && attach) added[0] = { ...added[0], attach: true };
      out.push(...added);
      attach = false;
      fresh = fresh && !added.length;
    }
    for (const place of short) {
      let first = place, last = place + 1;
      while (first && (!isPunct(out[first - 1]) || "\"'()".includes(out[first - 1].mark))) first -= 1;
      while (last < out.length && (!isPunct(out[last]) || "\"'()".includes(out[last].mark))) last += 1;
      if (out.slice(first, last).filter((token) => !isPunct(token))
        .every((token) => _SOUNDS.has(token.text) || (token.phones !== null && new Set(token.text).size === 1))) {
        out[place] = { ...out[place], phones: [[out[place].text[0], 0]] };
      }
    }
    for (const place of [...replies].reverse()) {
      if (Normalizer._reply(out, place)) {
        const raw = out[place].raw;
        out.splice(place, 1, ...Normalizer._chatWords(this.chat.get(raw.toLowerCase()), raw));
      }
    }
    return out;
  }
}

let _DEFAULT = null;

function tokens(text, isWord = null) {
  if (isWord === null) {
    if (_DEFAULT === null) _DEFAULT = new Normalizer();
    return _DEFAULT.tokens(text);
  }
  return new Normalizer(isWord).tokens(text);
}
return {Word, Punct, cardinal, ordinal, digits, year, pairs, numberWords, duration, Normalizer, tokens};
})();
// js/dizione/engine.js
modules["engine"] = (() => {
const morphology = modules["morphology"];
const sentence = modules["sentence"];
const tables = modules["tables"];
const { Normalizer } = modules["normalize"];
const { Aligner } = modules["align"];
const { convert, fromText, settleStress } = modules["convert"];
const { Model } = modules["g2p"];
const { Homographs } = modules["homographs"];
const { PACKED, unpackLexicon, gunzip } = modules["lexicon"];
const { Unit } = modules["sentence"];
const { tokenize, ValueError } = modules["symbols"];

const LEIGH = /(?<=[a-z]{2})leigh(?=s?$)/g;
const VIRUS = ["viruses", "virus"];
let letterNames = null;

class Phonemizer {
  constructor({ lexicon, align, model = null, homographs = null }, overrides = null, joinPhrases = true) {
    this.lexicon = lexicon;
    this.aligner = new Aligner(align);
    this.model = model;
    this.homographs = homographs ? new Homographs(homographs) : null;
    this.functions = tables.functionWords();
    this.phrases = joinPhrases ? tables.phrases() : new Map();
    this.phraseLength = Math.max(1, ...[...this.phrases.keys()].map((key) => key.split(" ").length));
    this.exceptions = tables.pronunciations("exceptions.txt");
    this.names = tables.names("exceptions.txt");
    this.userNames = new Set();
    this.overrides = new Map();
    this.countNames();
    if (overrides) this.addOverrides(overrides);
    this.normalizer = new Normalizer((word) => this.isWord(word));
    this.cache = new Map();
  }

  countNames() {
    this.nameStarts = new Set([...this.names.keys()].map((key) => key.split(" ")[0]));
    this.nameLength = Math.max(1, ...[...this.names.keys()].map((key) => key.split(" ").length));
  }

  addOverrides(source) {
    for (const [word, entry] of tables.pronunciations(source)) this.overrides.set(word, entry);
    for (const [key, entry] of tables.names(source)) { this.names.set(key, entry); this.userNames.add(key); }
    this.countNames();
    this.cache = new Map();
  }

  entry(word, [kind, value]) {
    return kind === "phones" ? value : convert(word, value, this.aligner.align(word, value));
  }

  known(word) {
    if (this.overrides.has(word)) return this.entry(word, this.overrides.get(word));
    if (this.exceptions.has(word)) return this.entry(word, this.exceptions.get(word));
    const text = this.lexicon.get(word);
    return text !== undefined && text !== null ? fromText(text) : null;
  }

  ordinary(word) {
    if (word.length < 3 || !["s", "es", "ed", "ing"].some((ending) => this.lexicon.has(word + ending))) return null;
    return this.known(word);
  }

  guess(word) {
    if (this.model === null) return this.spell(word);
    const spelling = this.model.spellable(word), symbols = this.model.predict(spelling), voiced = (symbol) => "012".includes(symbol.at(-1));
    symbols.forEach((symbol, k) => {
      if (symbol === "R" && ![k - 1, k + 1].some((j) => j >= 0 && j < symbols.length && voiced(symbols[j]))) symbols[k] = "ER0";
    });
    if (!symbols.some(voiced)) return this.spell(word);
    return sentence.promote(convert(spelling, symbols, this.aligner.align(spelling, symbols)));
  }

  spell(letters) {
    letterNames ||= new Map([...tables.mapping("letters.txt")].map(([key, value]) => [key, fromText(value)]));
    const text = letters.toLowerCase(), possessive = text.endsWith("'s");
    const names = [...(possessive ? [...letters].slice(0, -2).join("") : letters).toLowerCase()].filter((c) => letterNames.has(c)).map((c) => letterNames.get(c));
    const out = names.flatMap((name, index) => name.map(([phone, stress]) => [phone, stress && index < names.length - 1 ? 2 : stress]));
    return possessive && out.length ? morphology.plural(out) : out;
  }

  isWord(word) {
    return this.lexicon.has(word) || this.functions.has(word) || this.exceptions.has(word) || this.overrides.has(word);
  }

  fromParts(word) {
    if (word.endsWith("'s") && word.length > 3) {
      const found = this.fromParts(word.slice(0, -2));
      return found && [morphology.plural(found[0]), found[1]];
    }
    LEIGH.lastIndex = 0;
    if (LEIGH.test(word)) return this.word(word.replace(LEIGH, "ley"));
    for (const tail of VIRUS) {
      const second = word.endsWith(tail) && word.length - tail.length > 2 ? this.known(tail) : null;
      if (second !== null) {
        const [first, source] = this.word(word.slice(0, -tail.length));
        return [sentence.promote(settleStress(morphology.compound(first, second))), source === "model" ? "model" : "ending"];
      }
    }
    return null;
  }

  word(word) {
    if (this.cache.has(word)) return this.cache.get(word);
    let phones = this.known(word), source = "dictionary";
    if (phones === null) {
      phones = morphology.derive(word, (w) => this.known(w), (w) => this.ordinary(w));
      source = "ending";
      if (phones !== null) phones = settleStress(phones);
    }
    if (phones === null) {
      const found = this.fromParts(word);
      if (found) [phones, source] = found;
    }
    if (phones === null && word.endsWith("'s") && word.length > 3) [phones, source] = [morphology.plural(this.guess(word.slice(0, -2))), "model"];
    if (phones === null) [phones, source] = [this.guess(word), "model"];
    this.cache.set(word, [phones, source]);
    return [phones, source];
  }

  units(words, places = null, written = null) {
    const units = [];
    for (let index = 0; index < words.length; index++) {
      const token = words[index];
      if (token.phones !== null) {
        units.push(new Unit(token.text, [...token.phones], "p", null, token.attach, "inline"));
        continue;
      }
      if (token.spell) {
        units.push(new Unit(token.text, this.spell(token.text), "p", null, token.attach, "letters"));
        continue;
      }
      let size = this.nameStarts.has(token.text) ? this.nameSize(words, index) : 0;
      if (size) {
        const key = words.slice(index, index + size).map((w) => w.text);
        this.names.get(key.join(" ")).forEach((entry, position) => {
          units.push(new Unit(key[position], this.entry(key[position], entry), "p", null, token.attach && position === 0, "name"));
        });
        index += size - 1;
        continue;
      }
      size = this.phraseSize(words, index);
      if (size) {
        const key = words.slice(index, index + size).map((w) => w.text), [kind, forms, final] = this.phrases.get(key.join(" "));
        if (forms.length === 1) units.push(new Unit(key.join(" "), forms[0], kind, final, token.attach, "phrase"));
        else forms.forEach((form, position) => units.push(new Unit(key[position], form, kind, null, token.attach && position === 0, "phrase")));
        index += size - 1;
        continue;
      }
      if (this.overrides.has(token.text)) {
        units.push(new Unit(token.text, this.known(token.text), "c", null, token.attach, "override"));
      } else if (this.homographs && written && written.length && this.homographs.covers(token.text) && !this.exceptions.has(token.text)) {
        const [text, ending] = this.homographs.pronounce(token.text, written, places[index], token.attach);
        units.push(new Unit(token.text, ending ? morphology.plural(fromText(text)) : fromText(text), "c", null, token.attach, "homograph"));
      } else if (this.functions.has(token.text)) {
        const [kind, form, final] = this.functions.get(token.text);
        units.push(new Unit(token.text, form, kind, final, token.attach, "function"));
      } else {
        const [phones, source] = this.word(token.text);
        units.push(new Unit(token.text, phones, "c", null, token.attach, source));
      }
    }
    return units;
  }

  nameSize(words, index) {
    for (let size = Math.min(this.nameLength, words.length - index); size > 1; size--) {
      const span = words.slice(index, index + size), key = span.map((w) => w.text).join(" ");
      if (this.names.has(key) && span.every((w) => w.phones === null && !w.spell) && !span.slice(1).some((w) => w.attach)
          && (this.userNames.has(key) || !span.some((w) => this.overrides.has(w.text)))) return size;
    }
    return 0;
  }

  phraseSize(words, index) {
    for (let size = Math.min(this.phraseLength, words.length - index); size > 1; size--) {
      const span = words.slice(index, index + size);
      if (span.slice(1).every((w) => w.phones === null && !w.spell && !w.attach) && span[0].phones === null && !span[0].spell
          && this.phrases.has(span.map((w) => w.text).join(" ")) && !span.some((w) => this.overrides.has(w.text))) return size;
    }
    return 0;
  }

  analyse(text) {
    const stream = this.normalizer.tokens(text), isMark = (token) => "mark" in token;
    const written = stream.map((token) => (isMark(token) ? token.mark : token.raw || token.text || "x"));
    const out = [];
    let words = [], places = [];
    const flush = () => {
      if (!words.length) return;
      const units = this.units(words, places, written);
      sentence.stressClause(units);
      sentence.joinClause(units);
      out.push(["clause", units]);
      words = [];
      places = [];
    };
    stream.forEach((token, place) => {
      if (isMark(token)) { flush(); out.push(["punct", token.mark]); }
      else { words.push(token); places.push(place); }
    });
    flush();
    return out;
  }

  pieces(text) {
    return this.analyse(text).map(([kind, value]) => (kind === "punct" ? [true, value] : [false, sentence.groups(value)]));
  }

  phonemize(text) {
    if (typeof text !== "string" || !text.trim()) throw new ValueError("text must not be empty");
    return tokenize(this.pieces(text));
  }
}

async function fromGGUF(file) {
  const decoder = new TextDecoder(), text = (name) => decoder.decode(file.files["phonemizer/" + name]);
  for (const name in file.files) if (name.endsWith(".txt")) tables.DATA[name.replace("phonemizer/", "")] = decoder.decode(file.files[name]);
  if (!tables.DATA["units.txt"]) throw new Error("this file has no phonemizer tables: make one with pack.mjs");
  const packed = file.files["phonemizer/" + PACKED];
  const lexicon = packed ? unpackLexicon(await gunzip(packed)) : new Map(text("lexicon.tsv").split("\n").filter(Boolean).map((line) => {
    const cut = line.indexOf("\t");
    return [line.slice(0, cut), line.slice(cut + 1)];
  }));
  const model = new Model(JSON.parse(text("g2p.json")), (name) => file.tensors["g2p/" + name]);
  return new Phonemizer({ lexicon, align: JSON.parse(text("align.json")), model, homographs: JSON.parse(text("homographs.json")) });
}
return {Phonemizer, fromGGUF};
})();
// js/text.js
modules["text"] = (() => {
const ABBREVIATIONS = /(?:\b(?:mr|mrs|ms|dr|prof|sr|jr|st|vs|etc|no|inc|ltd|co|e\.g|i\.e|a\.m|p\.m)|\b[A-Z])\.$/i;

function sentences(text) {
  const parts = [];
  let current = "";
  for (const piece of text.replace(/\s+/g, " ").trim().split(/(?<=[.!?…]["')\]]?)\s+(?=["'(\[]?[A-Z0-9])/)) {
    current = current ? current + " " + piece : piece;
    if (!ABBREVIATIONS.test(current)) { parts.push(current); current = ""; }
  }
  if (current) parts.push(current);
  return parts.filter((part) => /[\p{L}\p{N}]/u.test(part));
}

function finished(text) {
  const body = text.replace(/\s+$/, "");
  if (!body) return text;
  const last = body.split(/\s+/).pop();
  const marked = /[\p{L}\p{N}]/u.test(last) ? /[.!?…,;:]["'”’)\]»]*$/.test(last) : /[.!?…]/.test(last) || /^[,;:]$/.test(last);
  return marked ? text : body + ".";
}

function utterancesOf(text, phonemizer, limit) {
  const fit = (sentence) => {
    let result;
    try {
      result = phonemizer.phonemize(sentence);
    } catch (error) {
      if (error.message !== "the text has nothing to pronounce") throw error;
      return [];
    }
    if (result.ids.length <= limit) {
      const phonemes = result.symbols.map((symbol, i) => ["", "ˈ", "ˌ"][result.stress[i]] + symbol).slice(1, -1).join(" ");
      return [{ ids: result.ids, stress: result.stress, phonemes }];
    }
    const pieces = sentence.split(/(?<=[,;:—])\s+/);
    if (pieces.length > 1) return pieces.flatMap(fit);
    const words = sentence.split(" ");
    if (words.length < 2) return [];
    const half = Math.ceil(words.length / 2);
    return [...fit(words.slice(0, half).join(" ")), ...fit(words.slice(half).join(" "))];
  };
  return sentences(finished(text)).flatMap(fit);
}

const limited = (audio) => {
  const loudest = audio.reduce((top, sample) => Math.max(top, Math.abs(sample)), 0);
  return loudest > 0.99 ? audio.map((sample) => sample * 0.99 / loudest) : audio;
};

function wav(audio, rate) {
  const view = new DataView(new ArrayBuffer(44 + 2 * audio.length));
  const text = (at, letters) => [...letters].forEach((letter, i) => view.setUint8(at + i, letter.charCodeAt(0)));
  text(0, "RIFF"); view.setUint32(4, 36 + 2 * audio.length, true); text(8, "WAVEfmt ");
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true); view.setUint32(24, rate, true);
  view.setUint32(28, 2 * rate, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true);
  text(36, "data"); view.setUint32(40, 2 * audio.length, true);
  audio.forEach((sample, i) => view.setInt16(44 + 2 * i, Math.round(sample * 32767), true));
  return view.buffer;
}
return {utterancesOf, limited, wav};
})();
// js/tiny-voca.js
modules["tiny-voca"] = (() => {
function readGGUF(buffer) {
  const view = new DataView(buffer), bytes = new Uint8Array(buffer), decoder = new TextDecoder();
  let at = 0;
  const u32 = () => (at += 4, view.getUint32(at - 4, true));
  const u64 = () => (at += 8, Number(view.getBigUint64(at - 8, true)));
  const string = () => { const size = u64(); at += size; return decoder.decode(bytes.subarray(at - size, at)); };
  const numbers = { 0: [1, "getUint8"], 1: [1, "getInt8"], 2: [2, "getUint16"], 3: [2, "getInt16"], 4: [4, "getUint32"],
                    5: [4, "getInt32"], 6: [4, "getFloat32"], 7: [1, "getUint8"], 10: [8, "getBigUint64"],
                    11: [8, "getBigInt64"], 12: [8, "getFloat64"] };
  const value = (type) => {
    if (type === 8) return string();
    if (type === 9) {
      const inner = u32(), count = u64();
      if (inner < 2) { at += count; return bytes.subarray(at - count, at); }
      return Array.from({ length: count }, () => value(inner));
    }
    const [size, read] = numbers[type];
    at += size;
    return Number(view[read](at - size, true));
  };

  if (u32() !== 0x46554747) throw new Error("not a GGUF file");
  u32();
  const tensorCount = u64(), keyCount = u64(), meta = {}, list = [], keysStart = at;
  const keys = {};
  for (let i = 0; i < keyCount; i++) {
    const from = at, key = string();
    meta[key] = value(u32());
    keys[key] = bytes.subarray(from, at);
  }
  for (let i = 0; i < tensorCount; i++) {
    const name = string(), shape = Array.from({ length: u32() }, u64).reverse();
    list.push({ name, shape, type: u32(), offset: u64() });
  }
  const align = meta["general.alignment"] || 32, start = Math.ceil(at / align) * align;
  const tensors = {};
  for (const { name, shape, type, offset } of list) {
    tensors[name] = { shape, type, data: unpack(buffer, start + offset, type, shape.reduce((a, b) => a * b, 1)) };
  }
  const files = {}, names = meta["audiocpp.embedded_files.names"] || [], offsets = meta["audiocpp.embedded_files.offsets"];
  names.forEach((name, i) => { files[name] = meta["audiocpp.embedded_files.data"].subarray(offsets[i], offsets[i + 1]); });
  return { meta, tensors, files, keys };
}

function unpack(buffer, start, type, count) {
  if (type === 0) return new Float32Array(buffer, start, count);
  const view = new DataView(buffer, start), out = new Float32Array(count);
  if (type === 1) {
    for (let i = 0; i < count; i++) out[i] = half(view.getUint16(2 * i, true));
  } else if (type === 8) {
    for (let i = 0; i < count; i++) {
      const block = (i >> 5) * 34;
      out[i] = half(view.getUint16(block, true)) * view.getInt8(block + 2 + (i & 31));
    }
  } else if (type === 2) {
    for (let i = 0; i < count; i++) {
      const block = (i >> 5) * 18, byte = view.getUint8(block + 2 + (i & 15));
      out[i] = half(view.getUint16(block, true)) * (((i & 16) ? byte >> 4 : byte & 15) - 8);
    }
  } else {
    throw new Error(`tensor type ${type} is not supported`);
  }
  return out;
}

function half(bits) {
  const exponent = (bits >> 10) & 31, fraction = bits & 1023, sign = bits >> 15 ? -1 : 1;
  if (exponent === 0) return sign * fraction * 2 ** -24;
  if (exponent === 31) return fraction ? NaN : sign * Infinity;
  return sign * (1 + fraction / 1024) * 2 ** (exponent - 15);
}

const spent = {};
const now = () => performance.now();
const tick = (name, since) => { spent[name] = (spent[name] || 0) + now() - since; };

let lent = [], spare = new Map();
function floats(count) {
  const array = spare.get(count)?.pop() || new Float32Array(count);
  lent.push(array);
  return array;
}

function giveBack(mark) {
  for (const array of lent.splice(mark)) {
    if (!spare.has(array.length)) spare.set(array.length, []);
    spare.get(array.length).push(array);
  }
}

function multiply(x, count, weight, bias, outputs, inputs) {
  const y = floats(count * outputs), four = new Float64Array(4 * inputs);
  for (let t = 0; t < count; t += 4) {
    const t1 = Math.min(t + 1, count - 1), t2 = Math.min(t + 2, count - 1), t3 = Math.min(t + 3, count - 1);
    for (let i = 0; i < inputs; i++) {
      four[4 * i] = x[t * inputs + i]; four[4 * i + 1] = x[t1 * inputs + i];
      four[4 * i + 2] = x[t2 * inputs + i]; four[4 * i + 3] = x[t3 * inputs + i];
    }
    for (let o = 0; o < outputs; o += 2) {
      const p = Math.min(o + 1, outputs - 1);
      let a0 = bias[o], a1 = a0, a2 = a0, a3 = a0, b0 = bias[p], b1 = b0, b2 = b0, b3 = b0;
      for (let i = 0, w = o * inputs, u = p * inputs; i < 4 * inputs; i += 4, w++, u++) {
        const v = weight[w], z = weight[u], x0 = four[i], x1 = four[i + 1], x2 = four[i + 2], x3 = four[i + 3];
        a0 += v * x0; a1 += v * x1; a2 += v * x2; a3 += v * x3;
        b0 += z * x0; b1 += z * x1; b2 += z * x2; b3 += z * x3;
      }
      y[t * outputs + o] = a0; y[t1 * outputs + o] = a1; y[t2 * outputs + o] = a2; y[t3 * outputs + o] = a3;
      y[t * outputs + p] = b0; y[t1 * outputs + p] = b1; y[t2 * outputs + p] = b2; y[t3 * outputs + p] = b3;
    }
  }
  return y;
}

function linear(x, count, { weight, bias, shape: [outputs, inputs] }) {
  const since = now(), y = multiply(x, count, weight, bias, outputs, inputs);
  tick("linear", since);
  return y;
}

function normalize(x, count, { weight, bias }) {
  const since = now(), width = weight.length, y = floats(x.length);
  for (let t = 0; t < count; t++) {
    const row = t * width;
    let mean = 0, spread = 0;
    for (let i = 0; i < width; i++) mean += x[row + i];
    mean /= width;
    for (let i = 0; i < width; i++) spread += (x[row + i] - mean) ** 2;
    const scale = 1 / Math.sqrt(spread / width + 1e-5);
    for (let i = 0; i < width; i++) y[row + i] = (x[row + i] - mean) * scale * weight[i] + bias[i];
  }
  tick("norm", since);
  return y;
}

function erf(x) {
  if (Math.abs(x) > 6) return Math.sign(x);
  let term = x, sum = x;
  for (let n = 1; Math.abs(term) > 1e-17 * Math.abs(sum); n++) sum += term *= 2 * x * x / (2 * n + 1);
  return 2 / Math.sqrt(Math.PI) * Math.exp(-x * x) * sum;
}

const GELU = Float64Array.from({ length: 16 * 4096 + 1 }, (_, n) => 0.5 * (n / 4096 - 8) * (1 + erf((n / 4096 - 8) / Math.SQRT2)));
function gelu(x) {
  const since = now();
  for (let i = 0; i < x.length; i++) {
    if (x[i] >= 8) continue;
    const at = (Math.max(x[i], -8) + 8) * 4096, low = Math.floor(at);
    x[i] = GELU[low] + (at - low) * (GELU[low + 1] - GELU[low]);
  }
  tick("gelu", since);
  return x;
}

function convolve(x, count, { weight, bias, shape: [outputs, inputs, taps] }) {
  const since = now(), y = floats(count * outputs), reach = taps >> 1;
  for (let t = 0; t < count; t++) {
    const first = Math.max(0, reach - t), end = Math.min(taps, count + reach - t);
    for (let o = 0; o < outputs; o++) {
      let sum = bias[o];
      for (let k = first; k < end; k++) {
        const row = (t + k - reach) * inputs;
        for (let i = 0; i < inputs; i++) sum += weight[(o * inputs + i) * taps + k] * x[row + i];
      }
      y[t * outputs + o] = sum;
    }
  }
  tick("convolution", since);
  return y;
}

function depthwise(x, count, { weight, bias, shape: [channels, , taps] }) {
  const since = now(), y = floats(count * channels), reach = taps >> 1;
  for (let t = 0; t < count; t++) {
    const first = Math.max(0, reach - t), end = Math.min(taps, count + reach - t);
    for (let c = 0; c < channels; c++) {
      let sum = bias[c];
      for (let k = first; k < end; k++) sum += weight[c * taps + k] * x[(t + k - reach) * channels + c];
      y[t * channels + c] = sum;
    }
  }
  tick("convolution", since);
  return y;
}

function attention(x, count, block, heads, turn) {
  const channels = block.out.shape[0], width = channels / heads, none = new Float32Array(Math.max(count, width));
  const qkv = linear(x, count, block.qkv);
  const since = now(), mixed = floats(count * channels), scale = 1 / Math.sqrt(width);
  const queries = floats(count * width), keys = floats(count * width), values = floats(width * count);
  for (let h = 0; h < heads; h++) {
    const mark = lent.length;
    for (let t = 0; t < count; t++) {
      const q = t * 3 * channels + h * width, k = q + channels, v = k + channels, row = t * width;
      for (let i = 0; i < width; i += 2) {
        const cos = turn[row + i], sin = turn[row + i + 1];
        queries[row + i] = qkv[q + i] * cos - qkv[q + i + 1] * sin;
        queries[row + i + 1] = qkv[q + i] * sin + qkv[q + i + 1] * cos;
        keys[row + i] = qkv[k + i] * cos - qkv[k + i + 1] * sin;
        keys[row + i + 1] = qkv[k + i] * sin + qkv[k + i + 1] * cos;
      }
      for (let i = 0; i < width; i++) values[i * count + t] = qkv[v + i];
    }
    const share = multiply(queries, count, keys, none, count, width);
    for (let t = 0; t < count; t++) {
      const row = t * count;
      let top = -Infinity, total = 0;
      for (let j = 0; j < count; j++) top = Math.max(top, share[row + j]);
      for (let j = 0; j < count; j++) total += share[row + j] = Math.exp((share[row + j] - top) * scale);
      for (let j = 0; j < count; j++) share[row + j] /= total;
    }
    const mix = multiply(share, count, values, none, width, count);
    for (let t = 0; t < count; t++) mixed.set(mix.subarray(t * width, (t + 1) * width), t * channels + h * width);
    giveBack(mark);
  }
  tick("attention", since);
  return linear(mixed, count, block.out);
}

function add(x, y) {
  for (let i = 0; i < x.length; i++) x[i] += y[i];
  return x;
}

function transformer(x, count, stack, heads) {
  const width = stack.norm.weight.length / heads, turn = new Float64Array(count * width);
  for (let t = 0; t < count; t++) {
    for (let i = 0; i < width; i += 2) {
      turn[t * width + i] = Math.cos(t / 10000 ** (i / width));
      turn[t * width + i + 1] = Math.sin(t / 10000 ** (i / width));
    }
  }
  for (const block of stack.blocks) {
    const mark = lent.length;
    add(x, attention(normalize(x, count, block.norm1), count, block, heads, turn));
    const near = depthwise(normalize(x, count, block.norm2), count, block.depthwise);
    add(x, linear(gelu(linear(near, count, block.expand)), count, block.project));
    giveBack(mark);
  }
  return normalize(x, count, stack.norm);
}

const TURNS = {};
function turns(size) {
  return TURNS[size] ||= { cos: Float64Array.from({ length: size / 2 }, (_, k) => Math.cos(-2 * Math.PI * k / size)),
                           sin: Float64Array.from({ length: size / 2 }, (_, k) => Math.sin(-2 * Math.PI * k / size)) };
}

function fft(re, im) {
  const size = re.length, table = turns(size);
  for (let i = 1, j = 0; i < size; i++) {
    let bit = size >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let span = 2; span <= size; span *= 2) {
    for (let k = 0; k < span / 2; k++) {
      const cos = table.cos[k * size / span], sin = table.sin[k * size / span];
      for (let a = k; a < size; a += span) {
        const b = a + span / 2, x = re[b] * cos - im[b] * sin, y = re[b] * sin + im[b] * cos;
        re[b] = re[a] - x; im[b] = im[a] - y;
        re[a] += x; im[a] += y;
      }
    }
  }
}

function filtered(source, size, hop, frames, cepstrum) {
  const since = now(), half = size / 2;
  const window = Float64Array.from({ length: size }, (_, n) => 0.5 - 0.5 * Math.cos(2 * Math.PI * n / size));
  const re = new Float64Array(size), im = new Float64Array(size), cr = new Float64Array(size), ci = new Float64Array(size);
  const sum = new Float64Array(frames * hop + size), weight = new Float64Array(sum.length);
  for (let f = 0; f < frames; f++) {
    const first = f * hop - half;
    for (let n = 0; n < size; n++) {
      const at = first + n;
      re[n] = at >= 0 && at < source.length ? source[at] * window[n] : 0;
      im[n] = 0;
    }
    fft(re, im);
    cr.fill(0); ci.fill(0);
    cepstrum(f, cr);
    fft(cr, ci);
    for (let k = 0; k <= half; k++) {
      const gain = Math.exp(Math.min(Math.max(cr[k], -14), 6));
      const cos = gain * Math.cos(ci[k]), sin = gain * Math.sin(ci[k]), a = re[k], b = im[k];
      re[k] = a * cos - b * sin;
      im[k] = -(a * sin + b * cos);
      if (k > 0 && k < half) { re[size - k] = re[k]; im[size - k] = -im[k]; }
    }
    fft(re, im);
    for (let n = 0; n < size; n++) {
      sum[f * hop + n] += re[n] / size * window[n];
      weight[f * hop + n] += window[n] * window[n];
    }
  }
  const out = new Float32Array(source.length);
  for (let n = 0; n < out.length; n++) out[n] = sum[n + half] / weight[n + half];
  tick("filters", since);
  return out;
}

function pulseTrain(f0, hop, sampleRate, limit) {
  const since = now(), frames = f0.length, out = new Float32Array(frames * hop);
  const knots = Float64Array.from({ length: frames + 1 }, (_, i) => Math.log(Math.max(f0[Math.min(i, frames - 1)], 1)));
  let turns = 0;
  for (let n = 0; n < out.length; n++) {
    const low = Math.floor(n / hop), weight = n / hop - low;
    const frequency = Math.exp(knots[low] * (1 - weight) + knots[low + 1] * weight);
    turns += frequency / sampleRate;
    const theta = (2 * Math.PI * turns) % (2 * Math.PI);
    const harmonics = Math.max(limit * sampleRate / frequency, 1), whole = Math.floor(harmonics);
    const below = 2 * Math.sin(theta / 2);
    const core = Math.abs(below) < 1e-7 ? whole : Math.sin((whole + 0.5) * theta) / below - 0.5;
    out[n] = (core + (harmonics - whole) * Math.cos((whole + 1) * theta)) * Math.sqrt(2 / harmonics);
  }
  tick("pulses", since);
  return out;
}

function gaussianNoise(count, seed = 0) {
  let state = (seed + 0x9E3779B9) >>> 0;
  const uniform = () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let z = Math.imul(state ^ (state >>> 15), state | 1);
    z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
  const out = new Float32Array(count);
  for (let i = 0; i < count; i += 2) {
    const radius = Math.sqrt(-2 * Math.log(1 - uniform())), angle = 2 * Math.PI * uniform();
    out[i] = radius * Math.cos(angle);
    if (i + 1 < count) out[i + 1] = radius * Math.sin(angle);
  }
  return out;
}

function roundEven(x) {
  const down = Math.floor(x), rest = x - down;
  return rest > 0.5 || (rest === 0.5 && down % 2) ? down + 1 : down;
}

const clamp = (x, low, high) => Math.min(Math.max(x, low), high);
const lifter = (n) => (n === 0 ? 2 : 1 / (1 + n / 4));

const VOWELS = ["ə", "ɐ", "ɚ", "ᵻ", "ɪ", "i", "iː", "ɛ", "æ", "ʌ", "ɑː", "ɔ", "ɔː", "ʊ", "uː", "ɜː", "eɪ", "aɪ", "ɔɪ", "oʊ",
                "aʊ", "iə", "oː", "ɑːɹ", "ɔːɹ", "oːɹ", "ɪɹ", "ɛɹ", "ʊɹ", "aɪɚ", "aɪə", "əl", "n̩"];
const PAUSES = ["<pad>", "<bos>", "<eos>", "<sp>", ",", ".", "?", "!", ";", ":", '"', "'", "(", ")", "—", "…"];

class TinyVoca {
  constructor(file) {
    const settings = JSON.parse(new TextDecoder().decode(file.files["config.json"]));
    const c = this.config = settings.model;
    this.voices = c.speakers;
    this.symbols = Object.entries(settings.vocab).sort((a, b) => a[1] - b[1]).map(([symbol]) => symbol);
    this.isVowel = this.symbols.map((symbol) => VOWELS.includes(symbol));
    this.isPause = this.symbols.map((symbol) => PAUSES.includes(symbol));

    const tensor = (name) => file.tensors["model/" + name];
    const layer = (name) => ({ weight: tensor(name + ".weight").data, bias: tensor(name + ".bias").data, shape: tensor(name + ".weight").shape });
    const stack = (name, layers) => ({
      norm: layer(name + ".norm"),
      blocks: Array.from({ length: layers }, (_, i) => {
        const at = `${name}.blocks.${i}.`;
        return { norm1: layer(at + "norm1"), qkv: layer(at + "attention.qkv"), out: layer(at + "attention.out"), norm2: layer(at + "norm2"),
                 depthwise: layer(at + "depthwise"), expand: layer(at + "expand"), project: layer(at + "project") };
      }),
    });
    this.tokens = tensor("tokens.weight").data;
    this.stress = tensor("stress.weight").data;
    this.voiceRows = tensor("voices.weight").data;
    this.frameVoices = tensor("frame_voices.weight").data;
    this.encoder = stack("encoder", c.encoder_layers);
    this.duration = { conv1: layer("duration.conv1"), norm1: layer("duration.norm1"), conv2: layer("duration.conv2"),
                      norm2: layer("duration.norm2"), out: layer("duration.out") };
    this.framePosition = layer("frame_position");
    this.prosodyStack = stack("prosody_stack", c.prosody_layers);
    this.prosodyHead = layer("prosody_head");
    this.prosodyProjection = layer("prosody_projection");
    this.acousticStack = stack("acoustic_stack", c.acoustic_layers);
    this.harmonic = layer("vocoder.harmonic");
    this.noise = layer("vocoder.noise");
  }

  synthesize(ids, stress, { voice = 0, speed = 1, pitchShift = 0, pitchRange = 1, seed = 0, noise = null } = {}) {
    const c = this.config, width = c.channels, count = ids.length;
    if (typeof voice === "string") voice = this.voices.indexOf(voice);
    if (count < 1 || count > c.max_tokens || stress.length !== count || !(voice >= 0 && voice < this.voices.length)) {
      throw new Error("expected 1 to max_tokens phoneme ids, as many stress values, and a known voice");
    }

    lent = [];
    spare = new Map();
    let x = new Float32Array(count * width);
    for (let n = 0; n < count; n++) {
      for (let i = 0; i < width; i++) {
        x[n * width + i] = this.tokens[ids[n] * width + i] + this.stress[stress[n] * width + i] + this.voiceRows[voice * width + i];
      }
    }
    const hidden = transformer(x, count, this.encoder, c.heads);

    const d = this.duration;
    x = normalize(gelu(convolve(hidden, count, d.conv1)), count, d.norm1);
    x = linear(normalize(gelu(convolve(x, count, d.conv2)), count, d.norm2), count, d.out);
    const durations = new Int32Array(count);
    let frames = 0;
    for (let n = 0; n < count; n++) {
      const length = Math.fround(Math.expm1(clamp(x[2 * n], 0, Math.log1p(400))));
      const present = !this.isPause[ids[n]] || x[2 * n + 1] > 0;
      frames += durations[n] = present ? Math.max(roundEven(length / speed), 1) : 0;
    }
    if (frames < 1 || frames > c.max_frames) throw new Error("the utterance is too long or empty: split the text");

    const owner = new Int32Array(frames), place = new Float32Array(frames * 3);
    for (let n = 0, t = 0; n < count; n++) {
      for (let k = 0; k < durations[n]; k++, t++) {
        owner[t] = n;
        place.set([(k + 0.5) / durations[n], 1 - (k + 0.5) / durations[n], Math.log1p(durations[n]) / 4], 3 * t);
      }
    }
    x = linear(place, frames, this.framePosition);
    for (let t = 0; t < frames; t++) {
      for (let i = 0; i < width; i++) x[t * width + i] += hidden[owner[t] * width + i] + this.frameVoices[voice * width + i];
    }

    const melody = transformer(x, frames, this.prosodyStack, c.heads);
    const prosody = linear(melody, frames, this.prosodyHead);
    let voicedSum = 0, voicedCount = 0;
    for (let t = 0; t < frames; t++) {
      if (this.isVowel[ids[owner[t]]]) prosody[3 * t + 1] = Math.max(prosody[3 * t + 1], 2);
      if (prosody[3 * t + 1] > 0) { voicedSum += prosody[3 * t]; voicedCount++; }
    }
    const mean = voicedSum / Math.max(voicedCount, 1), f0 = new Float32Array(frames), told = new Float32Array(frames * 3);
    for (let t = 0; t < frames; t++) {
      const pitch = pitchRange === 1 ? prosody[3 * t] : mean + (prosody[3 * t] - mean) * pitchRange;
      told.set([clamp(pitch, -2, 1.5), prosody[3 * t + 1] > 0 ? 1 : 0, clamp(prosody[3 * t + 2], -4.5, 3)], 3 * t);
      f0[t] = clamp(c.pitch_reference_hz * Math.exp(pitch + pitchShift), c.f0_min, c.f0_max);
    }

    const acoustic = transformer(add(linear(told, frames, this.prosodyProjection), melody), frames, this.acousticStack, c.heads);

    const samples = frames * c.hop;
    const h = linear(acoustic, frames, this.harmonic), hw = this.harmonic.shape[0], hSteps = c.hop / c.synth_hop;
    const voicedPart = filtered(pulseTrain(f0, c.hop, c.sample_rate, c.harmonic_limit), c.synth_fft, c.synth_hop, hSteps * frames + 3, (f, cepstrum) => {
      const sub = Math.min(f, hSteps * frames - 1), here = Math.floor(sub / hSteps), next = Math.min(Math.floor((sub + 1) / hSteps), frames - 1);
      for (let i = 0; i < c.cep_causal; i++) cepstrum[i] = 0.5 * (h[here * hw + i] + h[next * hw + i]) * lifter(i);
      for (let i = 0; i < c.cep_anti; i++) {
        const at = c.cep_causal + i;
        cepstrum[c.synth_fft - 1 - i] = 0.5 * (h[here * hw + at] + h[next * hw + at]) * lifter(i + 1);
      }
      cepstrum[0] += h[here * hw + c.cep_causal + c.cep_anti + sub % hSteps];
    });
    const g = linear(acoustic, frames, this.noise), gw = this.noise.shape[0], gSteps = c.hop / c.noise_hop;
    const noisePart = filtered(noise || gaussianNoise(samples, seed), c.noise_fft, c.noise_hop, gSteps * frames + 3, (f, cepstrum) => {
      const sub = Math.min(f, gSteps * frames - 1), here = Math.floor(sub / gSteps);
      for (let i = 0; i < c.noise_cep; i++) cepstrum[i] = g[here * gw + i] * lifter(i);
      cepstrum[0] += g[here * gw + c.noise_cep + sub % gSteps];
    });
    lent = [];
    spare = new Map();
    return { audio: add(voicedPart, noisePart), durations, f0 };
  }
}
return {readGGUF, spent, gaussianNoise, TinyVoca};
})();
return { ...modules["tiny-voca"], fromGGUF: modules.engine.fromGGUF, utterancesOf: modules.text.utterancesOf, limited: modules.text.limited };
})();

// The build prepends the pinned tiny-voca runtime and its upstream notices.
// Only the fixed, verified model file is downloaded. Reply text stays in the worker.
const VOICE_MODEL = {
  url: 'https://huggingface.co/n4ze3m/tiny-voca/resolve/5fe06641d0afecb3c04bc9faca2cf64d9b2b1600/gguf/tiny-voca-js.gguf',
  bytes: 7988384,
  sha256: '8436ad1c9b57c3533c925588a1b3563f906079a89c081ac0bec9f31ad6e28653',
};
const RATE = 24000;
let engine, installing;

async function checkedBytes(response) {
  if (!response?.ok) throw Error('The voice download is unavailable.');
  const size = Number(response.headers.get('content-length'));
  if (size > VOICE_MODEL.bytes) throw Error('Unexpected voice download size.');
  const bytes = await response.arrayBuffer();
  if (bytes.byteLength !== VOICE_MODEL.bytes) throw Error('Incomplete voice download.');
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const hex = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
  if (hex !== VOICE_MODEL.sha256) throw Error('The voice download did not pass its integrity check.');
  return bytes;
}

async function openVoice(download) {
  let cache, bytes;
  try { cache = await caches.open('bc-natural-voice-v1'); } catch {}
  if (cache) {
    try {
      const previous = await cache.match(VOICE_MODEL.url);
      if (previous) bytes = await checkedBytes(previous);
    } catch {
      try { await cache.delete(VOICE_MODEL.url); } catch {}
    }
  }
  if (!bytes) {
    if (!download) throw Error('Download the 8 MB voice to use it on this device.');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 60000);
    try {
      const response = await fetch(VOICE_MODEL.url, {
        mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal
      });
      bytes = await checkedBytes(response);
    } finally {
      clearTimeout(timer);
    }
    if (cache) {
      try { await cache.put(VOICE_MODEL.url, new Response(bytes)); } catch {}
    }
  }
  const gguf = neuralRuntime.readGGUF(bytes);
  return { voice: new neuralRuntime.TinyVoca(gguf), phonemizer: await neuralRuntime.fromGGUF(gguf) };
}

async function ready(download) {
  if (engine) return engine;
  if (!installing) installing = openVoice(download).then(result => engine = result).finally(() => { installing = null; });
  return installing;
}

function speak(text, {voice, phonemizer}) {
  if (typeof text !== 'string' || !text.trim() || text.length > 600) throw Error('Read a short passage at a time.');
  const phrases = neuralRuntime.utterancesOf(text, phonemizer, 145);
  if (!phrases.length) throw Error('This passage contains no spoken words.');
  const pause = Math.round(0.14 * RATE);
  const clips = phrases.map(({ids, stress}) => neuralRuntime.limited(voice.synthesize(ids, stress, {voice:'M2'}).audio));
  if (clips.length === 1) return clips[0];
  const length = clips.reduce((total, clip) => total + clip.length, pause * (clips.length - 1));
  const result = new Float32Array(length);
  let i = 0;
  for (const clip of clips) { result.set(clip, i); i += clip.length + pause; }
  return result;
}

self.onmessage = async ({data}) => {
  const {id, type, text} = data || {};
  try {
    if (type === 'install') {
      await ready(true);
      self.postMessage({id, type:'ready'});
    } else if (type === 'speak') {
      const samples = speak(text, await ready(false));
      self.postMessage({id, type:'audio', samples, sampleRate:RATE}, [samples.buffer]);
    }
  } catch (error) {
    const message = error.name === 'AbortError' ? 'The voice download timed out. Try again on Wi-Fi.' : error.message || 'The voice is unavailable.';
    self.postMessage({id, type:'error', message});
  }
};
