export const SOUND_COUNTS = { short: 12, long: 19 };
export const soundIds = Object.entries(SOUND_COUNTS).flatMap(([kind,count]) => Array.from({length:count},(_,i)=>`${kind}/${String(i+1).padStart(2,'0')}`));
export function chooseUnplayedSound(kind, played, reserved, allowOtherGroup = true, random = Math.random) {
  const used = new Set([...played, ...reserved]);
  let candidates = soundIds.filter(id => id.startsWith(kind + '/') && !used.has(id));
  if (!candidates.length && allowOtherGroup) candidates = soundIds.filter(id => !used.has(id));
  if (!candidates.length) return null;
  return candidates[Math.floor(random() * candidates.length)];
}
