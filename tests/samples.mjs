// Makes the sample media (6 s clips: video-frames expects 6 one-second grabs) the work tests upload. Needs ffmpeg on PATH.
// astronaut.png is NASA's public-domain portrait of Eileen Collins (as shipped with scikit-image).
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const dir = new URL('./.media/', import.meta.url).pathname; fs.mkdirSync(dir, { recursive: true });
const ff = (out, ...a) => { if (!fs.existsSync(dir + out)) execFileSync('ffmpeg', ['-v', 'error', '-y', ...a, dir + out], { stdio: 'inherit' }), console.log('made', out); };
const src = ['-f', 'lavfi', '-i', 'testsrc2=size=640x360:rate=25:duration=6', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=6'];
ff('a.webm', ...src, '-c:v', 'libvpx-vp9', '-b:v', '600k', '-c:a', 'libopus', '-shortest');
ff('a.mp4', ...src, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest');
ff('a440.wav', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=3:sample_rate=44100');
if (!fs.existsSync(dir + 'astronaut.png')) {
  const r = await fetch('https://raw.githubusercontent.com/scikit-image/scikit-image/v0.24.0/skimage/data/astronaut.png');
  if (!r.ok) throw new Error('astronaut.png: HTTP ' + r.status);
  fs.writeFileSync(dir + 'astronaut.png', Buffer.from(await r.arrayBuffer())); console.log('fetched astronaut.png');
}
