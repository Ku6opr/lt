import { DIALOGUES } from '../data/dialogues/index.js';
import { buildPhrase, glossOf } from './daily.js';
import { pickForDay } from './schedule.js';

function build(src) {
  try {
    return [{ ...buildPhrase(src), q: src.q }];
  } catch (e) {
    console.error(src.id + ': ' + e.message);
    return [];
  }
}

export const DIALOGUE_POOL = DIALOGUES.map((d) => ({ id: d.id, since: d.since || null, until: d.until || null, turns: d.turns.flatMap(build) })).filter((d) => d.turns.length);

export const DIALOGUE_PHRASES = new Map(DIALOGUE_POOL.flatMap((d) => d.turns.map((x) => [x.id, x])));

for (const ref of new Set([...DIALOGUE_PHRASES.values()].flatMap((p) => p.tokens.map((t) => t.ref)))) {
  if (!glossOf(ref)) console.error('dialogues: no gloss for ' + ref);
}

export const audioOf = (id) => 'dialogues/' + id + '.mp3';

export function dialogueOfDay(key, pool = DIALOGUE_POOL) {
  return pickForDay(key, pool, 1)[0] || null;
}
