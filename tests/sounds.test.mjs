import test from 'node:test';
import assert from 'node:assert/strict';
import { chooseUnplayedSound, soundIds } from '../app/sounds.mjs';
test('never repeats a played or queued clip within a collection', () => {
 const played=[], reserved=[];
 while (reserved.length < 31) { const id=chooseUnplayedSound('short',played,reserved,true,()=>0); assert.ok(id); assert.ok(!reserved.includes(id)); reserved.push(id); }
 assert.equal(new Set(reserved).size,31);assert.equal(chooseUnplayedSound('short',played,reserved,true,()=>0),null);
});
test('can keep the original duration group when it is exhausted',()=>{
 const played=soundIds.filter(id=>id.startsWith('short/'));
 assert.equal(chooseUnplayedSound('short',played,[],false,()=>0),null);
 assert.ok(chooseUnplayedSound('short',played,[],true,()=>0).startsWith('long/'));
});
