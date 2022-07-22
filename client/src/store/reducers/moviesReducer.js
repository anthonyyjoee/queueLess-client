const initialState = { movies: [], moviesforedit: [] }
function moviesReducer(state = initialState, action) {
  switch (action.type) {
    case 'movies/fetch':
      return { ...state, movies: action.payload}
    case 'movies/fetchforedit':
      return { ...state, moviesforedit: action.payload}
    default:
      return state
  }
}

export default moviesReducer