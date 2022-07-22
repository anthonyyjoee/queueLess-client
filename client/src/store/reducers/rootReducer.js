import loadingReducer from './loadingReducer'
import castReducer from './castsReducer'
import moviesReducer from './moviesReducer'
import { combineReducers } from 'redux'

const rootReducer = combineReducers({
  loading: loadingReducer,
  cast: castReducer,
  movies: moviesReducer
})

export default rootReducer