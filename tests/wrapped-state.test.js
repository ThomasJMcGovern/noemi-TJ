import test from 'node:test';
import assert from 'node:assert/strict';
import { initialState, transition, chapterProgress } from '../lib/wrapped-state.ts';
import { existsSync } from 'node:fs';
test('the three samples reveal in order and preserve discoveries when revisiting',()=>{
 let s=initialState();assert.equal(chapterProgress(s,0),0);
 s=transition(s,{type:'UNWRAP'});s=transition(s,{type:'NAVIGATE',chapter:1});s=transition(s,{type:'REVEAL'});s=transition(s,{type:'NAVIGATE',chapter:2});
 for(let i=0;i<3;i++)s=transition(s,{type:'LIGHT',index:i});
 assert.equal(s.hearts,3);assert.equal(chapterProgress(s,2),1);
 s=transition(s,{type:'NAVIGATE',chapter:1});assert.equal(s.revealed,true);
 s=transition(s,{type:'NAVIGATE',chapter:0});assert.equal(s.unwrapped,true);
 assert.deepEqual(transition(s,{type:'RESTART'}),initialState());
});
test('out-of-order and duplicate heart clicks cannot skip or overrun the reveal',()=>{
 let s=initialState();assert.equal(transition(s,{type:'LIGHT',index:2}).hearts,0);
 s=transition(s,{type:'LIGHT',index:0});assert.equal(transition(s,{type:'LIGHT',index:0}).hearts,1);
 s=transition(s,{type:'LIGHT',index:1});s=transition(s,{type:'LIGHT',index:2});
 assert.equal(transition(s,{type:'LIGHT',index:3}).hearts,3);
});
test('chapter navigation remains bounded and artwork is bundled locally',()=>{
 assert.equal(transition(initialState(),{type:'NAVIGATE',chapter:-1}).chapter,0);
 assert.equal(transition(initialState(),{type:'NAVIGATE',chapter:99}).chapter,2);
 assert.equal(transition(initialState(),{type:'NAVIGATE',chapter:NaN}).chapter,0);
 for(const f of ['north-pole','christmas-stickers','heart-road','anakin'])assert.ok(existsSync(`public/wrapped/${f}.webp`));
});
