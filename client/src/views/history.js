import Navbar from '../components/navbar'
import ResuableTable from '../components/reusableTable'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch} from 'react-redux'
import { useEffect, useState } from 'react'
import { FetchMovie } from '../store/actions'
import swal from 'sweetalert'
import Navbar2 from '../components/navbar2'

export default function Home() {
    const dispatch = useDispatch()
    const movies = useSelector((state) => state.movies.movies)
    const navigate = useNavigate()
    const goToAdd = () => {
        navigate('/add')
    }
    const loading = useSelector((state) => state.loading.loadingHome)

    const [delivered, setDelivered] = useState(false)

    useEffect(() => {
        dispatch(FetchMovie())
        console.log(loading, '<<<<')
    }, [])

    if (loading) {
        return(
            <div className="text-center" style={{marginTop:"30px"}}>
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        )
    }
    return (
        <div style={{backgroundColor: '#cfd8dc', height:'100vh', display:'flex'}}>
            <Navbar/>
            <div>
                <Navbar2/>
                <div style={{width:1100, height:90, backgroundColor:'#90a4ae', marginLeft:30.5, marginTop: 30.5, borderTopLeftRadius:'10px',borderTopRightRadius:'10px', padding:25}}>
                    <div style={{fontFamily:'arial', fontSize:30, fontWeight:700}}>
                        History
                    </div>
                </div>
                <div style={{width:1100, height:470, backgroundColor:'white', marginLeft:30.5, overflow:'auto', padding: 30}}>
                    <table className='table'>
                        <thead>
                            <tr>
                                <th>no.</th>
                                <th>Table</th>
                                <th>Price</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Detail</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td>Table - 07</td>
                                <td>10000</td>
                                <td>Paid</td>
                                <td>1/2/31</td>
                                <td>
                                    <button className='btn btn-secondary' data-bs-toggle="modal" data-bs-target="#detailModal">Detail</button> 
                                    {/* ini isinya menu yg di orderr */}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div className="modal fade" id="detailModal" tabindex="-1" aria-labelledby="detailModalLabel" aria-hidden="true">
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title" id="detailModalLabel">Ordered List</h5>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div className="modal-body" style={{height: 250, overflow:'auto'}}>
                                <div>
                                    <table className='table'>
                                        <tbody>
                                            <tr>
                                                <td style={{textAlign:'right'}}>Nasi Goreng</td>
                                                <td>
                                                    {!delivered && (
                                                        <button style={{marginLeft:40, marginBottom:10}} type="button" className="btn btn-danger" onClick={() => setDelivered(true)}>Not Delivered</button>
                                                    )}
                                                    {delivered && (
                                                        <button style={{marginLeft:20}} type="button" className="btn btn-primary">Delivered</button>
                                                    )}
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            </div>
                        </div>
                    </div>
                </div>

        </div>
    )
}