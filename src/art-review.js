import { chapters, chapterById, publicDiscoveries, sceneArtwork } from './journey.js';
import './art-review.css';

const $ = id => document.getElementById(id);
const art = $('art'), dialog = $('story'), reading = document.querySelector('.reading');
let current = 1, approach = 0, target = 0, gentle = matchMedia('(prefers-reduced-motion: reduce)').matches, pointerY = null;

function textElement(tag, content, className) {
  const element = document.createElement(tag); element.textContent = content;
  if (className) element.className = className;
  return element;
}
chapters.forEach((chapter, index) => {
  const button = textElement('button', chapter.title);
  button.dataset.chapter = chapter.id; button.onclick = () => renderChapter(index);
  $('chapter-nav').appendChild(button);
});
function renderChapter(index) {
  current = Math.max(0, Math.min(chapters.length - 1, index));
  const chapter = chapters[current];
  $('story-date').textContent = chapter.dateLabel;
  $('story-title').textContent = chapter.title;
  $('story-subtitle').textContent = chapter.subtitle;
  $('story-main').replaceChildren(...chapter.main.map(p => textElement('p', p, p === 'Love, TJ' ? 'signature' : '')));
  $('discoveries').replaceChildren();
  for (const discovery of publicDiscoveries(chapter)) {
    const details = document.createElement('details');
    details.appendChild(textElement('summary', discovery.title));
    discovery.body.forEach(p => details.appendChild(textElement('p', p)));
    $('discoveries').appendChild(details);
  }
  document.querySelectorAll('[data-chapter]').forEach(button => {
    if (button.dataset.chapter === chapter.id) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  $('previous').disabled = current === 0;
  $('next').disabled = current === chapters.length - 1;
  $('chapter-count').textContent = `${current + 1} / ${chapters.length}`;
  reading.scrollTop = 0; dialog.scrollTop = 0;
  const selected = document.querySelector('[aria-current="step"]');
  if (innerWidth < 750) $('chapter-nav').scrollLeft = selected.offsetLeft - 18;
}
function openChapter(index) { renderChapter(index); dialog.showModal(); }
$('read-diner').onclick = $('diner-marker').onclick = () => openChapter(1);
$('open-story').onclick = () => openChapter(0);
$('close-story').onclick = () => dialog.close();
$('previous').onclick = () => renderChapter(current - 1);
$('next').onclick = () => renderChapter(current + 1);
dialog.addEventListener('click', e => { if (e.target !== dialog) return; const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); });

function setMotion() {
  $('motion').setAttribute('aria-pressed', String(gentle));
  $('motion').textContent = gentle ? 'Still scene' : 'Gentle motion';
  $('motion').setAttribute('aria-label', gentle ? 'Enable gentle scene motion' : 'Use a still scene');
}
setMotion(); $('motion').onclick = () => { gentle = !gentle; setMotion(); };
$('approach').oninput = e => target = Number(e.target.value) / 100;
function move(delta) { if (dialog.open || gentle) return; target = Math.max(0, Math.min(1, target + delta)); $('approach').value = String(Math.round(target * 100)); }
window.addEventListener('wheel', e => { if (dialog.open || e.target.closest('input')) return; e.preventDefault(); move(Math.max(-120, Math.min(120, e.deltaY)) / 1400); }, { passive: false });
$('scene').addEventListener('pointerdown', e => { if (e.target.closest('button')) return; pointerY = e.clientY; $('scene').setPointerCapture(e.pointerId); });
$('scene').addEventListener('pointermove', e => { if (pointerY === null) return; move((pointerY - e.clientY) / 450); pointerY = e.clientY; });
for (const event of ['pointerup', 'pointercancel']) $('scene').addEventListener(event, () => pointerY = null);
art.addEventListener('error', () => { $('image-error').hidden = false; $('diner-marker').hidden = true; });

// The camera study is intentionally bounded; the approved art is not stretched into an imaginary full street.
const canvas = $('snow'), context = canvas.getContext('2d');
let width = innerWidth, height = innerHeight, previous = performance.now();
let flakes = Array.from({ length: 55 }, (_, i) => ({ x: (Math.sin(i * 47.3) + 1) / 2, y: (Math.cos(i * 19.7) + 1) / 2, radius: .7 + i % 4 * .5, speed: .009 + i % 7 * .003 }));
function resize() { width = innerWidth; height = innerHeight; const ratio = Math.min(devicePixelRatio, 1.5); canvas.width = width * ratio; canvas.height = height * ratio; canvas.style.width = `${width}px`; canvas.style.height = `${height}px`; context.setTransform(ratio, 0, 0, ratio, 0, 0); }
resize(); window.addEventListener('resize', resize);
function markerPosition(scale) {
  const source = sceneArtwork['noho-diner'];
  const fit = Math.max(width / source.width, height / source.height);
  const imageWidth = source.width * fit, imageHeight = source.height * fit;
  const objectX = width < 750 ? .37 : .5;
  const px = (width - imageWidth) * objectX + imageWidth * .38;
  const py = (height - imageHeight) * .55 + imageHeight * .57;
  const x = width * .38 + (px - width * .38) * scale;
  const y = height * .58 + (py - height * .58) * scale;
  $('diner-marker').style.left = `${Math.max(95, Math.min(width - 95, x))}px`;
  $('diner-marker').style.top = `${Math.max(140, Math.min(height - 280, y))}px`;
}
function frame(now) {
  requestAnimationFrame(frame);
  if (document.hidden) { previous = now; return; }
  const dt = Math.min((now - previous) / 1000, .05); previous = now;
  if (!dialog.open) approach += (target - approach) * (1 - Math.exp(-dt * 3));
  const scale = gentle ? 1 : 1 + approach * .055;
  art.style.transform = `scale(${scale})`; markerPosition(scale);
  context.clearRect(0, 0, width, height);
  if (!gentle) for (const flake of flakes) {
    if (!dialog.open) { flake.y = (flake.y + flake.speed * dt) % 1; flake.x = (flake.x + dt * .003) % 1; }
    context.beginPath(); context.arc(flake.x * width, flake.y * height, flake.radius, 0, Math.PI * 2); context.fillStyle = '#fff9e8a0'; context.fill();
  }
}
requestAnimationFrame(frame);

// Explicit chapter links allow review without changing the scenic entrance.
const requestedChapter = new URLSearchParams(location.search).get('chapter');
if (requestedChapter && chapterById.has(requestedChapter)) openChapter(chapters.findIndex(c => c.id === requestedChapter));
