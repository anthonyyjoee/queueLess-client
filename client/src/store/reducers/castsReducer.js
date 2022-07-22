const initialState = { casts: [] }
function castReducer(state = initialState, action) {
  switch (action.type) {
    case 'casts/fetch':
      return {  ...state, casts: action.payload }
    default:
      return state
  }
}

export default castReducer