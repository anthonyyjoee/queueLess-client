const initialState = { loadingHome: true, loadingCast: true}
function loadingReducer(state = initialState, action) {
  switch (action.type) {
    case 'loading/home':
      return {...state, loadingHome: action.payload}
    case 'loading/cast':
      return {...state, loadingCast: action.payload}
    default:
      return state
  }
}

export default loadingReducer