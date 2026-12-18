import { chapters, chapterById, publicDiscoveries } from './journey.js';
import { streets, anchors, landmarkNames, clamp, streetAt, nearestStop, nextStop } from './walk-route.js';
import { createStreetRenderer } from './street-renderer.js';
import './art-review.css';

const $ = id => document.getElementById(id);
const dialog = $('story'), map = $('map'), reading = document.querySelector('.reading');
let current = -1, progress = 0, target = 0, walking = false, destination = 1;
let gentle = matchMedia('(prefers-reduced-motion: reduce)').matches;
let pointerY = null, dragged = false, look = { x: 0, y: 0 }, previousTime = performance.now();
let seen = new Set();
try { const saved = JSON.parse(localStorage.getItem('our-christmas-walk-v2')); if (saved) { target = progress = clamp(saved.progress); seen = new Set(saved.seen.filter(id => chapterById.has(id))); } } catch {}
function save() { try { localStorage.setItem('our-christmas-walk-v2', JSON.stringify({ progress: target, seen: [...seen] })); } catch {} }
function el(tag, content, className) { const e = document.createElement(tag); e.textContent = content; if (className) e.className = className; return e; }
function closePanels() { dialog.close(); map.close(); }
function visit(index) { closePanels(); walking = false; target = clamp(index); if (gentle) progress = target; save(); }
function startWalk(index = nextStop(target)) { closePanels(); destination = clamp(index); if (gentle) { visit(destination); return; } walking = true; }
function stopWalking() { walking = false; target = progress; }
function updateMap() {
  document.querySelectorAll('[data-chapter]').forEach(b => { const index = Number(b.dataset.index); b.classList.toggle('visited', seen.has(b.dataset.chapter)); if (index === current) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  $('keepsake-count').textContent = seen.size ? `${seen.size} of 13 memories opened` : 'Memories waiting along the way';
}
chapters.forEach((chapter, index) => {
  for (const container of [$('chapter-nav'), $('route-map')]) {
    const b = el('button', chapter.title); b.dataset.chapter = chapter.id; b.dataset.index = index;
    if (container.id === 'route-map') { b.prepend(el('span', chapter.dateLabel, 'map-date')); }
    b.onclick = () => visit(index); container.append(b);
  }
});
function openChapter(index = current, discoveryId) {
  stopWalking(); const chapter = chapters[index];
  seen.add(chapter.id); updateMap(); save();
  $('story-date').textContent = chapter.dateLabel; $('story-title').textContent = chapter.title; $('story-subtitle').textContent = chapter.subtitle;
  $('story-main').replaceChildren(...chapter.main.map(p => el('p', p, p === 'Love, TJ' ? 'signature' : '')));
  $('discoveries').replaceChildren();
  let selected;
  for (const discovery of publicDiscoveries(chapter)) {
    const details = document.createElement('details'); details.id = discovery.id;
    details.append(el('summary', discovery.title), ...discovery.body.map(p => el('p', p)));
    if (discovery.id === discoveryId) { details.open = true; selected = details; }
    $('discoveries').append(details);
  }
  $('previous').disabled = index === 0; $('next').textContent = index === 12 ? 'Back to our village' : 'Keep walking';
  $('chapter-count').textContent = `${index + 1} / 13`; $('previous').onclick = () => visit(index - 1);
  $('next').onclick = () => index === 12 ? dialog.close() : startWalk(index + 1);
  dialog.showModal(); reading.scrollTop = 0; dialog.scrollTop = 0;
  if (selected) requestAnimationFrame(() => selected.scrollIntoView({ block: 'center' }));
}
function updateStop(index) {
  current = index; const chapter = chapters[index];
  $('stop-date').textContent = chapter.dateLabel;
  $('stop-title').textContent = chapter.title;
  $('stop-subtitle').textContent = chapter.subtitle;
  $('marker-title').textContent = landmarkNames[index];
  $('read-memory').textContent = index === 12 ? 'Unwrap your Christmas letter' : 'Open this memory';
  $('route-count').textContent = `${index + 1} / 13`;
  $('route-label').textContent = index === 12 ? 'Santa’s workshop' : 'Our little road';
  $('announcement').textContent = `Arriving at ${landmarkNames[index]}`;
  $('keepsakes').replaceChildren();
  const discoveries = publicDiscoveries(chapter).slice(0, 2);
  if (index === 1) discoveries.splice(0, 2, ...publicDiscoveries(chapter).filter(d => ['first-song', 'anakin-phone'].includes(d.id)));
  discoveries.forEach((discovery, i) => {
    const button = el('button', index === 1 ? (i === 0 ? 'The guitar' : 'Her screensaver') : discovery.title, 'keepsake');
    button.onclick = () => openChapter(index, discovery.id); $('keepsakes').append(button);
  });
  updateMap();
}
$('read-memory').onclick = $('memory-marker').onclick = () => { if (!dragged) openChapter(); };
$('close-story').onclick = () => dialog.close();
$('open-map').onclick = () => { stopWalking(); map.showModal(); };
$('close-map').onclick = () => map.close();
$('restart').onclick = () => visit(0);
$('back').onclick = () => startWalk(nextStop(target, -1));
$('walk').onclick = () => { if (walking) { stopWalking(); save(); } else if (current === 12) openChapter(12); else startWalk(); };
function updateMotion() { $('motion').setAttribute('aria-pressed', String(gentle)); $('motion').textContent = gentle ? 'Motion off' : 'Less motion'; }
updateMotion(); $('motion').onclick = () => { gentle = !gentle; walking = false; updateMotion(); };
$('approach').oninput = e => { walking = false; target = Number(e.target.value) / 100; if (gentle) progress = target; save(); };
function move(delta) { if (dialog.open || map.open) return; walking = false; target = clamp(target + delta); if (gentle) progress = target; }
window.addEventListener('wheel', e => { if (dialog.open || map.open || e.target.closest('input')) return; e.preventDefault(); move(clamp(e.deltaY, -140, 140) / 900); }, { passive: false });
window.addEventListener('keydown', e => { if (dialog.open || map.open || /INPUT|BUTTON|A|SUMMARY/.test(e.target.tagName)) return; if (['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp'].includes(e.key)) { e.preventDefault(); visit(nextStop(target, ['ArrowUp','ArrowLeft','PageUp'].includes(e.key) ? -1 : 1)); } });
$('scene').addEventListener('pointerdown', e => { if (e.target.closest('button')) return; pointerY = e.clientY; dragged = false; $('scene').setPointerCapture(e.pointerId); });
$('scene').addEventListener('pointermove', e => { look.x = e.clientX / innerWidth - .5; look.y = e.clientY / innerHeight - .5; if (pointerY !== null) { const delta = pointerY - e.clientY; if (Math.abs(delta) > 2) dragged = true; move(delta / 180); pointerY = e.clientY; } });
for (const event of ['pointerup', 'pointercancel']) $('scene').addEventListener(event, () => { pointerY = null; save(); });
window.addEventListener('pagehide', save);
let world;
function sceneError(index) { $('scene-status').hidden = false; $('scene-status').textContent = index < 0 ? 'Simple view enabled. All the memories and walking controls still work.' : 'One street view couldn’t load. You can still explore its memories.'; }
try { world = createStreetRenderer($('world'), sceneError); } catch { sceneError(-1); }
const canvas = $('snow'), context = canvas.getContext('2d');
let width, height;
function resize() { width = innerWidth; height = innerHeight; const ratio = Math.min(devicePixelRatio, 1.5); canvas.width = width * ratio; canvas.height = height * ratio; context?.setTransform(ratio, 0, 0, ratio, 0, 0); }
resize(); window.addEventListener('resize', resize);
const flakes = Array.from({ length: 60 }, (_, i) => ({ x: (Math.sin(i * 47.3) + 1) / 2, y: (Math.cos(i * 19.7) + 1) / 2, r: .7 + i % 4 * .6, speed: .012 + i % 7 * .004 }));
let lastStreet = -1;
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min((now - previousTime) / 1000, .05); previousTime = now;
  if (document.hidden) return;
  if (!dialog.open && !map.open) {
    if (walking) { const distance = destination - target; target += Math.sign(distance) * Math.min(Math.abs(distance), dt * .24); if (Math.abs(destination - target) < .001) { walking = false; target = destination; save(); } }
    progress = gentle ? target : progress + (target - progress) * (1 - Math.exp(-dt * 4));
  }
  const state = streetAt(progress), stop = nearestStop(progress);
  if (stop !== current) updateStop(stop);
  if (lastStreet !== state.index) { lastStreet = state.index; $('street-label').textContent = streets[state.index].label; $('fallback-art').src = streets[state.index].src; }
  world?.draw(progress, look, gentle, dt);
  const [u, v] = anchors[current]; const point = world ? world.project(u, v, progress) : { x: width * .5, y: height * .44 };
  const marker = $('memory-marker');
  marker.style.left = `${clamp(point.x, 115, width - 115)}px`;
  marker.style.top = `${clamp(point.y, 175, height - (width < 750 ? 330 : 260))}px`;
  $('keepsakes').style.left = `${clamp(point.x, 125, width - 125)}px`;
  $('keepsakes').style.top = `${clamp(point.y, 175, height - (width < 750 ? 330 : 260)) + 48}px`;
  $('approach').value = String(Math.round(progress * 100));
  $('walk').textContent = walking ? 'Pause here' : current === 12 ? 'Open your gift' : progress < .01 ? 'Start walking' : 'Keep walking';
  $('back').disabled = progress < .01;
  context?.clearRect(0, 0, width, height);
  if (!gentle && context) for (const f of flakes) { if (!dialog.open && !map.open) { f.y = (f.y + f.speed * dt) % 1; f.x = (f.x + dt * .003) % 1; } context.beginPath(); context.arc(f.x * width, f.y * height, f.r, 0, Math.PI * 2); context.fillStyle = '#fff9e8b0'; context.fill(); }
}
updateStop(nearestStop(progress)); requestAnimationFrame(frame);
const requested = new URLSearchParams(location.search).get('chapter');
if (chapterById.has(requested)) { const i = chapters.findIndex(c => c.id === requested); target = progress = i; updateStop(i); openChapter(i); }
