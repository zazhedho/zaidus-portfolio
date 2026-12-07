export const initialInteraction = { focusId: null, panelId: null }
export function interactionReducer(state, action) {
  switch (action.type) {
    case 'focus': return state.focusId === action.zoneId ? state : { ...state, focusId: action.zoneId }
    case 'activate': return state.focusId ? { ...state, panelId: state.focusId } : state
    case 'close': return state.panelId === null ? state : { ...state, panelId: null }
    case 'jump': return { focusId: action.zoneId, panelId: action.zoneId }
    default: return state
  }
}
export const inputEnabled = (state) => state.panelId === null
