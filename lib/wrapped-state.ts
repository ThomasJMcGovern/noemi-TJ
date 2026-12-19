export type Chapter = 'opening' | 'anakin' | 'kiss';
export type Beat = { id: string; chapter: Chapter; durationMs: number; announcement: string };
export const beats: readonly Beat[] = [
  { id: 'year', chapter: 'opening', durationMs: 6000, announcement: '2026. Noemi and TJ. Our year, wrapped.' },
  { id: 'dedication', chapter: 'opening', durationMs: 6000, announcement: 'Noemi, this one’s for you. A few moments from our beginning. Love, TJ.' },
  { id: 'song', chapter: 'anakin', durationMs: 6000, announcement: 'Outside NoHo Diner, January 22. We were practicing Losing My Religion.' },
  { id: 'pack', chapter: 'anakin', durationMs: 6000, announcement: 'Then I saw your screensaver.' },
  { id: 'card', chapter: 'anakin', durationMs: 7000, announcement: 'Anakin Skywalker. People said I looked like him. I figured I had a chance.' },
  { id: 'nine', chapter: 'kiss', durationMs: 5000, announcement: 'Nine days after we met.' },
  { id: 'club', chapter: 'kiss', durationMs: 5000, announcement: 'We were talking alone at the club.' },
  { id: 'moment', chapter: 'kiss', durationMs: 5000, announcement: 'It went quiet for a second. And I kissed you.' },
  { id: 'payoff', chapter: 'kiss', durationMs: 8000, announcement: 'January 24, 2026. From then, it felt electric. I knew I wanted you to be my girlfriend.' },
];
export const chapters: readonly { id: Chapter; label: string; start: number }[] = [
  { id: 'opening', label: 'For you', start: 0 }, { id: 'anakin', label: 'The screensaver', start: 2 }, { id: 'kiss', label: 'Our first kiss', start: 5 },
];
export type PlaybackState = { beatIndex: number; elapsedMs: number; status: 'idle' | 'playing' | 'paused' | 'ended' };
export type PlaybackAction = { type: 'PLAY' | 'PAUSE' | 'REPLAY' } | { type: 'SEEK'; index: number } | { type: 'TICK'; deltaMs: number };
export function initialState(): PlaybackState { return { beatIndex: 0, elapsedMs: 0, status: 'idle' }; }
export function transition(state: PlaybackState, action: PlaybackAction): PlaybackState {
  if (action.type === 'REPLAY') return { ...initialState(), status: 'playing' };
  if (action.type === 'PLAY') return state.status === 'ended' ? transition(state, { type: 'REPLAY' }) : { ...state, status: 'playing' };
  if (action.type === 'PAUSE') return state.status === 'playing' ? { ...state, status: 'paused' } : state;
  if (action.type === 'SEEK') {
    if (!Number.isFinite(action.index)) return state;
    return { beatIndex: Math.max(0, Math.min(beats.length - 1, Math.trunc(action.index))), elapsedMs: 0, status: state.status === 'playing' ? 'playing' : 'paused' };
  }
  if (action.type !== 'TICK') return state;
  if (state.status !== 'playing' || !Number.isFinite(action.deltaMs) || action.deltaMs <= 0) return state;
  let elapsedMs = state.elapsedMs + action.deltaMs, beatIndex = state.beatIndex;
  while (elapsedMs >= beats[beatIndex].durationMs) {
    if (beatIndex === beats.length - 1) return { beatIndex, elapsedMs: beats[beatIndex].durationMs, status: 'ended' };
    elapsedMs -= beats[beatIndex++].durationMs;
  }
  return { ...state, beatIndex, elapsedMs };
}
export function chapterProgress(state: PlaybackState, chapter: Chapter): number {
  let total = 0, elapsed = 0;
  beats.forEach((beat, i) => { if (beat.chapter === chapter) { total += beat.durationMs; elapsed += i < state.beatIndex ? beat.durationMs : i === state.beatIndex ? state.elapsedMs : 0; } });
  return elapsed / total;
}
export function shouldTick(state: PlaybackState, hidden: boolean, overlayOpen: boolean) { return state.status === 'playing' && !hidden && !overlayOpen; }
export const clamp = (n: number) => Math.max(0, Math.min(1, n));
export const easeOut = (n: number) => 1 - Math.pow(1 - clamp(n), 3);
