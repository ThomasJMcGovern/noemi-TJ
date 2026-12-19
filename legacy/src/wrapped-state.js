export function initialState() { return { chapter: 0, unwrapped: false, revealed: false, hearts: 0 }; }
export function transition(state, action) {
  switch (action.type) {
    case 'UNWRAP': return { ...state, unwrapped: true };
    case 'REVEAL': return { ...state, revealed: true };
    case 'LIGHT': return action.index === state.hearts && state.hearts < 3 ? { ...state, hearts: state.hearts + 1 } : state;
    case 'NAVIGATE': return { ...state, chapter: Math.max(0, Math.min(2, Number.isFinite(action.chapter) ? Math.trunc(action.chapter) : state.chapter)) };
    case 'RESTART': return initialState();
    default: return state;
  }
}
export function chapterProgress(state, index) { return index === 0 ? (state.unwrapped ? 1 : .12) : index === 1 ? (state.revealed ? 1 : 0) : state.hearts / 3; }
export const kissLines = ['Some moments you feel all over again.', 'We were talking alone at the club.', 'Then it went quiet for a second.', 'And I kissed you.'];
