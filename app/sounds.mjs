import durations from './soundDurations.json' with { type: 'json' };
export const SOUND_COUNTS = { short: 12, long: 19 };
export const soundIds = Object.entries(SOUND_COUNTS).flatMap(([kind,count]) => Array.from({length:count},(_,i)=>`${kind}/${String(i+1).padStart(2,'0')}`));
export function chooseUnplayedSound(kind, played, reserved, allowOtherGroup = true, random = Math.random) {
  const used = new Set([...played, ...reserved]);
  let candidates = soundIds.filter(id => id.startsWith(kind + '/') && !used.has(id));
  if (!candidates.length && allowOtherGroup) candidates = soundIds.filter(id => !used.has(id));
  if (!candidates.length) return null;
  return candidates[Math.floor(random() * candidates.length)];
}
export function planIntroSounds(teams, played, random = Math.random) {
  const used = new Set(played);const introSounds = {}, revealDurations = {};
  for (const team of teams) {
    if (used.size === soundIds.length) used.clear();
    const id = chooseUnplayedSound('short', used, [], true, random);
    if (!id) throw new Error('Could not select an introduction sound');
    used.add(id);introSounds[team.id] = id;revealDurations[team.id] = Math.max(4, (durations[id] || 4) + .3);
  }
  return { introSounds, revealDurations };
}
