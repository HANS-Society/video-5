import { checkFilm, cutId } from './film.mjs';

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const scrub = document.querySelector('input');
const button = document.querySelector('button');
const status = document.querySelector('#status');

function pose(keys, at) {
  const i = keys.findIndex((k) => k[0] >= at);
  if (i < 1) return keys[i < 0 ? keys.length - 1 : 0];
  const a = keys[i - 1], b = keys[i];
  const t = (at - a[0]) / (b[0] - a[0]);
  return a.map((v, j) => v + t * (b[j] - v));
}

function paint(node, at) {
  const [, x, y, sx, sy, angle, opacity] = pose(node.keys, at);
  if (!opacity || !sx || !sy) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle * Math.PI / 180);
  ctx.scale(sx, sy);
  ctx.globalAlpha *= opacity;
  if (node.clip) {
    ctx.beginPath();
    ctx.rect(...node.clip);
    ctx.clip();
  }
  ctx.fillStyle = node.fill ?? '#eef4ff';
  if (node.group) {
    for (const layer of node.group) paint(layer, at);
  } else if (node.text) {
    ctx.font = (node.title ? '700 ' : '500 ') + node.size + 'px "' +
      (node.title ? 'Unbounded' : 'Space Grotesk') + '",sans-serif';
    ctx.fillText(node.text, 0, 0);
  } else {
    const path = new Path2D(node.path);
    if (node.fill || !node.stroke) ctx.fill(path);
    if (node.stroke) {
      ctx.lineWidth = node.pen ?? 4;
      ctx.strokeStyle = node.stroke;
      ctx.stroke(path);
    }
  }
  ctx.restore();
}

// Balance captions by rendered width. A hand-set line break takes priority over automatic wrapping.
function captionLines(words) {
  ctx.font = '600 52px "Space Grotesk",sans-serif';
  const width = (line) => ctx.measureText(line).width;
  if (words.includes('\n')) return words.split('\n');
  if (width(words) <= 950) return [words];
  const tokens = words.split(/\s+/);
  let lines = [words], best = Infinity;
  for (let i = 1; i < tokens.length; i++) {
    const pair = [tokens.slice(0, i).join(' '), tokens.slice(i).join(' ')];
    const widest = Math.max(...pair.map(width));
    if (widest < best) { lines = pair; best = widest; }
  }
  return lines;
}

async function local(path) {
  const result = await fetch(path, { cache: 'no-store', redirect: 'error' });
  if (!result.ok) throw new Error('Missing source file');
  return result.json();
}

async function start() {
  await Promise.all([document.fonts.load('700 52px Unbounded'), document.fonts.load('600 52px "Space Grotesk"')]);
  const source = await local('../source/edit.json');
  const sample = new URLSearchParams(location.search).has('sample');
  if (sample) {
    const link = document.querySelector('a');
    link.href = './';
    link.textContent = 'Return to full edit';
  }
  const film = sample ? [await local('../design/scene.json')]
    : await Promise.all(source.scenes.map((_, i) => local('../film/' + (i + 1) + '.json')));
  const seconds = sample ? film[0].end - film[0].start : checkFilm(film, source);
  const fps = 30, frames = Math.ceil(seconds * fps);
  const digest = sample ? null : await cutId(film, source);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const captions = new Map();
  for (const cue of film.flatMap((s) => s.captions)) {
    const lines = captionLines(cue[2]);
    if (lines.length > 3 || lines.some((line) => ctx.measureText(line).width > 980)) {
      throw new Error('Adjust the caption line breaks at ' + cue[0] + 's');
    }
    captions.set(cue, lines);
  }

  function renderFrame(frame) {
    if (!Number.isInteger(frame) || frame < 0 || frame >= frames) throw new RangeError('Frame outside the film');
    const at = frame / fps + film[0].start;
    const scene = film.find((s) => at < s.end);
    ctx.fillStyle = scene.background;
    ctx.fillRect(0, 0, 1080, 1920);
    for (const layer of scene.layers) paint(layer, at);
    const active = ([a, b]) => a <= at && at < b;
    const cue = scene.captions.find(active);
    if (cue) {
      const lines = captions.get(cue);
      ctx.fillStyle = '#eef4ff';
      lines.forEach((line, i) => ctx.fillText(line, 540, 1700 + (i - (lines.length - 1) / 2) * 67));
    }
    document.querySelector('#cue').textContent = scene.sound.filter(active).map((s) => s[2]).join(' · ');
    document.querySelector('output').textContent = 'Scene ' + scene.number + ' · ' + at.toFixed(2) + 's';
    scrub.value = frame;
    return canvas;
  }

  let request = null, from = 0, continuous = true;
  status.textContent = sample ? 'HANS motion sample · Silent' :
    'Silent preview · Play from the beginning to see the review ID.';
  function pause() {
    cancelAnimationFrame(request);
    request = null;
    button.textContent = 'Play';
  }
  function play(now) {
    const frame = Math.min(frames - 1, Math.floor((now - from) * fps / 1000));
    renderFrame(Math.max(0, frame));
    if (frame < frames - 1) request = requestAnimationFrame(play);
    else {
      pause();
      if (continuous && !sample) {
        status.textContent = 'Review ID';
        document.querySelector('code').textContent = digest;
      }
    }
  }
  button.onclick = () => {
    if (request !== null) return pause();
    const frame = scrub.valueAsNumber;
    if (frame === frames - 1 || frame === 0) continuous = true;
    from = performance.now() - (frame === frames - 1 ? 0 : frame) * 1000 / fps;
    button.textContent = 'Pause';
    request = requestAnimationFrame(play);
  };
  scrub.oninput = () => { continuous = false; pause(); renderFrame(scrub.valueAsNumber); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  scrub.max = frames - 1;
  scrub.disabled = button.disabled = false;
  renderFrame(0);
  window.videoMaster = { frames, fps, renderFrame, pause };
}

start().catch((e) => { status.textContent = 'Preview unavailable. ' + e.message; });
