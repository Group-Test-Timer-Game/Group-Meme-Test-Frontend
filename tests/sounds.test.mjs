import test from 'node:test';
import assert from 'node:assert/strict';
import { chooseUnplayedSound, soundIds } from '../app/sounds.mjs';
test('never repeats a played or queued clip within a collection', () => {
 const played=[], reserved=[];
 while (reserved.length < soundIds.length) { const id=chooseUnplayedSound('short',played,reserved,true,()=>0); assert.ok(id); assert.ok(!reserved.includes(id)); reserved.push(id); }
 assert.equal(new Set(reserved).size,soundIds.length);assert.equal(chooseUnplayedSound('short',played,reserved,true,()=>0),null);
});
test('can keep the original duration group when it is exhausted',()=>{
 const played=soundIds.filter(id=>id.startsWith('short/'));
 assert.equal(chooseUnplayedSound('short',played,[],false,()=>0),null);
 assert.ok(chooseUnplayedSound('short',played,[],true,()=>0).startsWith('long/'));
});
test('introduction uses unplayed longer clips when shorts are exhausted', async()=>{
 const {planIntroSounds}=await import('../app/sounds.mjs');const played=soundIds.filter(id=>id.startsWith('short/'));const plan=planIntroSounds([{id:'a'},{id:'b'}],played,()=>0);assert.ok(plan.introSounds.a.startsWith('long/'));assert.notEqual(plan.introSounds.a,plan.introSounds.b);assert.ok(plan.revealDurations.a>=4);
});

test('removed Singam BGM is never selected',()=>{assert.equal(soundIds.includes('long/08'),false);assert.equal(soundIds.length,30)});
