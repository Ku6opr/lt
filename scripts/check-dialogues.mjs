import fs from 'fs';
import { DIALOGUES } from '../src/lib/data/dialogues/index.js';
import { PICTURES } from '../src/lib/data/pictures/index.js';
import { buildPhrase, glossOf, DAILY_POOL } from '../src/lib/engine/daily.js';
import { grammarIssues } from './pictures/grammar.mjs';
import { init, analyze, saveCache } from './vdu-client.mjs';

const MIN = 8;
const MAX = 14;
const LANGS = ['lt', 'uk', 'ru', 'en'];

const args = process.argv.slice(2);
const quiet = args.includes('--quiet');
const noAudio = args.includes('--no-audio');
const files = args.filter((a) => a.endsWith('.js'));
const ids = args.filter((a) => !a.startsWith('--') && !a.endsWith('.js'));
const extra = [];
for (const f of files) extra.push((await import(new URL('../' + f, import.meta.url))).default);
const known = new Set(DIALOGUES.map((d) => d.id));
const ALL = [...DIALOGUES, ...extra.filter((d) => !known.has(d.id))];
const only = [...ids, ...extra.map((d) => d.id)];

const seen = new Map([...DAILY_POOL.map((p) => [p.id, 'daily']), ...PICTURES.flatMap((p) => p.phrases.map((x) => [x.id, p.id]))]);
let errors = 0;
const err = (id, msg) => {
  errors++;
  console.log(`  XX ${id}: ${msg}`);
};

await init();
for (const d of ALL) {
  for (const t of d.turns) {
    if (seen.has(t.id)) err(d.id, `turn id ${t.id} already used in ${seen.get(t.id)}`);
    seen.set(t.id, d.id);
  }
  if (only.length && !only.includes(d.id)) continue;
  console.log(`\n${d.id}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.since || '')) err(d.id, 'since must be YYYY-MM-DD');
  if (!['m', 'f'].includes(d.voice)) err(d.id, "voice must be 'm' or 'f' (speaker of q)");
  if (d.turns.length < MIN || d.turns.length > MAX) err(d.id, `${d.turns.length} turns, need ${MIN}–${MAX}`);
  for (const t of d.turns) {
    if (!t.id.startsWith(`dlg-${d.id}-`)) err(t.id, `turn id must start with "dlg-${d.id}-"`);
    for (const l of LANGS) if (!t.q || !t.q[l] || !/[.!?…]$/.test(t.q[l])) err(t.id, `q.${l} missing or without final punctuation`);
    for (const l of LANGS.slice(1)) if (!t[l] || !/[.!?…]$/.test(t[l])) err(t.id, `${l} missing or without final punctuation`);
    if (!noAudio && !fs.existsSync(`public/dialogues/${t.id}.mp3`)) err(t.id, `no audio (node scripts/build-dialogue-audio.mjs ${d.id})`);
    for (const w of (t.q?.lt || '').match(/[\p{L}]+/gu) || []) {
      if (!(await analyze(w.toLowerCase())).length && !(await analyze(w)).length) err(t.id, `VDU does not know "${w}"`);
    }
    let ph;
    try {
      ph = buildPhrase(t);
    } catch (e) {
      err(t.id, e.message);
      continue;
    }
    for (const tok of ph.tokens) if (!glossOf(tok.ref)) err(t.id, `no gloss for ${tok.ref}`);
    const g = grammarIssues(t, ph);
    for (const m of g.errors) err(t.id, 'grammar: ' + m);
    for (const m of g.warnings) console.log(`  -- ${t.id}: ${m}`);
    if (!quiet) console.log(`  — ${t.q.lt.padEnd(40)} | ${t.q.ru}\n    ${ph.lt.padEnd(40)} | ${t.ru}`);
  }
}
saveCache();

console.log(errors ? `\n${errors} error(s)` : '\nok');
process.exit(errors ? 1 : 0);
