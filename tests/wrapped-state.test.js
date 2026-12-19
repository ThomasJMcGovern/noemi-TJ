import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { beats, chapters, initialState, transition, chapterProgress, shouldTick } from '../lib/wrapped-state.ts';
const play=()=>transition(initialState(),{type:'PLAY'});

test('all nine beats autoplay for exactly 54 seconds and stop on the last frame',()=>{
 assert.equal(beats.length,9);
 assert.equal(beats.reduce((total,b)=>total+b.durationMs,0),54000);
 let s=play();
 for(let i=0;i<beats.length;i++) {
  assert.equal(s.beatIndex,i);
  s=transition(s,{type:'TICK',deltaMs:beats[i].durationMs});
 }
 assert.equal(s.status,'ended');assert.equal(s.beatIndex,8);assert.equal(s.elapsedMs,8000);
 assert.deepEqual(transition(s,{type:'TICK',deltaMs:100000}),s);
 assert.deepEqual(chapters.map(c=>chapterProgress(s,c.id)),[1,1,1]);
});
test('pause freezes exact elapsed time and resume continues from the same point',()=>{
 let s=transition(play(),{type:'TICK',deltaMs:2456});
 s=transition(s,{type:'PAUSE'});
 assert.equal(s.elapsedMs,2456);
 assert.deepEqual(transition(s,{type:'TICK',deltaMs:10000}),s);
 s=transition(s,{type:'PLAY'});s=transition(s,{type:'TICK',deltaMs:100});
 assert.equal(s.elapsedMs,2556);
});
test('frame overflow carries into the next beat and chapter progress uses duration',()=>{
 let s=transition(play(),{type:'TICK',deltaMs:6500});
 assert.equal(s.beatIndex,1);assert.equal(s.elapsedMs,500);
 assert.equal(chapterProgress(s,'opening'),6500/12000);
 s=transition(s,{type:'TICK',deltaMs:6000});
 assert.equal(s.beatIndex,2);assert.equal(s.elapsedMs,500);
 assert.equal(chapterProgress(s,'opening'),1);assert.equal(chapterProgress(s,'anakin'),500/19000);
});
test('skip and back reset the destination clock while preserving manual pause',()=>{
 let s=transition(play(),{type:'TICK',deltaMs:17000});
 s=transition(s,{type:'SEEK',index:5});assert.equal(s.status,'playing');assert.equal(s.elapsedMs,0);
 s=transition(s,{type:'PAUSE'});s=transition(s,{type:'SEEK',index:4});
 assert.equal(s.status,'paused');assert.equal(s.elapsedMs,0);
 assert.equal(transition(s,{type:'SEEK',index:-1}).beatIndex,0);
 assert.equal(transition(s,{type:'SEEK',index:99}).beatIndex,8);
 assert.deepEqual(transition(s,{type:'SEEK',index:NaN}),s);
});
test('background and overlay suspension never overwrite manual playback intent',()=>{
 const active=play(),paused=transition(active,{type:'PAUSE'});
 assert.equal(shouldTick(active,true,false),false);
 assert.equal(shouldTick(active,false,true),false);
 assert.equal(shouldTick(active,true,true),false);
 assert.equal(shouldTick(active,false,false),true);
 assert.equal(shouldTick(paused,false,false),false);
 assert.equal(shouldTick(initialState(),false,false),false);
});
test('replay resets the entire sequence and chapter links enter the requested beat paused',()=>{
 const ended=transition(play(),{type:'TICK',deltaMs:54000});
 assert.deepEqual(transition(ended,{type:'REPLAY'}),play());
 assert.deepEqual(transition(ended,{type:'PLAY'}),play());
 for(const chapter of chapters){const s=transition(initialState(),{type:'SEEK',index:chapter.start});assert.equal(beats[s.beatIndex].chapter,chapter.id);assert.equal(s.status,'paused');}
});
test('invalid ticks cannot corrupt playback and existing artwork and source license are bundled',()=>{
 const s=play();for(const deltaMs of [0,-1,NaN,Infinity])assert.deepEqual(transition(s,{type:'TICK',deltaMs}),s);
 for(const f of ['north-pole','christmas-stickers','heart-road','anakin'])assert.ok(existsSync(`public/wrapped/${f}.webp`));
 assert.ok(existsSync('public/wrapped/BUTTER-LICENSE.txt'));
});
