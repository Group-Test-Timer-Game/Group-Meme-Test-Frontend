export const REVEAL_SECONDS = 4;
export function createTimeline(teams, duration) {
  const offsets = Object.fromEntries(teams.map((team, index) => [team.id, index * REVEAL_SECONDS]));
  return { offsets, totalDuration: duration + Math.max(0, teams.length - 1) * REVEAL_SECONDS };
}
export function teamTiming(session, teamId, elapsed) {
  const schedule = session.schedules?.[teamId] || [];
  if (!schedule.length) return null;
  const offset = session.offsets?.[teamId] ?? 0;
  const started = elapsed >= offset;
  const localElapsed = Math.max(0, Math.min(session.duration, elapsed - offset));
  const finished = started && localElapsed >= session.duration;
  const slot = session.duration / schedule.length;
  const turn = Math.min(schedule.length - 1, Math.floor(localElapsed / slot));
  const left = started ? Math.max(0, Math.min(slot, (turn + 1) * slot - localElapsed)) : slot;
  return { offset, started, finished, localElapsed, slot, turn, left, studentId: schedule[turn], nextId: schedule[turn + 1] };
}
export function currentReveal(session, elapsed) {
  if (!session.offsets) return null;
  const entries = Object.entries(session.offsets).sort((a,b) => a[1] - b[1]);
  const current = [...entries].reverse().find(([, offset]) => elapsed >= offset && elapsed < offset + REVEAL_SECONDS);
  return current?.[0] ?? null;
}
