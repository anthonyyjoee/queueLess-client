import { CAST_FETCH_SUCCESS, MOVIE_FETCH_SUCCESS, MOVIE_FETCH_SUCCESS_FOR_EDIT_ATHOME, MOVIE_FETCH_SUCCESS_FOR_EDIT, LOADING_FOR_HOME, LOADING_FOR_CAST  } from "./actionType"
import swal from 'sweetalert'

export const FetchMovie = () => {

    return (dispatch) => {
        fetch('https://movieschallengeweekone.herokuapp.com/movies' , {
            headers: {
                access_token: localStorage.getItem('access_token')
            }
        })
            .then((resp) => {
                if (!resp.ok) { 
                    throw (resp)
                } 
                return resp.json()
            })
            .then ((datas) => {
                dispatch(FetchMovieSuccess(datas.data))
            }) 
            .catch((err) => {
                return err.json().then(function(text) {
                    swal(text.error.message);
                });
            })
            .finally(() => {
                dispatch(SetLoadingHome(false))
            })
    }
}

export const FetchCast = () => {
    return (dispatch) => {
        fetch('https://movieschallengeweekone.herokuapp.com/casts' , {
            headers: {
                access_token: localStorage.getItem('access_token')
            }
        })
            .then((resp) => {
                if (!resp.ok) { 
                    throw (resp)
                } 
                return resp.json()
            })
            .then ((datas) => {
                dispatch(FetchCastSuccess(datas.data))
            }) 
            .catch((err) => {
                return err.json().then(function(text) {
                    swal(text.error.message);
                });
            })
            .finally(() => {
                dispatch(SetLoadingCast(false))
            })
    }
}

export const DeleteMovie = (id) => {
    return (dispatch) => {
        fetch(`https://movieschallengeweekone.herokuapp.com/movies/${id}`, {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              access_token: localStorage.getItem('access_token')
            },
          })
            .then((resp) => {
                if (!resp.ok) {
                    throw (resp)
                }
                return resp.json()
            })
            .then ((respData) => {
                swal('Movie deleted')
                dispatch(FetchMovie())
            })
            .catch((response) => {
              return response.json().then(function(text) {
                console.log(text.error.message);
              });
            })

    }
}

export const DeleteCast = (id) => {
    return (dispatch) => {
        fetch(`https://movieschallengeweekone.herokuapp.com/casts/${id}`, {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              access_token: localStorage.getItem('access_token')
            },
          })
            .then((resp) => {
                if (!resp.ok) {
                    throw (resp)
                }
                return resp.json()
            })
            .then ((respData) => {
                swal('success delete')
                dispatch(FetchCast())
            })
            .catch((response) => {
              return response.json().then(function(text) {
                console.log(text.error.message);
              });
            })
    }
}

export const SetLoadingCast = (payload) => {
    return {
        type: LOADING_FOR_CAST,
        payload,
    }
}

export const SetLoadingHome = (payload) => {
    return {
        type: LOADING_FOR_HOME,
        payload,
    }
}

export const FetchMovieSuccess = (payload) => {
    return {
        type: MOVIE_FETCH_SUCCESS,
        payload,
    }
}

export const FetchCastSuccess = (payload) => {
    return {
        type: CAST_FETCH_SUCCESS,
        payload,
    }
}

export const FetchMoviesSuccessForEdit = (payload) => {
    return {
        type: MOVIE_FETCH_SUCCESS_FOR_EDIT,
        payload,
    }
}