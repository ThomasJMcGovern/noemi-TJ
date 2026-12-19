export type Chapter = 0 | 1 | 2;
export type WrappedState = { chapter: Chapter; unwrapped: boolean; revealed: boolean; hearts: number };
export type WrappedAction = { type: 'UNWRAP' } | { type: 'REVEAL' } | { type: 'LIGHT'; index: number } | { type: 'NAVIGATE'; chapter: number } | { type: 'RESTART' };
export function initialState(): WrappedState { return { chapter: 0, unwrapped: false, revealed: false, hearts: 0 }; }
export function transition(state: WrappedState, action: WrappedAction): WrappedState {
  switch (action.type) {
    case 'UNWRAP': return { ...state, unwrapped: true };
    case 'REVEAL': return { ...state, revealed: true };
    case 'LIGHT': return action.index === state.hearts && state.hearts < 3 ? { ...state, hearts: state.hearts + 1 } : state;
    case 'NAVIGATE': return { ...state, chapter: Math.max(0, Math.min(2, Number.isFinite(action.chapter) ? Math.trunc(action.chapter) : state.chapter)) as Chapter };
    case 'RESTART': return initialState();
  }
}
export function chapterProgress(state: WrappedState, index: number) { return index === 0 ? (state.unwrapped ? 1 : 0) : index === 1 ? (state.revealed ? 1 : 0) : state.hearts / 3; }
export const kissLines = ['We were talking alone at the club.', 'Then it went quiet for a second.', 'And I kissed you.'];
