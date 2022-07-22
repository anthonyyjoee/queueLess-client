import Navbar from '../components/navbar'
import ResuableTable from '../components/reusableTable'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch} from 'react-redux'
import { useEffect, useState } from 'react'
import { FetchMovie } from '../store/actions'
import swal from 'sweetalert'
import Navbar2 from '../components/navbar2'
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"
import { collection, onSnapshot } from "firebase/firestore";
import axios from 'axios'

export default function Home() {

    const firebaseConfig = {
        apiKey: "AIzaSyAcBKVmHJ8gLpUaadTrzQkUwEfgoU7gYaQ",
        authDomain: "queueless-e16aa.firebaseapp.com",
        databaseURL: "https://queueless-e16aa-default-rtdb.asia-southeast1.firebasedatabase.app",
        projectId: "queueless-e16aa",
        storageBucket: "queueless-e16aa.appspot.com",
        messagingSenderId: "61346772653",
        appId: "1:61346772653:web:67fce0a9f481d7efa5b824",
        measurementId: "G-8QFNDT8RL0"
    };
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [delivered, setDelivered] = useState(false)
    const [detailData, setDetailData] = useState()
    const [loadingDetail, setLoadingDetail] = useState(true)

    const [orders, setOrders] = useState([])
    const detail = (id) => {
        setLoadingDetail(true)
        console.log(id)
        axios.get(`https://queueless-server.herokuapp.com/resto/order-headers/${id}`, {
            headers: {
                access_token: localStorage.getItem('access_token')
            }
        })
        .then((resp) => {
            setDetailData(resp.data.data.OrderDetails)
        })
        .catch((err) => {
            console.log(err)
        })
        .finally(() => {
            setLoadingDetail(false)
        })
    }
 
    useEffect(() => {
      const unsubs = onSnapshot(collection(db, localStorage.getItem('name')), snapshot => {
        setOrders(snapshot.docs.map(doc => doc.data()))
      })
  
      return () => {
        unsubs()
      }
    }, [])
  
    useEffect(() => {
      console.log(orders);
    }, [orders])
  
    return (
        <div style={{backgroundColor: '#F0F4F9', height:'100vh', display:'flex'}}>
            <Navbar/>
            <div>
                <Navbar2/>
                <div className='shadow' style={{width:1100, height:90, backgroundColor:'#E3E8F1', marginLeft:30.5, marginTop: 30.5, borderTopLeftRadius:'10px',borderTopRightRadius:'10px', padding:25, display:'flex'}}>
                    <div style={{fontFamily:'arial', fontSize:30, fontWeight:700}}>
                        Orders
                    </div>
                    {/* <button className='btn btn-danger' style={{display: 'flex', width:75, marginLeft:'1%'}}>
                        <div>LIVE</div> 
                        <div style={{backgroundColor:'white', height:10, width:10, borderRadius:100, marginTop:'13%', marginLeft: '13%'}}></div>
                    </button> */}
                </div>
                <div className='shadow' style={{width:1100, height:470, backgroundColor:'white', marginLeft:30.5, overflow:'auto', padding:30}}>
                    <table className='table'>
                        <thead>
                            <tr>
                                <th style={{textAlign:'center'}}>No.</th>
                                <th style={{textAlign:'center'}}>Table</th>
                                <th style={{textAlign:'center'}}>Total Price</th>
                                <th style={{textAlign:'center'}}>Status</th>
                                <th style={{textAlign:'center'}}>Detail</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((el, i) => {
                                return (
                                    <tr>
                                        <td style={{textAlign:'center'}}>{i + 1}</td>
                                        <td style={{textAlign:'center'}}>{el.table}</td>
                                        <td style={{textAlign:'center'}}>Rp. {el.totalPrice.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}</td>
                                        {el.status === 'paid' && (
                                            <td style={{color: 'green', textAlign:'center'}}>Paid</td>
                                        )}
                                        {el.status === 'unpaid' && (
                                            <td style={{color: 'red', textAlign:'center'}}>Unpaid</td>
                                        )}
                                        <td style={{textAlign:'center'}}>
                                            <button className='btn' style={{backgroundColor:'#1F4690', color: 'white'}} data-bs-toggle="modal" data-bs-target="#detailModal" onClick={() => detail(el.id)}>
                                                Detail
                                            </button>
                                        </td>
                                    </tr>
    
                                )
                            })}
                            {/* <tr>
                                <td>1</td>
                                <td>Table - 07</td>
                                <td>10000</td>
                                <td style={{color: 'green'}}>Completed</td>
                                <td>
                                    <button className='btn btn-secondary' data-bs-toggle="modal" data-bs-target="#detailModal">
                                        Detail
                                    </button>
                                </td>
                            </tr> */}
                        </tbody>
                    </table>
                </div>
                <div className="modal fade" id="detailModal" tabindex="-1" aria-labelledby="detailModalLabel" aria-hidden="true">
                    <div className="modal-dialog">
                        <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="detailModalLabel">Ordered List</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body" style={{height: 250, overflow:'auto'}}>
                            {loadingDetail && (
                                <div className="text-center" style={{marginTop:"30px"}}>
                                    <div className="spinner-border" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                </div>
                            )}
                            {!loadingDetail && (
                                <div>
                                    <table className='table'>
                                        <tbody>
                                            {detailData.map((el, i) => {
                                                return (
                                                    <tr>
                                                        <td>{i+1}.</td>
                                                        <td>{el.Menu.name}</td>
                                                        <td>Rp. {el.Menu.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}</td>
                                                    </tr>
                                                )
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}