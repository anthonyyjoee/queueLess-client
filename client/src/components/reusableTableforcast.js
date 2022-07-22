import {useNavigate} from 'react-router-dom'
import swal from 'sweetalert'
import { DeleteCast } from '../store/actions'
import { useDispatch} from 'react-redux'

export default function ReusableTableForCast ({cast}) {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const goToEditCast = (id) => {
        navigate(`/casts/edit/${id}`)
    }
    const deleteCast = (id) => {
        dispatch(DeleteCast(id))
    }
    return (
        <tr>
            <td>
                <img src={cast.profilePict} alt="" width="120" height="160" style={{padding:"0"}}/>
            </td>
            <td>{cast.name}</td>
            <td>{cast.Movie.title}</td>
            <td>
                <button style={{marginRight:"10px"}} className="btn btn-primary" onClick={() => goToEditCast(cast.id)}>Edit</button>
                <button className="btn btn-danger"  onClick={() => deleteCast(cast.id)}>Delete</button>
            </td>
        </tr>
    )
}