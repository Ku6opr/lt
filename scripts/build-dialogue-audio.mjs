import fs from 'fs';
import crypto from 'crypto';
import { DIALOGUES } from '../src/lib/data/dialogues/index.js';

const OUT = 'public/dialogues';
const MANIFEST = 'data-source/dialogue-audio.json';
const MODEL = 'eleven_v3';
const VOICES = { m: 'hc7JKc1Rb4jqyNlwvRDW', f: 'FJ2AKho02ERpPiChMTcY' };
const SETTINGS = { stability: 0.5 };

const args = process.argv.slice(2);
const force = args.includes('--force');
const ids = args.filter((a) => !a.startsWith('--'));
const key = process.env.ELEVENLABS_API_KEY;
if (!key) throw new Error('ELEVENLABS_API_KEY is not set');

fs.mkdirSync(OUT, { recursive: true });
const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
const save = () => fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1) + '\n');

async function speak(text, voice) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_64`, {
    method: 'POST',
    headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model_id: MODEL, language_code: 'lt', voice_settings: SETTINGS, seed: 1 })
  });
  if (!res.ok) throw new Error(`ElevenLabs HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return Buffer.from(await res.arrayBuffer());
}

let made = 0;
for (const d of DIALOGUES) {
  if (ids.length && !ids.includes(d.id)) continue;
  for (const turn of d.turns) {
    const text = turn.q.lt;
    const voice = VOICES[d.voice];
    if (!voice) throw new Error(d.id + ": voice must be 'm' or 'f'");
    const name = `${turn.id}.mp3`;
    const hash = crypto.createHash('sha1').update(JSON.stringify([MODEL, voice, SETTINGS, text])).digest('hex').slice(0, 12);
    if (!force && manifest[name] === hash && fs.existsSync(`${OUT}/${name}`)) continue;
    fs.writeFileSync(`${OUT}/${name}`, await speak(text, voice));
    manifest[name] = hash;
    save();
    made++;
    console.log(`${name.padEnd(22)} ${text}`);
  }
}
console.log(made ? `${made} file(s) → ${OUT}` : 'up to date');
