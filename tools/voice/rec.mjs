// 照任务单录音，由 record.sh 调用（断网、只能写 out/）。用法：node rec.mjs 任务.json 输出文件夹
// 任务 = [{ id, voice, text, speed, clearT }]，录好的是 wav：去掉头尾空白，音量调成一样大
import fs from 'node:fs';
import path from 'node:path';
import { env, RawAudio } from '@huggingface/transformers';
import { KokoroTTS } from 'kokoro-js';

env.allowRemoteModels = false; env.useFSCache = false; env.localModelPath = process.env.MODEL;
const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), out = process.argv[3];
const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'fp32', device: 'cpu' });

// clearT：data 里的 t 念清楚。工具给美音标的是很轻的闪音 ɾ，常常听不见。
// 只换成 t 不够：database 里还是念成 day-duh-base。要给 ta 加次重音 ˌ，t 才会送气，和英音一样清楚。
// 试过不行的：前面加空格（有的词 day 和 ta 之间停两百多毫秒）、加主重音 ˈ（念成 day-TA-base）
const read = tts.tokenizer;
let clearT = false;
tts.tokenizer = (p, o) => {
  if (!clearT) return read(p, o);
  const q = p.replace(/(d[ˈˌ]?eɪ)ɾ[əɚ]/g, '$1tˌə'); // ɚ：后面跟着 r 时它会连读成 dater
  if (q === p) throw new Error(`音标里没找到 data：${p}`);
  return read(q, o);
};

function tidy(a, rate) {
  const w = Math.round(rate * 0.01), loud = [];
  for (let i = 0; i + w <= a.length; i += w) { let s = 0; for (let k = i; k < i + w; k++) s += a[k] * a[k]; loud.push(Math.sqrt(s / w)); }
  const on = loud.map((v, i) => (v > 0.004 ? i : -1)).filter(i => i >= 0);
  if (!on.length) throw new Error('没有声音');
  const from = Math.max(0, on[0] * w - rate * 0.04), to = Math.min(a.length, (on.at(-1) + 1) * w + rate * 0.12);
  const b = a.slice(Math.round(from), Math.round(to));
  const v = loud.filter(x => x > 0.02), rms = Math.sqrt(v.reduce((s, x) => s + x * x, 0) / (v.length || 1)) || 0.1;
  let peak = 0; for (const x of b) peak = Math.max(peak, Math.abs(x));
  const gain = Math.min(0.12 / rms, 0.89 / peak), up = rate * 0.005, down = rate * 0.03;
  return b.map((x, i) => x * gain * Math.min(1, i / up, (b.length - i) / down));
}

let n = 0;
for (const j of jobs) {
  const f = `${out}/${j.id}.wav`;
  if (!fs.existsSync(f)) {
    fs.mkdirSync(path.dirname(f), { recursive: true });
    try {
      clearT = !!j.clearT;
      const a = await tts.generate(j.text, { voice: j.voice, speed: j.speed });
      fs.writeFileSync(f, Buffer.from(new RawAudio(tidy(a.audio, a.sampling_rate), a.sampling_rate).toWav()));
    } catch (e) { console.log('没录成', j.id, e.message); }
  }
  if (++n % 100 === 0 || n === jobs.length) console.log(`${n}/${jobs.length}`);
}
