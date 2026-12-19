import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import './style.css';

const $ = (id) => document.getElementById(id);
let progress = 0, target = 0, started = false, gentle = matchMedia('(prefers-reduced-motion: reduce)').matches;
let modal = false, failed = false, renderer, camera, scene;
const memories = {
  hello: `<p>January 15, 2026. A jam night at NoHo Diner. I was showing your friend a card trick when you asked:</p><blockquote>“Is that like your thing?”</blockquote><p>I thought you were judging me. A week later, you came back, we got talking, and I started discovering the sweetheart behind the sass.</p><p>Funny how a first impression can become the beginning of your favorite story.</p>`,
  song: `<p>A week after we met, we sat on the curb right outside this door. Me on guitar. You singing <em>“Losing My Religion.”</em></p><blockquote>One song. And suddenly,<br>I wanted to know you.</blockquote><p>Then I asked, “Do you have my number?”<br>You obviously didn’t. But I got yours.</p><button class="memory-detail" id="phone-detail" aria-expanded="false">✧ &nbsp; There was something on your phone…</button>`,
};

function showMemory(which = 'hello') {
  $('memory-body').innerHTML = memories[which];
  $('memory-body').setAttribute('aria-labelledby', `tab-${which}`);
  document.querySelectorAll('[data-memory]').forEach(b => { b.setAttribute('aria-selected', String(b.dataset.memory === which)); b.tabIndex = b.dataset.memory === which ? 0 : -1; });
  $('phone-detail')?.addEventListener('click', e => {
    const button = e.currentTarget;
    button.setAttribute('aria-expanded', 'true');
    button.innerHTML = `✧ &nbsp; <strong>Your Anakin Skywalker screensaver.</strong><br>Everyone said I looked like him. When I saw your phone, I thought: “Okay, I’ve got a chance.”`;
  });
}
function openMemory() { modal = true; target = progress; showMemory(); $('memory-dialog').showModal(); }
function openGift() { modal = true; target = progress; $('gift-dialog').showModal(); }
function closeDialog(dialog) { dialog.close(); }
for (const id of ['memory-dialog', 'gift-dialog']) {
  $(id).addEventListener('close', () => { modal = false; });
  $(id).addEventListener('click', e => { if (e.target === $(id)) { const r = $(id).getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDialog($(id)); } });
}
$('memory-pin').addEventListener('click', openMemory);
$('workshop-pin').addEventListener('click', openGift);
$('close-memory').onclick = $('continue').onclick = () => closeDialog($('memory-dialog'));
$('close-gift').onclick = () => closeDialog($('gift-dialog'));
$('restart').onclick = () => { closeDialog($('gift-dialog')); travelTo(0); };
document.querySelectorAll('[data-memory]').forEach(b => b.onclick = () => showMemory(b.dataset.memory));
document.querySelector('.memory-tabs').addEventListener('keydown', e => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
  e.preventDefault();
  const next = e.key === 'Home' ? 'hello' : e.key === 'End' ? 'song' : document.querySelector('[data-memory][aria-selected="true"]').dataset.memory === 'hello' ? 'song' : 'hello';
  showMemory(next); $(`tab-${next}`).focus();
});

function travelTo(value) {
  target = THREE.MathUtils.clamp(value, 0, 1);
  started = target > 0;
  document.body.classList.toggle('walking', started);
  if (failed && value > 0) value < .8 ? openMemory() : openGift();
}
$('begin').onclick = () => travelTo(.21);
document.querySelector('.brand').onclick = e => { e.preventDefault(); travelTo(0); };
document.querySelectorAll('[data-stop]').forEach(b => b.onclick = () => travelTo(Number(b.dataset.stop)));
$('back').onclick = () => travelTo(target - .15);
$('forward').onclick = () => travelTo(target + .15);
$('motion').onclick = () => { gentle = !gentle; updateMotion(); };
function updateMotion() {
  document.body.classList.toggle('gentle', gentle);
  $('motion').setAttribute('aria-pressed', String(gentle));
  $('motion').setAttribute('aria-label', gentle ? 'Disable gentle motion mode' : 'Enable gentle motion mode');
}
updateMotion();
window.addEventListener('wheel', e => {
  if (modal || e.target.closest('button')) return;
  e.preventDefault();
  travelTo(target + THREE.MathUtils.clamp(e.deltaY, -150, 150) * .00022);
}, { passive: false });
let touchY = null;
$('world').addEventListener('pointerdown', e => { touchY = e.clientY; $('world').setPointerCapture(e.pointerId); });
$('world').addEventListener('pointermove', e => { if (touchY === null || modal) return; const delta = touchY - e.clientY; touchY = e.clientY; travelTo(target + delta * .0012); });
$('world').addEventListener('pointerup', () => touchY = null);
$('world').addEventListener('pointercancel', () => touchY = null);
window.addEventListener('keydown', e => {
  if (modal || e.target.closest('button,a,input')) return;
  if (['ArrowDown', 'ArrowRight', 'PageDown', ' ', 'ArrowUp', 'ArrowLeft', 'PageUp', 'Home', 'End'].includes(e.key)) {
    e.preventDefault();
    travelTo(e.key === 'Home' ? 0 : e.key === 'End' ? 1 : target + (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key) ? -.08 : .08));
  }
});

