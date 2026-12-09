import test from 'node:test';
import assert from 'node:assert/strict';
import { createTimeline, teamTiming, currentReveal } from '../app/timing.mjs';
test('staggered teams receive the full challenge and equal turns', () => {
 const teams=[{id:'a'},{id:'b'}]; const timeline=createTimeline(teams,1800);
 const s={duration:1800,...timeline,schedules:{a:['a1','a2','a1','a2'],b:['b1','b2','b1','b2']}};
 assert.equal(s.totalDuration,1804);assert.equal(currentReveal(s,0),'a');assert.equal(currentReveal(s,4),'b');
 assert.equal(teamTiming(s,'b',3).started,false);assert.equal(teamTiming(s,'b',4).left,450);
 assert.equal(teamTiming(s,'a',450).studentId,'a2');assert.equal(teamTiming(s,'b',450).studentId,'b1');
 assert.equal(teamTiming(s,'b',454).studentId,'b2');assert.equal(teamTiming(s,'a',1800).finished,true);
 assert.equal(teamTiming(s,'b',1800).finished,false);assert.equal(teamTiming(s,'b',1804).finished,true);
});
test('existing sessions without offsets retain their timing',()=>{const s={duration:60,schedules:{a:['one','two']}};assert.equal(teamTiming(s,'a',30).studentId,'two');assert.equal(currentReveal(s,0),null)});
