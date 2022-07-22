import {useNavigate} from 'react-router-dom'
import { useSelector, useDispatch} from 'react-redux'
import { DeleteMovie } from '../store/actions'
import swal from 'sweetalert'

export default function ResuableTable ({movie}) {
    const navigate = useNavigate()    
    const dispatch = useDispatch()
    const deleteMovie = (id) => {
        dispatch(DeleteMovie(id))
    }
    const goToEdit = (id) => {
        navigate(`/edit/${id}`)
    }

    return (
        <tr>
            <td style={{padding:"10px"}}>{movie.title}</td>
            <td>
                <img src={movie.imgUrl} alt="" width="120" height="180" style={{padding:"0"}}/>
            </td>
            <td style={{textAlign:"justify"}}>{movie.synopsis}</td>
            <td> { movie.Casts.length > 0 ?  movie.Casts.map(el => movie.Casts.indexOf(el) == movie.Casts.length-1 ? el.name : el.name + ', ') : '-'}</td>
            <td style={{textAlign:"center"}}>{movie.rating}</td>
            <td>{movie.User.email}</td>
            <td>{movie.Genre.name}</td>
            <td >
                <a href={movie.trailerUrl} target="blank">
                    <button className="btn btn-secondary" >Trailer</button>
                </a>
            </td>
            <td>
                <button style={{marginRight:"10px"}} className="btn btn-primary" onClick={() => goToEdit(movie.id)}>Edit</button>
                <button className="btn btn-danger" onClick={() => deleteMovie(movie.id)}>Delete</button>
            </td>
        </tr>
    )
}