// Original, synthesized winter ambience. No third-party recordings or autoplay.
let audioContext, audioGain, soundOn = false, bellTimer;
function chime() {
  if (!audioContext || !soundOn) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  const start = audioContext.currentTime;
  notes.forEach((frequency, i) => {
    const osc = audioContext.createOscillator(), gain = audioContext.createGain();
    osc.type = 'sine'; osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0, start + i * .55);
    gain.gain.linearRampToValueAtTime(.035, start + i * .55 + .02);
    gain.gain.exponentialRampToValueAtTime(.0001, start + i * .55 + 3.8);
    osc.connect(gain); gain.connect(audioGain); osc.start(start + i * .55); osc.stop(start + i * .55 + 4);
  });
}
$('sound').onclick = async () => {
  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      audioGain = audioContext.createGain(); audioGain.gain.value = .3; audioGain.connect(audioContext.destination);
      const buffer = audioContext.createBuffer(1, audioContext.sampleRate * 4, audioContext.sampleRate);
      const channel = buffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < channel.length; i++) { last = (last + (Math.random() * 2 - 1) * .02) / 1.02; channel[i] = last * .14; }
      const wind = audioContext.createBufferSource(); wind.buffer = buffer; wind.loop = true; wind.connect(audioGain); wind.start();
    }
    soundOn = !soundOn;
    if (soundOn) { await audioContext.resume(); chime(); bellTimer = setInterval(chime, 12000); }
    else { clearInterval(bellTimer); await audioContext.suspend(); }
    $('sound').setAttribute('aria-pressed', String(soundOn));
    $('sound').setAttribute('aria-label', soundOn ? 'Turn off winter ambience' : 'Turn on winter ambience');
    document.querySelector('.sound-label').textContent = soundOn ? 'Sound on' : 'Sound off';
  } catch { document.querySelector('.sound-label').textContent = 'Unavailable'; }
};
document.addEventListener('visibilitychange', () => {
  if (!audioContext || !soundOn) return;
  document.hidden ? audioContext.suspend() : audioContext.resume();
});

