import Navbar from '../components/navbar'
import ResuableTable from '../components/reusableTable'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch} from 'react-redux'
import { useEffect, useState } from 'react'
import { FetchMovie } from '../store/actions'
import swal from 'sweetalert'
import Navbar2 from '../components/navbar2'
import axios from 'axios'
export default function Home() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
    const [bookings, setBookings] = useState()
    useEffect(() => {
        setLoading(true)
        axios.get(`https://queueless-server.herokuapp.com/resto/bookings`, {
            headers: {
                access_token: localStorage.getItem('access_token')
            }
        }, {})
          .then ((respData) => {
            console.log(respData.data)
            setBookings(respData.data)
            // setBookings(respData.data.data.Menus)
          })
          .catch((err) => {
            console.log(err)
          })
          .finally(() => {
            setLoading(false)
          })
    }, [])
    const changeToArrived = (id) => {
        axios.patch(`https://queueless-server.herokuapp.com/resto/bookings/arrived/${id}`, {}, {
            headers: {
                access_token: localStorage.getItem('access_token')
            }
        })
          .then ((respData) => {
            setLoading(true)
            axios.get(`https://queueless-server.herokuapp.com/resto/bookings`, {
                headers: {
                    access_token: localStorage.getItem('access_token')
                }
            }, {})
              .then ((respData) => {
                console.log(respData.data)
                setBookings(respData.data)
                // setBookings(respData.data.data.Menus)
              })
              .catch((err) => {
                console.log(err)
              })
              .finally(() => {
                setLoading(false)
                swal('Success change status')
              })
            })
          .catch((err) => {
            console.log(err)
          })
    }
    const changeToUnarrived = (id) => {
        axios.patch(`https://queueless-server.herokuapp.com/resto/bookings/unarrived/${id}`, {}, {
            headers: {
                access_token: localStorage.getItem('access_token')
            }
        })
          .then ((respData) => {
            setLoading(true)
            axios.get(`https://queueless-server.herokuapp.com/resto/bookings`, {
                headers: {
                    access_token: localStorage.getItem('access_token')
                }
            }, {})
              .then ((respData) => {
                console.log(respData.data)
                setBookings(respData.data)
                // setBookings(respData.data.data.Menus)
              })
              .catch((err) => {
                console.log(err)
              })
              .finally(() => {
                setLoading(false)
                swal('Success change status')
              })
            })
          .catch((err) => {
            console.log(err)
          })
    }

    return (
        <div style={{backgroundColor: '#F0F4F9', height:'100vh', display:'flex'}}>
            <Navbar/>
            <div>
                <Navbar2/>
                <div className='shadow' style={{width:1100, height:90, backgroundColor:'#E3E8F1', marginLeft:30.5, marginTop: 30.5, borderTopLeftRadius:'10px',borderTopRightRadius:'10px', padding:25}}>
                    <div style={{fontFamily:'arial', fontSize:30, fontWeight:700}}>
                        Booking
                    </div>
                </div>
                {loading && (
                    <div className="text-center" style={{marginTop:"30px"}}>
                        <div className="spinner-border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                )}
                {!loading && (
                    <div className='shadow' style={{width:1100, height:470, backgroundColor:'white', marginLeft:30.5, overflow:'auto', padding: 30}}>
                        <table className='table'>
                            <thead>
                                <tr>
                                    <th style={{textAlign:'center'}}>Table name</th>
                                    <th style={{textAlign:'center'}}>Customer</th>
                                    <th style={{textAlign:'center'}}>Date</th>
                                    <th style={{textAlign:'center'}}>Time</th>
                                    <th style={{textAlign:'center'}}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.map((el) => {
                                    return (
                                        <tr>
                                            <td style={{textAlign:'center'}}>{el.Table.name}</td>
                                            <td style={{textAlign:'center'}}>{el.User.username}</td>
                                            <td style={{textAlign:'center'}}>{el.time.split('T')[0]}</td>
                                            {new Date(el.time).getMinutes().toString().length === 1 && new Date(el.time).getHours().toString().length > 1 && (
                                                <td style={{textAlign:'center'}}>{new Date(el.time).getHours()}:0{new Date(el.time).getMinutes()}</td>
                                            )}
                                            {new Date(el.time).getMinutes().toString().length > 1 && new Date(el.time).getHours().toString().length > 1 &&(
                                                <td style={{textAlign:'center'}}>{new Date(el.time).getHours()}:{new Date(el.time).getMinutes()}</td>
                                            )}
                                            {new Date(el.time).getMinutes().toString().length === 1 && new Date(el.time).getHours().toString().length === 1 && (
                                                <td style={{textAlign:'center'}}>0{new Date(el.time).getHours()}:0{new Date(el.time).getMinutes()}</td>
                                            )}
                                            {new Date(el.time).getMinutes().toString().length > 1 && new Date(el.time).getHours().toString().length === 1 &&(
                                                <td style={{textAlign:'center'}}>0{new Date(el.time).getHours()}:{new Date(el.time).getMinutes()}</td>
                                            )}
                                            {el.status === 'unarrived' && (
                                                <td style={{textAlign:'center'}}>
                                                    <button className='btn' style={{backgroundColor: '#F59E0B', color:'white'}} onClick={() => changeToArrived(el.id)}>Unarrived</button>
                                                </td>
                                            )}
                                            {el.status !== 'unarrived' && (
                                                <td style={{textAlign:'center'}}>
                                                    <button className='btn' style={{backgroundColor: '#00dd6e', color:'white'}} onClick={() => changeToUnarrived(el.id)}>Arrived</button>
                                                </td>
                                            )}
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    )
}