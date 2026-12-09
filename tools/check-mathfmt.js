// OpenStax-style equations check: node tools/check-mathfmt.js
// Runs the page's own script in Node (a do-nothing DOM stub), with the shared games/brand/mathfmt.v1.js loaded the way the page loads it,
// generates questions in every topic, and runs the same display transforms the page runs (MD for solutions/reasons, MT for prompts/choices/hints).
// MD falls back to fractions-only when disp() would change the wording (listed as a note).
// Fails if the wording changes (ddMath.verify), an equation line is empty, a choice/hint gets a block equation, something is set in italic
// (this game has no italic variables), or a line that must stay prose is centered.
const fs = require('fs'), vm = require('vm'), path = require('path');
const ddMath = require('../../games/brand/mathfmt.v1.js');
const file = path.join(__dirname, '..', 'index.html'), src = fs.readFileSync(file, 'utf8');
function stub() { const P = new Proxy(function () {}, { get(t, k) { if (k === Symbol.toPrimitive) return () => ''; if (k === 'length') return 0; if (k === Symbol.iterator) return function* () {}; if (k === 'then') return undefined; return P; }, set() { return true; }, apply() { return P; }, construct() { return P; }, has() { return true; } }); return P; }
const S = stub(), store = {};
const ctx = { console: { log() {}, warn() {}, error() {} }, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, requestAnimationFrame: () => 0,
  localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } }, sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  document: S, location: { search: '', href: 'https://x/', hash: '', pathname: '/' }, navigator: { userAgent: 'node' }, matchMedia: () => ({ matches: false, addEventListener() {} }),
  addEventListener() {}, removeEventListener() {}, URLSearchParams, fetch: () => new Promise(() => {}), innerWidth: 375, innerHeight: 812, history: { replaceState() {} },
  getComputedStyle: () => S, Image: function () { return S; }, performance: { now: () => 0 }, IntersectionObserver: function () { return S; }, ResizeObserver: function () { return S; }, MutationObserver: function () { return S; }, ddMath };
ctx.window = ctx; ctx.self = ctx; vm.createContext(ctx);
for (const m of src.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) { if (/src=|application\/json/.test(m[1]) || !m[2].trim()) continue; try { vm.runInContext(m[2], ctx); } catch (e) { /* page start-up code that needs a real DOM */ } }
vm.runInContext('this.__g = { generate, TOPICS, MD, MT, faRule };', ctx);
const { generate, TOPICS, MD, MT, faRule } = ctx.__g;

let n = 0, fail = 0, eqs = 0, frs = 0, kept = []; const bad = (m) => { fail++; if (fail <= 25) console.log('FAIL', m); };
const seen = new Set();
function test(kind, s, where) {
  if (typeof s !== 'string' || !s || seen.has(kind + s)) return; seen.add(kind + s); n++;
  const out = kind === 'D' ? MD(s) : MT(s);
  if (kind === 'D' && ddMath.verify(s, ddMath.disp(s)).length) kept.push(s.replace(/<[^>]+>/g, '').slice(0, 70));
  const v = ddMath.verify(s, out); if (v.length) bad(`${where}: ${v.join('; ')} | ${s.slice(0, 90)}`);
  if (/<span class="dd-eq">\s*(<span class="dd-nw">\s*<\/span>)?\s*<\/span>/.test(out)) bad(`${where}: empty equation | ${s.slice(0, 90)}`);
  if (kind === 'T' && /dd-eq/.test(out)) bad(`${where}: block equation in a prompt/choice/hint | ${s.slice(0, 90)}`);
  if (/<i class="dd-v">/.test(out)) bad(`${where}: italic letter (no variables in this game) | ${s.slice(0, 90)}`);
  if (/<span class="dd-eq"><span class="dd-nw">-\w+-? =/.test(out)) bad(`${where}: word-part glossary centered | ${s.slice(0, 90)}`);
  eqs += (out.match(/class="dd-eq"/g) || []).length; frs += (out.match(/class="dd-fr"/g) || []).length;
}
const ROUNDS = +process.argv[2] || 200;
for (const t of Object.keys(TOPICS)) for (let i = 0; i < ROUNDS; i++) {
  let q; try { q = generate(t); } catch (e) { bad(`${t}: generate threw ${e.message}`); break; } if (!q) continue;
  test('D', q.solution, t + ' solution'); test('T', q.answer, t + ' answer'); test('T', q.hint, t + ' hint'); test('T', q.prompt, t + ' prompt');
  (q.choices || []).forEach(c => { test('T', c.html, t + ' choice'); test('D', c.why, t + ' why'); });
  (q.steps || []).forEach(st => { if (typeof st !== 'object') return; test('T', st.ask, t + ' step ask'); test('D', st.why, t + ' step why'); (st.choices || []).forEach(c => { test('T', c.html, t + ' step choice'); test('D', 'Not that one. ' + (c.why || 'Try another.'), t + ' step reason'); }); });
}
// the reference card's hand-built fatty-acid rules
const fa = faRule(), faPlain = fa.replace(/<span class="dd-eq">([\s\S]*?)<\/span><\/span>/g, '<p>$1</p>');
if (ddMath.plain(fa) !== ddMath.plain('<h3>Fatty acids (n carbons, saturated)</h3><p>Acetyl CoA = n ÷ 2</p><p>Turns of β-oxidation = n ÷ 2 − 1</p><p>Each turn: 1 NADH + 1 FADH₂ (4 ATP)</p><p>ATP = 10 × acetyl CoA + 4 × turns − 2 (activation)</p>')) bad('fatty-acid rule card wording changed');
if ((fa.match(/class="dd-eq"/g) || []).length !== 3 || (fa.match(/<i class="dd-v">n<\/i>/g) || []).length !== 3) bad('fatty-acid rule card: expected 3 centered rules and 3 italic n');
// lines that must stay prose (left-aligned)
for (const s of ['-neo- = new, -gen- = birth/origin, -esis = process, -lysis = loosening. Gluconeogenesis = making new glucose.', 'Read the name: -lysis = breaking apart, -genesis = making, neo- = new, glyco- = sugar.'])
  if (/dd-eq/.test(MD(s))) bad('prose line was centered: ' + s);
if (kept.length) console.log(`note: ${kept.length} worked answer(s) kept inline because disp() would drop a character, e.g. "${kept[0]}"`);
console.log(`${n} strings from ${Object.keys(TOPICS).length} topics: ${eqs} centered equations, ${frs} stacked fractions, ${fail ? fail + ' FAILED' : 'all passed'}`);
process.exit(fail ? 1 : 0);