// Shared textures and geometry keep the village light enough for mobile browsers.
let seed = 1426;
function rand() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
function canvasTexture(draw, w = 512, h = 512) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  return t;
}
function masonryTexture(stone = false) {
  const t = canvasTexture((c, w, h) => {
    c.fillStyle = stone ? '#a89c83' : '#633b36'; c.fillRect(0, 0, w, h);
    const rows = stone ? 8 : 18, cols = stone ? 5 : 8, bh = h / rows, bw = w / cols;
    for (let y = -1; y <= rows; y++) for (let x = -1; x <= cols; x++) {
      const px = x * bw + (y % 2) * bw / 2, py = y * bh, v = rand();
      c.fillStyle = stone ? `hsl(37,${12 + v * 10}%,${48 + v * 18}%)` : `hsl(${6 + v * 9},${30 + v * 10}%,${27 + v * 18}%)`;
      c.beginPath(); c.roundRect(px + 2, py + 2, bw - 4, bh - 4, stone ? 10 : 3); c.fill();
      c.fillStyle = '#ffffff0d'; c.fillRect(px + 4, py + 3, bw - 8, 2);
      c.fillStyle = '#00000016'; c.fillRect(px + 4, py + bh - 5, bw - 8, 2);
    }
    for (let i = 0; i < 14000; i++) { c.fillStyle = rand() > .5 ? '#ffffff09' : '#00000009'; c.fillRect(rand() * w, rand() * h, 1 + rand() * 2, 1); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

async function buildWorld() {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6)); renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  $('world').appendChild(renderer.domElement);
  scene = new THREE.Scene(); scene.fog = new THREE.FogExp2('#b1c7c7', .012);
  camera = new THREE.PerspectiveCamera(innerWidth < 600 ? 65 : 53, innerWidth / innerHeight, .1, 240);
  const world = new THREE.Group(); scene.add(world);
  const hemi = new THREE.HemisphereLight('#e3f1f5', '#7f6d64', 2.5); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#fff0d5', 3.2); sun.position.set(-22, 35, 22); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.left = -35; sun.shadow.camera.right = 35; sun.shadow.camera.top = 45; sun.shadow.camera.bottom = -45; sun.shadow.camera.far = 130; sun.shadow.normalBias = .07; sun.shadow.bias = -.00015;
  sun.target.position.set(0, 0, -20); scene.add(sun, sun.target);
  const eveningLights=[];
  for(const [x,y,z] of [[-3.5,3,-5],[1,3,-25],[-1.8,4,-53]]){const light=new THREE.PointLight('#ffc47b',0,25,2);light.position.set(x,y,z);scene.add(light);eveningLights.push(light);}
  const skyMat = new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{top:{value:new THREE.Color('#659eae')},bottom:{value:new THREE.Color('#f4e9ce')}},vertexShader:`varying vec3 vPosition;void main(){vPosition=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 top;uniform vec3 bottom;varying vec3 vPosition;void main(){float h=normalize(vPosition).y;gl_FragColor=vec4(mix(bottom,top,smoothstep(-.05,.65,h)),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(180, 24, 16), skyMat));
  const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({color, roughness:.85,...extra});
  const snow = mat('#e7eeec'), snowLight = mat('#f9f4e8'), cream = mat('#ddc9a5'), wood = mat('#493327'), trim = mat('#284a40'), red = mat('#913e37'), gold = mat('#be965a',{metalness:.4,roughness:.45}), dark = mat('#243737'), tile = mat('#a3503d'), stone = mat('#ffffff',{map:masonryTexture(true)});
  const windowTexture=canvasTexture((c,w,h)=>{const g=c.createRadialGradient(w*.5,h*.4,5,w*.5,h*.5,w*.65);g.addColorStop(0,'#ffe5a8');g.addColorStop(.6,'#d99d4b');g.addColorStop(1,'#8e572c');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#60472944';c.fillRect(0,h*.8,w,5);c.fillRect(w*.08,h*.5,w*.06,h*.3);c.beginPath();c.ellipse(w*.11,h*.48,w*.08,h*.1,0,0,7);c.fill();c.fillStyle='#fff7c919';for(let i=0;i<9;i++)c.fillRect(i*8,0,3,h);},128,256);
  const glass = mat('#ffffff',{map:windowTexture,emissiveMap:windowTexture,emissive:'#ffc275',emissiveIntensity:.38,roughness:.3});
  const bulbWarm = mat('#fbd9a1',{emissive:'#ffce78',emissiveIntensity:1.5});
  const bulbRed = mat('#c94e3c',{emissive:'#f54425',emissiveIntensity:.5});
  const bulbGreen = mat('#88ad79',{emissive:'#90ce58',emissiveIntensity:.45});
  const pineMat = mat('#28483a'), pineDark = mat('#1d3c32');
  const paleStone = mat('#b4beb7');
  const unitBox = new THREE.BoxGeometry(1,1,1), unitSphere = new THREE.SphereGeometry(1,10,7), cylinder = new THREE.CylinderGeometry(1,1,1,8), cone = new THREE.ConeGeometry(1,1,10);
  const mesh = (geo, material, parent = world) => { const m = new THREE.Mesh(geo,material); parent.add(m); return m; };
  const box = (parent,x,y,z,w,h,d,m) => { const o=mesh(unitBox,m,parent);o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=true;o.receiveShadow=true;return o; };
  const sphere = (parent,x,y,z,sx,sy,sz,m) => {const o=mesh(unitSphere,m,parent);o.position.set(x,y,z);o.scale.set(sx,sy,sz);return o;};
  const pole = (parent,x,y,z,r,h,m) => {const o=mesh(cylinder,m,parent);o.position.set(x,y,z);o.scale.set(r,h,r);o.castShadow=true;return o;};
  function line(parent, points, radius, material) {const curve = new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));return mesh(new THREE.TubeGeometry(curve,Math.max(12,points.length*4),radius,6,false),material,parent);}
  function textSign(parent, words, x,y,z,w,h, background='#24473d', color='#f6e7c5', font='serif') {
    const tex=canvasTexture((c,cw,ch)=>{c.fillStyle=background;c.fillRect(0,0,cw,ch);c.strokeStyle=color;c.lineWidth=3;c.strokeRect(10,10,cw-20,ch-20);c.font=`${font==='serif'?'':'bold '}${words.length>17?34:words.length>12?43:56}px ${font}`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(words,cw/2,ch/2,cw-45);},768,160);
    const m = mat('#ffffff',{map:tex,roughness:.65});const o=mesh(new THREE.PlaneGeometry(w,h),m,parent);o.position.set(x,y,z);return o;
  }
  function garland(parent,x,y,z,w) {
    const pts=[];for(let i=0;i<=20;i++){const a=i/20;pts.push([x-w/2+a*w,y-Math.sin(a*Math.PI)*.25,z]);}
    line(parent,pts,.09,pineMat);
    for(let i=0;i<18;i++){const a=i/17; sphere(parent,x-w/2+a*w,y-Math.sin(a*Math.PI)*.25-.035,z+.07,.045,.055,.045,i%5===0?bulbRed:i%3===0?bulbGreen:bulbWarm);}
  }
  function wreath(parent,x,y,z,size=.45) {
    const o=mesh(new THREE.TorusGeometry(size,.11,7,24),pineMat,parent);o.position.set(x,y,z);
    for(let i=0;i<12;i++){const a=i/12*Math.PI*2;sphere(parent,x+Math.cos(a)*size,y+Math.sin(a)*size,z+.09,.045,.045,.045,i%3?gold:red);}
    const bow1=box(parent,x-.11,y-size+.08,z+.15,.23,.15,.1,red);bow1.rotation.z=-.35;
    const bow2=box(parent,x+.11,y-size+.08,z+.15,.23,.15,.1,red);bow2.rotation.z=.35;
    box(parent,x,y-size-.1,z+.14,.09,.3,.08,red);
  }
  function windowUnit(parent,x,y,z,w=1.3,h=1.8) {
    box(parent,x,y,z,w+.17,h+.17,.15,wood);box(parent,x,y,z+.09,w,h,.08,glass);
    box(parent,x,y,z+.15,.055,h,.05,cream);box(parent,x,y,z+.15,w,.06,.05,cream);
    box(parent,x,y-h/2-.06,z+.14,w+.3,.13,.3,cream);box(parent,x,y-h/2+.02,z+.17,w+.32,.07,.32,snowLight);
  }
  function tree(x,z,h=6) {
    pole(world,x,h*.28,z,h*.045,h*.6,wood);
    for(let i=0;i<4;i++){let y=h*.28+i*h*.16,r=h*.32-i*h*.055;const o=mesh(cone,i%2?pineMat:pineDark);o.position.set(x,y,z);o.scale.set(r,h*.5,r);o.castShadow=true;const cap=mesh(cone,snow);cap.position.set(x,y+h*.075,z);cap.scale.set(r*.87,h*.43,r*.87);}
  }
  function candyCane(x,z,h=3.1,rot=0) {
    const g=new THREE.Group();world.add(g);g.position.set(x,0,z);g.rotation.y=rot;
    const pts=[[0,.05,0],[0,h-.5,0]];for(let i=0;i<=12;i++){let a=Math.PI-i/12*Math.PI;pts.push([.45+Math.cos(a)*.45,h-.5+Math.sin(a)*.45,0]);}pts.push([.9,h-.8,0]);
    const curve=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));const geo=new THREE.TubeGeometry(curve,50,.12,8,false);
    const striped=canvasTexture((c,w,h)=>{c.fillStyle='#f4ead6';c.fillRect(0,0,w,h);c.fillStyle='#a43132';for(let i=-w;i<w*2;i+=110){c.beginPath();c.moveTo(i,0);c.lineTo(i+48,0);c.lineTo(i+150,h);c.lineTo(i+102,h);c.fill();}});
    striped.wrapS=striped.wrapT=THREE.RepeatWrapping;striped.repeat.set(6,1);
    const o=mesh(geo,mat('#ffffff',{map:striped}),g);o.castShadow=true;
    sphere(world,x,.08,z,.38,.16,.36,snowLight);
  }
  function lamp(x,z,h=3.6) {
    pole(world,x,h/2,z,.055,h,dark);pole(world,x,.18,z,.16,.36,dark);
    box(world,x,h-.02,z,.38,.52,.38,glass);
    for(const dx of [-.2,.2])for(const dz of [-.2,.2])pole(world,x+dx,h,z+dz,.025,.6,gold);
    const roof=mesh(new THREE.ConeGeometry(.4,.3,4),dark);roof.rotation.y=Math.PI/4;roof.position.set(x,h+.4,z);
    sphere(world,x,h+.57,z,.055,.07,.055,gold);box(world,x,h-.32,z,.48,.07,.48,dark);
    wreath(world,x,h-1,z+.1,.2);
  }
  function gift(parent,x,y,z,s=.5,color=red) {box(parent,x,y+s/2,z,s,s,s,color);box(parent,x,y+s/2,z,s+.02,s*.12,s+.02,gold);box(parent,x,y+s/2,z,s*.13,s+.025,s+.025,gold);const ring=mesh(new THREE.TorusGeometry(s*.15,s*.035,5,12),gold,parent);ring.rotation.x=Math.PI/2;ring.position.set(x-s*.1,y+s+.04,z);const r2=ring.clone();r2.position.x=x+s*.1;parent.add(r2);}

  // The road is actual curved geometry with repeated cobblestones and raised curbs.
  function roadX(z) {return Math.sin((18-z)*.068)*1.8;}
  const ground=mesh(new THREE.PlaneGeometry(250,250),snow);ground.rotation.x=-Math.PI/2;ground.position.set(0,-.09,-35);ground.receiveShadow=true;
  const roadTex=masonryTexture();roadTex.repeat.set(1.6,24);
  const roadMat=mat('#d3ada0',{map:roadTex,roughness:.92});
  const positions=[],uv=[],indices=[];
  for(let i=0;i<=180;i++){const z=30-i*.6,x=roadX(z);positions.push(x-2.75,.018,z,x+2.75,.018,z);uv.push(0,i/180,1,i/180);if(i<180){const a=i*2;indices.push(a,a+1,a+2,a+1,a+3,a+2);}}
  const roadGeo=new THREE.BufferGeometry();roadGeo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));roadGeo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));roadGeo.setIndex(indices);roadGeo.computeVertexNormals();const road=mesh(roadGeo,roadMat);road.receiveShadow=true;
  for(let z=24;z>-75;z-=1.1){for(const side of [-1,1]){const x=roadX(z)+side*2.94;const o=box(world,x,.055,z,.3,.16,1.05,paleStone);o.rotation.y=-Math.cos((18-z)*.068)*.12;if(rand()>.35)sphere(world,x+side*.22,.08,z,.5+rand()*.3,.13+rand()*.12,.7,snowLight);}}

  // NoHo Diner: long glazing, stone end wall, red tile roof and the original sign.
  const diner=new THREE.Group();world.add(diner);diner.position.set(-7.4,0,-6);diner.rotation.y=Math.PI/2;
  box(diner,0,.09,2.6,10,.18,2,snowLight);box(diner,0,.12,3.55,10,.18,.18,red);
  box(diner,0,1.55,0,9.8,3.1,4.2,cream);box(diner,4.1,1.5,2.15,1.6,3,.2,stone);
  box(diner,-4.92,1.5,0,.1,3,4.2,stone);
  const sideSign=textSign(diner,'NoHo Diner',-4.99,2.2,.3,3.2,.65,'#eee1bd','#913d31');sideSign.rotation.y=-Math.PI/2;
  box(diner,0,2.9,2.3,10.1,.55,.65,cream);box(diner,0,2.71,2.65,10.1,.08,.06,red);
  for(let x=-4.05;x<=2.25;x+=1.55){windowUnit(diner,x,1.5,2.14,1.38,1.9);box(diner,x,.45,2.5,1.2,.4,.42,pineMat);sphere(diner,x,.69,2.5,.68,.1,.25,snow);}
  box(diner,.6,1.22,2.26,1.04,2.44,.2,trim);box(diner,.6,1.42,2.38,.82,1.8,.06,glass);box(diner,.6,1.42,2.43,.045,1.8,.05,cream);sphere(diner,.96,1.05,2.48,.04,.04,.04,gold);box(diner,.6,.22,2.82,1.3,.15,.7,paleStone);
  for(let x=-4.9;x<5;x+=.22){const r=pole(diner,x,3.29,1.12,.15,2.6,tile);r.rotation.x=1.37;const r2=pole(diner,x,3.29,-1.12,.15,2.6,tile);r2.rotation.x=-1.37;}
  const roof1=box(diner,0,3.39,1.05,10.3,.13,2.55,snow);roof1.rotation.x=.2;const roof2=box(diner,0,3.39,-1.05,10.3,.13,2.55,snow);roof2.rotation.x=-.2;
  textSign(diner,'OPEN 24 HRS',3.1,2.96,2.68,3.3,.52,'#963d35','#fff0d8','sans-serif');
  textSign(diner,'NoHo Diner',-2.15,2.98,2.68,3.55,.54,'#eee1bd','#913d31');
  garland(diner,0,2.66,2.72,9.6);wreath(diner,.6,2.1,2.5,.29);
  for(let i=0;i<20;i++){const x=-4.8+i*.5;const icicle=mesh(cone,snowLight,diner);icicle.rotation.z=Math.PI;icicle.position.set(x,2.96,2.45);icicle.scale.set(.04,.15+rand()*.22,.04);}
  // A guitar and a phone sit at the curb where the two of you practiced.
  const guitar=new THREE.Group();diner.add(guitar);guitar.position.set(-.18,.23,3.13);guitar.rotation.z=-.2;
  sphere(guitar,0,.27,0,.22,.28,.07,wood);sphere(guitar,0,.51,0,.18,.19,.065,tile);sphere(guitar,0,.43,.066,.075,.075,.013,dark);box(guitar,0,.88,0,.075,.7,.05,wood);box(guitar,0,1.25,0,.11,.15,.055,tile);box(guitar,0,.25,.08,.12,.04,.02,gold);
  for(let i=0;i<4;i++)box(guitar,-.021+i*.014,.72,.075,.003,.95,.002,cream);
  const phone=box(diner,1.25,.25,3.12,.17,.025,.3,dark);phone.rotation.y=.3;box(diner,1.25,.267,3.12,.14,.004,.25,glass);
  gift(diner,-4.3,.16,2.9,.5);gift(diner,-3.75,.16,3,.35,trim);
  pole(diner,-5.4,2.1,1.9,.06,4.2,trim);box(diner,-5.4,3.8,1.9,2,.85,.15,red);textSign(diner,'NoHo Diner',-5.4,3.8,1.99,1.9,.76,'#e4cd94','#85382d');

  function cottage(x,z,scale,color,name,rotation=0) {
    const g=new THREE.Group();world.add(g);g.position.set(x,0,z);g.rotation.y=rotation;g.scale.setScalar(scale);
    const wall=mat(color);
    box(g,0,2,0,4.4,4,3.6,wall);box(g,0,.25,0,4.6,.5,3.8,stone);
    for(const px of [-2.1,2.1])box(g,px,2.1,1.85,.14,3.8,.14,cream);
    box(g,0,3.12,1.87,4.4,.15,.13,cream);
    const roof=new THREE.ConeGeometry(3.4,2.4,4);const r=mesh(roof,trim,g);r.rotation.y=Math.PI/4;r.position.y=5;
    const cap=mesh(new THREE.ConeGeometry(3.46,2.32,4),snowLight,g);cap.rotation.y=Math.PI/4;cap.position.y=5.12;
    box(g,1.3,5,-.8,.5,2,.55,stone);box(g,1.3,6.04,-.8,.65,.15,.68,snow);
    windowUnit(g,-1.16,1.75,1.85,1.25,1.6);windowUnit(g,1.16,1.75,1.85,1.25,1.6);
    windowUnit(g,0,3.55,1.85,.85,.8);box(g,0,1.15,1.9,.85,2.3,.13,wood);box(g,0,1.55,1.98,.53,.8,.04,glass);wreath(g,0,1.6,2.07,.22);
    textSign(g,name,0,2.9,2.02,3.1,.42);garland(g,0,3.95,1.91,4.5);
    box(g,0,.08,2.6,4.9,.16,1.3,snowLight);gift(g,1.65,.16,2.5,.45);gift(g,1.15,.16,2.5,.32,gold);
    return g;
  }
  cottage(7.7,-2,1.12,'#406559','The Little Record Shop',-.65);
  cottage(-7.6,-23,1.15,'#9a4840','Sweet little moments',.7);
  cottage(8.2,-22,1.32,'#af8163','The Starlight Cinema',-.65);
  cottage(-9.1,-38,1.05,'#496d65','Letters & Wishes',.65);
  cottage(8,-39,1,'#8c4c42','Christmas keepsakes',-.5);
  // The destination remains visible between the roofs along the whole route.
  const shop=cottage(-1.8,-61,2.1,'#7d3635',"SANTA’S WORKSHOP",0);
  const tower=mesh(new THREE.CylinderGeometry(.9,1.4,6,12),trim,shop);tower.position.set(0,6,-.4);tower.castShadow=true;
  const turret=mesh(new THREE.ConeGeometry(1.8,3.3,12),red,shop);turret.position.set(0,10.2,-.4);
  const turretSnow=mesh(new THREE.ConeGeometry(1.7,3.05,12),snowLight,shop);turretSnow.position.set(0,10.42,-.4);
  const topStar=mesh(new THREE.OctahedronGeometry(.42),bulbWarm,shop);topStar.position.set(0,12.2,-.4);topStar.scale.set(.8,1.5,.4);
  windowUnit(shop,0,7.3,.68,.7,1.25);wreath(shop,0,4.6,2.1,.75);
  textSign(shop,'FOR NOEMI',0,1.1,2.02,.8,.25,'#21463c','#ffe1aa');
  for(let i=0;i<9;i++)gift(shop,-2.4+rand()*4.8,0,2.5+rand(),.25+rand()*.4,i%2?trim:red);

  // Landscaping, snowbanks and small lights give the path a changing foreground.
  for(let i=0;i<55;i++){let z=23-rand()*110,side=i%2?1:-1,x=side*(12+rand()*18);tree(x,z,4+rand()*9);}
  for(let i=0;i<45;i++){const side=i%2?1:-1,z=24-rand()*100;sphere(world,roadX(z)+side*(3.7+rand()*3),-.04,z,1+rand()*2,.2+rand()*.5,1+rand()*2,snow);}
  for(let i=0;i<12;i++){const z=15-i*7.2;lamp(roadX(z)+(i%2?1:-1)*3.45,z);}
  for(const [x,z,rot] of [[-4,13,.1],[4.6,10,3],[-3.3,-18,0],[4,-29,3],[-4.2,-46,0],[4.3,-49,3]])candyCane(x,z,3.8,rot);
  for(let i=0;i<10;i++){let x=(i%2?1:-1)*(27+rand()*20),z=-40-rand()*65;const rock=mesh(new THREE.ConeGeometry(13+rand()*8,27+rand()*25,5),paleStone);rock.position.set(x,6,z);rock.rotation.y=rand()*3;const snowPeak=mesh(new THREE.ConeGeometry(9+rand()*4,18,5),snow);snowPeak.position.set(x,22,z);}
  // Strings of lights across the street.
  for(const z of [-14,-34,-51]){
    const points=[];for(let i=0;i<=20;i++){const t=i/20;points.push([-7+14*t,5.7-Math.sin(t*Math.PI)*1.1,z]);}line(world,points,.018,dark);
    for(let i=0;i<25;i++){const t=i/24;sphere(world,-7+14*t,5.6-Math.sin(t*Math.PI)*1.1,z,.055,.08,.055,i%4===0?bulbRed:bulbWarm);}
  }
  // Merge static meshes by material: hundreds of decorations, a small draw-call count.
  world.updateMatrixWorld(true);
  const buckets=new Map();
  world.traverse(o=>{if(!o.isMesh)return;const key=o.material.uuid;if(!buckets.has(key))buckets.set(key,{material:o.material,geometries:[]});const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);buckets.get(key).geometries.push(g);});
  world.clear();
  for(const {material,geometries} of buckets.values()){const geometry=mergeGeometries(geometries,false);if(geometry){const o=mesh(geometry,material);o.castShadow=true;o.receiveShadow=true;}geometries.forEach(g=>g.dispose());}
  // A soft circular snow sprite avoids hard square flakes.
  const flake=canvasTexture((c,w,h)=>{const grad=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);grad.addColorStop(0,'#ffffff');grad.addColorStop(.35,'#ffffffcc');grad.addColorStop(1,'#ffffff00');c.fillStyle=grad;c.fillRect(0,0,w,h);},32,32);
  const snowCount=innerWidth<600?600:1200, snowPositions=new Float32Array(snowCount*3);
  for(let i=0;i<snowCount;i++){snowPositions[i*3]=(rand()-.5)*45;snowPositions[i*3+1]=rand()*20;snowPositions[i*3+2]=25-rand()*100;}
  const snowGeo=new THREE.BufferGeometry();snowGeo.setAttribute('position',new THREE.BufferAttribute(snowPositions,3));
  const flakes=new THREE.Points(snowGeo,new THREE.PointsMaterial({color:'#fff5e7',map:flake,size:.105,transparent:true,opacity:.72,depthWrite:false}));scene.add(flakes);
  const starsGeo=new THREE.BufferGeometry(),starPositions=[];
  for(let i=0;i<350;i++){const a=rand()*Math.PI*2,y=.15+rand()*.85,r=130;starPositions.push(Math.cos(a)*r*Math.sqrt(1-y*y),y*r,Math.sin(a)*r*Math.sqrt(1-y*y));}
  starsGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPositions,3));
  const stars=new THREE.Points(starsGeo,new THREE.PointsMaterial({color:'#fef0ca',map:flake,size:.55,transparent:true,opacity:0,depthWrite:false,fog:false}));scene.add(stars);
  const clock=new THREE.Clock(), temp=new THREE.Vector3();
  const dayTop=new THREE.Color('#659eae'), sunsetTop=new THREE.Color('#786f98'), nightTop=new THREE.Color('#071b35');
  const dayBottom=new THREE.Color('#f4e9ce'), sunsetBottom=new THREE.Color('#e6a282'), nightBottom=new THREE.Color('#244557');
  const warmSun=new THREE.Color('#fff0d5'), eveningSun=new THREE.Color('#f2a277'), moonSun=new THREE.Color('#a6c8f2');
  function projectPin(element, point, visible) {
    temp.copy(point).project(camera);
    const x=(temp.x*.5+.5)*innerWidth,y=(-temp.y*.5+.5)*innerHeight;
    const onScreen=visible&&temp.z<1&&x>45&&x<innerWidth-45&&y>100&&y<innerHeight-160;
    element.hidden=!onScreen;
    if(onScreen){element.style.left=`${THREE.MathUtils.clamp(x,100,innerWidth-100)}px`;element.style.top=`${y}px`;}
  }
  const dinerPin=new THREE.Vector3(-4.1,1.9,-5.2),workshopPin=new THREE.Vector3(-1.8,4.6,-56.7);
  let frames=0,totalFrameTime=0,qualityAdjusted=false;
  function animate() {
    requestAnimationFrame(animate);
    if(document.hidden)return;
    const dt=Math.min(clock.getDelta(),.2),elapsed=clock.elapsedTime;
    if(!modal)progress=gentle?target:THREE.MathUtils.damp(progress,target,2.7,dt);
    if(Math.abs(progress-target)<.00005)progress=target;
    if(target===0&&progress<.005){started=false;document.body.classList.remove('walking');}
    const z=18-progress*62,x=roadX(z);
    camera.position.set(x,2.35,z);
    const lookZ=z-12,lookX=roadX(lookZ)-Math.sin(Math.min(progress/.6,1)*Math.PI)*.9;
    const dinerGaze=Math.exp(-Math.pow((progress-.21)/.085,2))*.85;
    camera.lookAt(THREE.MathUtils.lerp(lookX,-4.8,dinerGaze),2.5,THREE.MathUtils.lerp(lookZ,-6,dinerGaze));
    const dusk=THREE.MathUtils.smoothstep(progress,.05,.7),night=THREE.MathUtils.smoothstep(progress,.6,1);
    skyMat.uniforms.top.value.copy(dayTop).lerp(sunsetTop,dusk).lerp(nightTop,night);
    skyMat.uniforms.bottom.value.copy(dayBottom).lerp(sunsetBottom,dusk).lerp(nightBottom,night);
    scene.fog.color.copy(skyMat.uniforms.bottom.value);hemi.intensity=2.5-1.3*progress;hemi.color.set('#e3f1f5').lerp(new THREE.Color('#567dac'),night);
    sun.color.copy(warmSun).lerp(eveningSun,dusk).lerp(moonSun,night);sun.intensity=3.2-2.5*progress;
    eveningLights.forEach(light=>light.intensity=night*45);
    sun.position.set(-22,35-progress*22,22);glass.emissiveIntensity=.38+progress*1.6;bulbWarm.emissiveIntensity=1.2+progress*2;bulbRed.emissiveIntensity=.5+progress;stars.material.opacity=night*.85;
    if(!gentle&&!modal){for(let i=0;i<snowCount;i++){snowPositions[i*3+1]-=dt*(.3+(i%7)*.08);snowPositions[i*3]+=Math.sin(elapsed*.3+i)*dt*.055;if(snowPositions[i*3+1]<0)snowPositions[i*3+1]=20;}snowGeo.attributes.position.needsUpdate=true;}
    projectPin($('memory-pin'),dinerPin,started&&progress>.08&&progress<.48);
    projectPin($('workshop-pin'),workshopPin,progress>.72);
    $('rail-fill').style.width=`${progress*100}%`;
    $('time-label').textContent=progress<.3?'A winter afternoon':progress<.65?'The golden hours':progress<.88?'A little after sunset':'A Christmas kind of night';
    $('sun-icon').textContent=progress<.65?'☀':'☾';
    const chapter=progress<.55?0:progress<.85?1:2;
    $('chapter-number').textContent=['CHAPTER 01 · JANUARY 2026','A LITTLE FURTHER ALONG','THE CHRISTMASES STILL TO COME'][chapter];
    $('chapter-title').textContent=['Where our paths met.','Every turn led to you.','Our story keeps going.'][chapter];
    $('travel-caption').textContent=progress>.98?'A gift is waiting at the workshop':progress>.15&&progress<.3?'A song, a curb, a beginning.':'Follow the red-brick road';
    document.querySelectorAll('[data-stop]').forEach((b,i)=>b.classList.toggle('active',i===(progress<.15?0:progress<.8?1:2)));
    renderer.render(scene,camera);
    frames++;totalFrameTime+=dt;
    if(!qualityAdjusted&&frames===60){qualityAdjusted=true;if(totalFrameTime/frames>.032){renderer.setPixelRatio(1);sun.shadow.mapSize.set(1024,1024);sun.shadow.map?.dispose();sun.shadow.map=null;}}
    window.__journey={progress,target,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,gentle};
  }
  window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.fov=innerWidth<600?65:53;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;$('fallback').hidden=false;});
  renderer.domElement.addEventListener('webglcontextrestored',()=>{failed=false;$('fallback').hidden=true;});
  animate();
}
buildWorld().then(()=>{$('loading').classList.add('done');}).catch(error=>{console.error(error);failed=true;$('loading').classList.add('done');$('fallback').hidden=false;$('memory-pin').hidden=true;});
