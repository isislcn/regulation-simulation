// Checks overview-tab.html: required sections, script syntax, and decision-weight regression values.
// Usage: node scripts/check-overview.mjs [path/to/overview-tab.html]
import fs from 'node:fs';
import vm from 'node:vm';

const file = process.argv[2] || 'overview-tab.html';
const html = fs.readFileSync(file, 'utf8');
let failed = 0;
const ok = (cond, msg) => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`); if (!cond) failed++; };

// 1. Required sections and controls
for (const id of ['weights','background','instruments','injects','candidates','cases','noregret','timeline','elements','decisions','method','counsel','glossary','sources','s-curb','s-bill','s-fn','s-fed','s-labs','s-dcr','s-prod','board','active','nrTable','candTable','injTable'])
  ok(html.includes(`id="${id}"`), `element #${id} present`);
ok(!html.includes('id="s-type"'), 'old curb-shape selector removed');
ok(!/\/home\/|C:\\\\Users|localhost/.test(html), 'no local paths');

// 2. Script parses
const m = html.match(/<script>([\s\S]*?)<\/script>/);
ok(!!m, 'inline script found');
try { new vm.Script(m[1]); ok(true, 'script syntax'); } catch (e) { ok(false, 'script syntax: ' + e.message); }

// 3. Decision weights
const start = m[1].indexOf('const DEC=[');
const end = m[1].indexOf('];', start) + 2;
const ctx = { V: {} };
vm.createContext(ctx);
vm.runInContext(m[1].slice(start, end).replace('const DEC', 'globalThis.DEC'), ctx);
const weights = (v) => {
  Object.assign(ctx.V, v);
  const out = {};
  for (const d of ctx.DEC) {
    let q = 1;
    for (const [, pf, r, fed] of d.dr) { const p = pf(); q *= 1 - p * (fed && !ctx.V.fed ? r * 0.1 : r); }
    out[d.id] = Math.round(100 * (1 - q) * (0.6 * d.I + 0.4 * d.L) / 5);
  }
  return out;
};
const base = { curb: 0.4, bill: 0.35, fn: 0.6, fed: true, labs: 0.9, dcr: 1, prod: false };
const expect = (label, v, exp) => {
  const w = weights({ ...base, ...v });
  for (const [k, val] of Object.entries(exp)) ok(w[k] === val, `${label}: ${k} = ${val} (got ${w[k]})`);
};
expect('today', {}, { fed: 82, gen: 73, sup: 66, kyc: 64, pow: 54, ltb: 50, arch: 48, k: 47, aud: 44, hb: 41, mg: 23, eng: 19 });
expect('ready off', { labs: 0, dcr: 0 }, { gen: 58, sup: 56, kyc: 0, ltb: 37, hb: 38 });
expect('named listing', { prod: true }, { sup: 70, arch: 63 });
expect('listing + adopted', { prod: true, curb: 1 }, { gen: 100, arch: 88, sup: 84, ltb: 72 });
expect('federal off', { fed: false }, { fed: 14 });

console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
process.exit(failed ? 1 : 0);
