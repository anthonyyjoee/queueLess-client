import Navbar from '../components/navbar'
import ResuableTable from '../components/reusableTable'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch} from 'react-redux'
import { useEffect, useState } from 'react'
import { FetchMovie } from '../store/actions'
import Navbar2 from '../components/navbar2'
import axios from 'axios'
import swal from 'sweetalert'

export default function Menu() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
    const [tables, setTables] = useState()
    const [tableName, setTableName] = useState('')
    const [persons, setPersons] = useState('')
    const [qrCode, setQrCode] = useState('')

    const getQrCode = (name, id) => {
        console.log(name)
        axios.get("https://api.happi.dev/v1/qrcode", {
            params: {
              apikey: '0aae8b0dWkDXdmVZoeo9TOoFvkt2mB0E50khDAVMYHbn6jChx0Q6nbov',
              data: JSON.stringify({
                RestaurantId: localStorage.getItem('id'),
                TableName: name,
                TableId: id
              }),
              width: 150,
            },
        })
        .then((resp) => {
            setQrCode(resp.data.qrcode)
        })
        .catch((err) => {
            console.log(err)
        })
    }
    
    const changeToOccupied = (id) => {
        axios.patch(`https://queueless-server.herokuapp.com/resto/tables/false/${id}`, {}, {
            headers: {
                access_token: localStorage.getItem('access_token')
            }
        })
        .then ((resp) => {
            setLoading(true)
            axios.get(`https://queueless-server.herokuapp.com/resto/tables/${localStorage.getItem('id')}`, {
                headers: {
                    access_token: localStorage.getItem('access_token')
                }
            }, {})
              .then ((respData) => {
                setTables(respData.data.data.Tables)
              })
              .catch((err) => {
                setTables([])
                // swal(err.response.data.error.message)
              })
              .finally(() => {
                setLoading(false)
              })    
            swal('Success change status')
        })
        .catch((err) => {
            console.log(err)
        })
    }
    const changeToVacant = (id) => {
        axios.patch(`https://queueless-server.herokuapp.com/resto/tables/true/${id}`, {}, {
            headers: {
                access_token: localStorage.getItem('access_token')
            }
        })
        .then ((resp) => {
            setLoading(true)
            axios.get(`https://queueless-server.herokuapp.com/resto/tables/${localStorage.getItem('id')}`, {
                headers: {
                    access_token: localStorage.getItem('access_token')
                }
            }, {})
              .then ((respData) => {
                setTables(respData.data.data.Tables)
              })
              .catch((err) => {
                setTables([])
                // swal(err.response.data.error.message)
              })
              .finally(() => {
                setLoading(false)
              })    
            swal('Success change status')
        })
        .catch((err) => {
            console.log(err)
        })
    }


    const submitAddTable = (e) => {
        e.preventDefault()
        console.log(persons, tableName)
        axios.post(`https://queueless-server.herokuapp.com/resto/tables`, {size: +persons, name: tableName, status: true}, {
            headers: {
                access_token: localStorage.getItem('access_token')
            }
        })
          .then ((respData) => {
            document.getElementById('exitModal').click()
            setLoading(true)
            axios.get(`https://queueless-server.herokuapp.com/resto/tables/${localStorage.getItem('id')}`, {
                headers: {
                    access_token: localStorage.getItem('access_token')
                }
            }, {})
              .then ((respData) => {
                setTables(respData.data.data.Tables)
                swal('Successfully Added Table')
              })
              .catch((err) => {
                swal(err.response.data.error.message)
              })   
              .finally(() => {
                setLoading(false)
              })     
          })
          .catch((err) => {
            swal(err.response.data.error.message)
        })
    }
    const openAdd = () => {
        setTableName('')
        setPersons('')
    }


    useEffect(() => {
        axios.get(`https://queueless-server.herokuapp.com/resto/tables/${localStorage.getItem('id')}`, {
            headers: {
                access_token: localStorage.getItem('access_token')
            }
        }, {})
          .then ((respData) => {
            setTables(respData.data.data.Tables)
          })
          .catch((err) => {
            setTables([])
            // swal(err.response.data.error.message)
          })
          .finally(() => {
            setLoading(false)
          })
    }, [])
    const deleteTable = (id) => {
        axios.delete(`https://queueless-server.herokuapp.com/resto/tables/${id}`, {
            headers: {
                access_token: localStorage.getItem('access_token')
            }, 
        }, {})
        .then ((respData) => {
            swal('Successfully deleted menu')
            axios.get(`https://queueless-server.herokuapp.com/resto/tables/${localStorage.getItem('id')}`, {
                headers: {
                    access_token: localStorage.getItem('access_token')
                }
            }, {})
            .then ((respData) => {
                setTables(respData.data.data.Tables)
            })
            .catch((err) => {
                console.log(err)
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
                <div className='shadow' style={{width:1100, height:90, backgroundColor:'#E3E8F1', marginLeft:30.5, marginTop: 30.5, borderTopLeftRadius:'10px',borderTopRightRadius:'10px', padding:25, display:'flex'}}>
                    <div style={{fontFamily:'arial', fontSize:30, fontWeight:700}}>
                        Tables
                    </div>
                    <div style={{marginLeft:'75%'}}>
                        <button className='btn' style={{backgroundColor:'#1F4690', color: 'white'}} onClick={()=>openAdd()} data-bs-toggle="modal" data-bs-target="#addTableModal">Add Table</button>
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
                    <div className='shadow' style={{width:1100, height:470, backgroundColor:'white', marginLeft:30.5, overflow:'auto', padding:30}}>
                        <table className='table'>
                            <thead>
                                <tr>
                                    <th style={{textAlign:'center'}}>Table Name</th>
                                    <th style={{textAlign:'center'}}>Persons</th>
                                    <th style={{textAlign:'center'}}>Status</th>
                                    <th style={{textAlign:'center'}}>Qr Code</th>
                                    <th style={{textAlign:'center'}}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tables.map((el) => {
                                    return (
                                        <tr>
                                            <td style={{textAlign:'center'}}>{el.name}</td>
                                            <td style={{textAlign:'center'}}>{el.size}</td>
                                            {el.status && (
                                                <td style={{textAlign:'center'}}>
                                                    <button className='btn' style={{backgroundColor:'#00dd6e', color:'white'}} onClick={() => changeToOccupied(el.id)}>Vacant</button>
                                                </td>
                                            )}
                                            {!el.status && (
                                                <td style={{textAlign:'center'}}>
                                                    <button className='btn' style={{backgroundColor: '#F59E0B', color:'white'}} onClick={() => changeToVacant(el.id)}>Occupied</button>
                                                </td>
                                            )}
                                            <td style={{textAlign:'center'}}>
                                                <button className='btn btn-secondary' onClick={()=>getQrCode(el.name, el.id)} data-bs-toggle="modal" data-bs-target="#qrModal">Open QR</button>
                                            </td>
                                            <td style={{textAlign:'center'}}>
                                                {/* <button className='btn btn-secondary' style={{marginRight:'3%'}} data-bs-toggle="modal" data-bs-target="#editTableModal">Edit</button> */}
                                                <button className='btn btn-danger' onClick={() => deleteTable(el.id)}>Delete</button>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
            <div className="modal fade" id="addTableModal" tabindex="-1" aria-labelledby="addTableModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="addTableModalLabel">Add Table</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body" style={{overflow:'auto'}}>
                            <div style={{width:'50%', marginLeft:'25%', marginBottom:'10%', marginTop:'6%'}} >
                                Persons
                                <input type='number' style={{width:'100%', marginBottom:'5%'}} value={persons} onChange={(e)=> setPersons(e.target.value)}/>
                                Table Name
                                <input type='text' style={{width:'100%', marginBottom:'10%'}} value={tableName} onChange={(e)=> setTableName(e.target.value)}/>
                                <button className='btn btn-primary' style={{marginRight:'3%'}} onClick={(e)=>submitAddTable(e)}>Submit</button>
                                <button className='btn btn-danger' data-bs-dismiss="modal" id='exitModal'>Cancel</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="modal fade" id="qrModal" tabindex="-1" aria-labelledby="qrModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="qrModal">Qr Code</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body" style={{overflow:'auto'}}>
                            <div style={{textAlign:'center'}}>
                                <img src={qrCode}/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}