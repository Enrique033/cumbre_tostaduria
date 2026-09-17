import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, extname, relative } from 'node:path';

const ROOT = process.cwd();
const EXTS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.css', '.html', '.ps1']);
const SKIP = new Set(['node_modules', 'dist', 'coverage', '.git', 'logs', 'public', '.vscode', '.idea']);
const GUARDS = ['https://', "name: '", "src: '/img/products/"];
const SIG = new Set(['=', '(', '[', '{', '!', '&', '|', '?', ':', ';', ',', '<', '>', '+', '-', '*', '/', '%', '^', '~']);
const KW = new Set(['return', 'typeof', 'instanceof', 'in', 'of', 'new', 'delete', 'void', 'throw', 'case', 'do', 'else', 'yield', 'await', 'default']);
const WORD = /[A-Za-z0-9_$]/;
const files = [];

(function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP.has(entry.name)) walk(join(dir, entry.name));
    } else if (EXTS.has(extname(entry.name))) {
      files.push(join(dir, entry.name));
    }
  }
})(ROOT);

function countOf(text, needle) {
  let count = 0;
  let idx = text.indexOf(needle);
  while (idx !== -1) {
    count += 1;
    idx = text.indexOf(needle, idx + 1);
  }
  return count;
}

function stripJs(src) {
  let out = '';
  let word = '';
  let lastSig = true;
  let noRegex = false;
  let i = 0;
  const n = src.length;
  const flushWord = () => {
    if (word) {
      lastSig = KW.has(word);
      word = '';
    }
  };
  while (i < n) {
    const c = src[i];
    if (c === '/' && src[i - 1] === '<' && WORD.test(src[i + 1] ?? '')) noRegex = true;
    if (c === '{') {
      const m = /^\{[ \t]*\/\*[\s\S]*?\*\/[ \t]*\}/.exec(src.slice(i, i + 500));
      if (m) {
        i += m[0].length;
        continue;
      }
    }
    if (WORD.test(c)) {
      noRegex = false;
      word += c;
      out += c;
      i += 1;
      continue;
    }
    flushWord();
    if (c === '"' || c === "'") {
      const q = c;
      out += c;
      i += 1;
      while (i < n) {
        const s = src[i];
        out += s;
        i += 1;
        if (s === '\\') {
          if (i < n) {
            out += src[i];
            i += 1;
          }
          continue;
        }
        if (s === q || s === '\n') break;
      }
      lastSig = false;
      continue;
    }
    if (c === '`') {
      out += c;
      i += 1;
      while (i < n) {
        const s = src[i];
        out += s;
        i += 1;
        if (s === '\\') {
          if (i < n) {
            out += src[i];
            i += 1;
          }
          continue;
        }
        if (s === '`') break;
      }
      lastSig = false;
      continue;
    }
    if (c === '/' && src[i + 1] === '/') {
      const nl = src.indexOf('\n', i);
      const stop = nl === -1 ? n : nl;
      const seg = src.slice(i, stop);
      if (/^\/\/\/\s*<reference/.test(seg)) out += seg;
      i = stop;
      continue;
    }
    if (c === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      i = end === -1 ? n : end + 2;
      out += ' ';
      continue;
    }
    if (c === '/' && lastSig && !noRegex && !(src[i - 1] === ' ' && src[i + 1] === ' ')) {
      out += c;
      i += 1;
      let inClass = false;
      while (i < n) {
        const s = src[i];
        if (s === '\\') {
          out += s;
          i += 1;
          if (i < n) {
            out += src[i];
            i += 1;
          }
          continue;
        }
        if (s === '[') inClass = true;
        else if (s === ']') inClass = false;
        else if (s === '/' && !inClass) {
          out += s;
          i += 1;
          break;
        }
        out += s;
        i += 1;
      }
      while (i < n && /[dgimsuvy]/.test(src[i])) {
        out += src[i];
        i += 1;
      }
      lastSig = false;
      continue;
    }
    out += c;
    if (c !== '\n' && c !== ' ' && c !== '\t' && c !== '\r') lastSig = SIG.has(c);
    i += 1;
  }
  return out;
}

