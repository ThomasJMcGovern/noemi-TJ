import './wrapped.css';
import { initialState, transition, chapterProgress, kissLines } from './wrapped-state.js';
const $ = id => document.getElementById(id);
const player = $('player'), dialog = $('memory');
const chapters = [$('opening'), $('anakin'), $('kiss')];
let state = initialState(), still = matchMedia('(prefers-reduced-motion: reduce)').matches, sound = false, audio;
const chapterNames = ['A present for Noemi', 'A very good sign', 'Our first kiss'];
const memories = {
  anakin: { date: 'OUTSIDE NOHO DINER · JANUARY 22, 2026', title: 'A very encouraging screensaver.', paragraphs: ['We were sitting on the curb right outside the diner’s entrance, practicing “Losing My Religion.” You were singing, and I was playing guitar.', 'Then I saw Anakin Skywalker on your phone. Everybody said I looked like him, so I remember thinking: I knew I had a chance.', 'My incredibly smooth follow-up was, “Do you have my number?” You obviously didn’t. But I got yours.'] },
  kiss: { date: 'JANUARY 24, 2026', title: 'A quiet second in a loud room.', paragraphs: ['We met at In-N-Out and went out to the club. At some point, we got separated from the others and ended up talking alone.', 'It got quiet for a second, and I kissed you. From then, it felt electric.', 'I don’t remember every word afterward. I remember being close to you, being so happy to be there with you, and knowing I wanted you to be my girlfriend.'] },
};
function announce(message) { $('announcement').textContent = message; }
function dispatch(action) {
  const old = state; state = transition(state, action); render(old);
  if (action.type === 'UNWRAP') { burst(); chime([523.25,659.25,783.99]); announce('Unwrapped. A year I’m so glad I spent with you.'); }
  if (action.type === 'REVEAL') { burst(); chime([587.33,739.99,880]); announce('Anakin Skywalker. Luckily for me. I knew I had a chance.'); }
  if (action.type === 'LIGHT' && state.hearts !== old.hearts) { chime([392,493.88,587.33].slice(0,state.hearts)); if (state.hearts === 3) burst(); announce(`${kissLines[state.hearts]}${state.hearts === 3 ? ' January 24, 2026. Our first kiss. It was electric.' : ''}`); }
}
function navigate(index) { dialog.close(); dispatch({ type: 'NAVIGATE', chapter: index }); }
function render(old = null) {
  chapters.forEach((chapter, i) => { chapter.hidden = state.chapter !== i; });
  player.dataset.chapter = state.chapter;
  $('opening').classList.toggle('unwrapped',state.unwrapped);
  $('opening-heading').innerHTML = state.unwrapped ? 'Our year,<br><em>wrapped.</em>' : 'Noemi,<br>this one’s <em>yours.</em>';
  $('unwrap').innerHTML = state.unwrapped ? 'Start the story <span aria-hidden="true">✧</span>' : 'Unwrap our year <span aria-hidden="true">✧</span>';
  $('opening-hint').textContent = state.unwrapped ? 'A little rewind. A lot of love.' : 'Three little memories to unwrap';
  $('anakin').classList.toggle('revealed',state.revealed);
  $('phone').setAttribute('aria-expanded', String(state.revealed));
  $('phone').setAttribute('aria-label',state.revealed ? 'Anakin Skywalker. Open the screensaver memory.' : 'Tap to reveal her screensaver');
  $('anakin-punchline').innerHTML = state.revealed ? 'Luckily for me.' : 'A small detail.<br><strong>A very big confidence boost.</strong>';
  $('anakin-memory').hidden = !state.revealed;
  $('anakin-next').innerHTML = state.revealed ? 'The first kiss <span aria-hidden="true">♡</span>' : 'Reveal the screensaver <span aria-hidden="true">✧</span>';
  const complete = state.hearts === 3;
  $('kiss').classList.toggle('complete',complete);
  document.querySelector('.kiss-date').setAttribute('aria-hidden',String(!complete));
  $('kiss-heading').setAttribute('aria-hidden',String(complete));
  $('kiss-line').textContent = kissLines[state.hearts];
  $('electric').hidden = $('kiss-memory').hidden = !complete;
  $('kiss-action').innerHTML = complete ? 'Replay these memories <span aria-hidden="true">✧</span>' : `Light the ${['first','second','third'][state.hearts]} heart <span aria-hidden="true">♡</span>`;
  $('kiss-hint').textContent = complete ? 'Our story was only just beginning.' : `${state.hearts} of 3 hearts glowing`;
  document.querySelectorAll('[data-heart]').forEach(button => { const i = Number(button.dataset.heart); button.classList.toggle('lit', i < state.hearts); button.disabled = i !== state.hearts; button.setAttribute('aria-label',i < state.hearts ? `${['First','Second','Third'][i]} heart is glowing` : `Light the ${['first','second','third'][i]} heart`); });
  document.querySelectorAll('[data-chapter]').forEach(button => { const i = Number(button.dataset.chapter); if(i === state.chapter) button.setAttribute('aria-current','step'); else button.removeAttribute('aria-current'); button.style.setProperty('--fill', chapterProgress(state,i)); });
  $('back').disabled = state.chapter === 0;
  if (old && state.chapter !== old.chapter) { announce(chapterNames[state.chapter]); const heading = chapters[state.chapter].querySelector('h2'); heading.tabIndex = -1; heading.focus({preventScroll:true}); positionHearts(); }
}
$('unwrap').onclick = () => state.unwrapped ? navigate(1) : dispatch({type:'UNWRAP'});
$('phone').onclick = () => state.revealed ? openMemory('anakin') : dispatch({type:'REVEAL'});
$('anakin-next').onclick = () => state.revealed ? navigate(2) : dispatch({type:'REVEAL'});
$('kiss-action').onclick = () => state.hearts === 3 ? restart() : dispatch({type:'LIGHT',index:state.hearts});
$('back').onclick = () => navigate(state.chapter - 1);
$('replay').onclick = restart;
function restart() { dialog.close(); dispatch({type:'RESTART'}); announce('Back to the beginning. A present for Noemi.'); }
document.querySelectorAll('[data-chapter]').forEach(button => button.onclick = () => navigate(Number(button.dataset.chapter)));
document.querySelectorAll('[data-heart]').forEach(button => button.onclick = () => dispatch({type:'LIGHT',index:Number(button.dataset.heart)}));
function openMemory(key) { const memory = memories[key]; $('memory-date').textContent = memory.date; $('memory-title').textContent = memory.title; $('memory-body').replaceChildren(...memory.paragraphs.map(text=>{const p=document.createElement('p');p.textContent=text;return p;}));dialog.showModal(); }
$('anakin-memory').onclick = () => openMemory('anakin'); $('kiss-memory').onclick = () => openMemory('kiss'); $('close-memory').onclick = () => dialog.close();
dialog.addEventListener('click',e=>{if(e.target !== dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
function motionUI() { document.body.classList.toggle('still',still); $('motion').setAttribute('aria-pressed',String(still)); $('motion-label').textContent = still ? 'Play' : 'Pause'; $('motion').setAttribute('aria-label',still ? 'Resume decorative motion' : 'Pause decorative motion'); }
$('motion').onclick=()=>{still=!still;motionUI();};motionUI();
$('sound').onclick=async()=>{
  try { if(!audio) {const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw new Error('unavailable');audio=new Audio();}if(audio.state==='suspended')await audio.resume();sound=!sound;$('sound').setAttribute('aria-pressed',String(sound));$('sound-label').textContent=sound?'Sound on':'Sound off';$('sound').setAttribute('aria-label',sound?'Turn off gentle sound effects':'Turn on gentle sound effects');if(sound)chime([523.25,659.25]); }
  catch {sound=false;$('sound-label').textContent='Unavailable';announce('Sound is unavailable in this browser. Every memory still works.');}
};
function chime(notes) {if(!sound||!audio||document.hidden)return;notes.forEach((frequency,i)=>{const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+i*.11;osc.type='sine';osc.frequency.value=frequency;gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.075,t+.015);gain.gain.exponentialRampToValueAtTime(.001,t+1.15);osc.connect(gain);gain.connect(audio.destination);osc.start(t);osc.stop(t+1.2);osc.onended=()=>{osc.disconnect();gain.disconnect();};});}
function burst() {if(still)return;const host=$('burst');host.replaceChildren();for(let i=0;i<22;i++){const s=document.createElement('span');s.className='burst-piece';s.textContent=i%3?'✦':'♡';s.style.setProperty('--x',`${Math.cos(i*2.4)*(90+i*6)}px`);s.style.setProperty('--y',`${-80-Math.sin(i*.7)*80-i*7}px`);s.style.setProperty('--r',`${i*31}deg`);s.style.setProperty('--color',['#ffb5dc','#fff0b3','#aee9ff'][i%3]);s.style.animationDelay=`${i*.01}s`;s.addEventListener('animationend',()=>s.remove(),{once:true});host.append(s);}}
// Hotspots are projected from the source photo, so they stay on the hearts at every viewport ratio.
function positionHearts() {const r=player.getBoundingClientRect();const fit=Math.max(r.width/1024,r.height/1536),w=1024*fit,h=1536*fit,offsetX=(r.width-w)/2,offsetY=(r.height-h)/2;document.querySelectorAll('[data-heart]').forEach((button,i)=>{button.style.left=`${offsetX+w*.704}px`;button.style.top=`${offsetY+h*[.306,.434,.561][i]}px`;button.style.width=`${w*.133}px`;});}
const canvas=$('sparkles'),ctx=canvas.getContext('2d');let width=0,height=0;
function resize(){const r=player.getBoundingClientRect();width=r.width;height=r.height;const ratio=Math.min(devicePixelRatio,1.5);canvas.width=width*ratio;canvas.height=height*ratio;ctx?.setTransform(ratio,0,0,ratio,0,0);positionHearts();}
new ResizeObserver(resize).observe(player);$('heart-road').addEventListener('load',positionHearts);
const particles=Array.from({length:38},(_,i)=>({x:(Math.sin(i*7.1)+1)/2,y:(Math.cos(i*3.7)+1)/2,r:.7+(i%4)*.3,speed:.009+(i%5)*.004,phase:i*1.8}));let last=performance.now();
function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,.05);last=now;if(!ctx||document.hidden||still)return;ctx.clearRect(0,0,width,height);for(const p of particles){if(!dialog.open)p.y=(p.y+p.speed*dt)%1;ctx.fillStyle=state.chapter===1?`rgba(255,255,255,${.4+Math.sin(now*.001+p.phase)*.3})`:`rgba(255,239,248,${.5+Math.sin(now*.001+p.phase)*.25})`;ctx.beginPath();ctx.arc(p.x*width,p.y*height,p.r,0,Math.PI*2);ctx.fill();if(state.chapter!==0&&p.r>1.3){const x=p.x*width,y=p.y*height;ctx.fillRect(x-3,y-.4,6,.8);ctx.fillRect(x-.4,y-3,.8,6);}}}requestAnimationFrame(frame);
window.addEventListener('keydown',e=>{if(dialog.open||/INPUT|TEXTAREA|BUTTON|A/.test(e.target.tagName))return;if(e.key==='ArrowRight'){e.preventDefault();navigate(state.chapter+1);}if(e.key==='ArrowLeft'){e.preventDefault();navigate(state.chapter-1);}});
let start=null;player.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;start={x:e.clientX,y:e.clientY};});player.addEventListener('pointerup',e=>{if(!start)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5)navigate(state.chapter+(dx<0?1:-1));});player.addEventListener('pointercancel',()=>start=null);
for(const image of document.querySelectorAll('.chapter img'))image.addEventListener('error',()=>announce('An illustration could not load. You can still use the buttons to reveal the story.'));
const requested = new URLSearchParams(location.search).get('chapter');
if(['opening','anakin','kiss'].includes(requested)) state=transition(state,{type:'NAVIGATE',chapter:['opening','anakin','kiss'].indexOf(requested)});
render();resize();