function stripCss(src) {
  let out = '';
  let i = 0;
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      i = end === -1 ? n : end + 2;
      out += ' ';
      continue;
    }
    if (c === '"' || c === "'") {
      const q = c;
      out += c;
      i += 1;
      while (i < n) {
        const s = src[i];
        out += s;
        i += 1;
        if (s === '\\') {
          if (i < n) {
            out += src[i];
            i += 1;
          }
          continue;
        }
        if (s === q || s === '\n') break;
      }
      continue;
    }
    out += c;
    i += 1;
  }
  return out;
}

function stripPs(src) {
  let out = '';
  let i = 0;
  const n = src.length;
  while (i < n) {
    const c = src[i];
    const nl0 = c === '#' ? src.indexOf('\n', i) : -1;
    if (c === '#' && !(nl0 !== -1 && /^#\s*Requires/i.test(src.slice(i, nl0)))) {
      i = nl0 === -1 ? n : nl0;
      continue;
    }
    if (c === '#') {
      const stop = nl0 === -1 ? n : nl0;
      out += src.slice(i, stop);
      i = stop;
      continue;
    }
    if (c === '<' && src[i + 1] === '#') {
      const end = src.indexOf('#>', i + 2);
      i = end === -1 ? n : end + 2;
      out += ' ';
      continue;
    }
    if (c === '"' || c === "'") {
      const q = c;
      out += c;
      i += 1;
      while (i < n) {
        const s = src[i];
        if (s === '`') {
          out += s + (src[i + 1] ?? '');
          i += 2;
          continue;
        }
        out += s;
        i += 1;
        if (s === q) {
          if (src[i] === q) {
            out += q;
            i += 1;
            continue;
          }
          break;
        }
      }
      continue;
    }
    out += c;
    i += 1;
  }
  return out;
}

function postProcess(text) {
  const cleaned = text
    .split('\n')
    .filter((l) => !/^\s*\{\s*\}\s*$/.test(l))
    .map((l) => (/['"`]/.test(l) ? l.replace(/[ \t]+$/, '') : l.replace(/[ \t]+([;,])/g, '$1').replace(/[ \t]+$/, '')));
  const result = [];
  let blanks = 0;
  for (const l of cleaned) {
    if (l.trim() === '') {
      blanks += 1;
      if (blanks === 1) result.push(l);
    } else {
      blanks = 0;
      result.push(l);
    }
  }
  while (result.length > 0 && result[0].trim() === '') result.shift();
  while (result.length > 0 && result[result.length - 1].trim() === '') result.pop();
  return `${result.join('\n')}\n`;
}

let touched = 0;
let beforeLines = 0;
let afterLines = 0;
const skipped = [];
const changedFiles = [];
for (const file of files) {
  const ext = extname(file);
  const src = readFileSync(file, 'utf8');
  let next;
  if (ext === '.css') next = stripCss(src);
  else if (ext === '.html') next = src.replace(/<!--[\s\S]*?-->/g, '');
  else if (ext === '.ps1') next = stripPs(src);
  else next = stripJs(src);
  next = postProcess(next);
  const guardsOk = GUARDS.every((g) => countOf(next, g) === countOf(src, g));
  if (!guardsOk) {
    skipped.push(relative(ROOT, file));
    continue;
  }
  if (next === src) continue;
  writeFileSync(file, next, 'utf8');
  touched += 1;
  beforeLines += src.split('\n').length;
  afterLines += next.split('\n').length;
  changedFiles.push(`${relative(ROOT, file)} ${src.split('\n').length} -> ${next.split('\n').length}`);
}
console.log(`escaneados: ${files.length}`);
console.log(`modificados: ${touched}`);
console.log(`lineas: ${beforeLines} -> ${afterLines}`);
if (skipped.length > 0) console.log(`SALTEADOS por guardas: ${skipped.join(', ')}`);
for (const f of changedFiles) console.log(f);
