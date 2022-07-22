import Navbar from '../components/navbar'
import ResuableTable from '../components/reusableTable'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch} from 'react-redux'
import { useEffect, useState } from 'react'
import { FetchMovie } from '../store/actions'
import Navbar2 from '../components/navbar2'
import axios from 'axios'
import swal from 'sweetalert'

import { initializeApp } from "firebase/app";
// yang harus di import buat upload file
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

import { storage } from '../config'

export default function Menu() { 
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
    const [menu, setMenu] = useState()
    const [editDescData, setEditDescData] = useState()
    const [editMenuPic, setEditPic] = useState(false)
    const [addMenuPic, setAddMenuPic] = useState()
    const [picture, setPicture] = useState()
    const [pictureName, setPictureName] = useState()
    const [addName, setAddName] = useState()
    const [addPrice, setAddPrice] = useState()
    const [addDesc, setAddDesc] = useState()
    const [loadingAdd, setLoadingAdd] = useState(false)

    // const firebaseConfig = {
    //     apiKey: "AIzaSyAcBKVmHJ8gLpUaadTrzQkUwEfgoU7gYaQ",
    //     authDomain: "queueless-e16aa.firebaseapp.com",
    //     databaseURL: "https://queueless-e16aa-default-rtdb.asia-southeast1.firebasedatabase.app",
    //     projectId: "queueless-e16aa",
    //     storageBucket: "queueless-e16aa.appspot.com",
    //     messagingSenderId: "61346772653",
    //     appId: "1:61346772653:web:67fce0a9f481d7efa5b824",
    //     measurementId: "G-8QFNDT8RL0"
    //   };
    //   const app = initializeApp(firebaseConfig)
    //   const storage = getStorage(app)
      

    useEffect(() => {
        axios.get(`https://queueless-server.herokuapp.com/resto/menus/${localStorage.getItem('id')}`, {
            headers: {
                access_token: localStorage.getItem('access_token')
            }
        }, {})
          .then ((respData) => {
            setMenu(respData.data.data.Menus)
          })
          .catch((err) => {
            console.log(err)
          })
          .finally(() => {
            setLoading(false)
          })
    }, [])

    const openDetail = (id) => {
        let x = menu.find((el) => el.id === id)
        setEditDescData(x.description)
        setEditPic(x.imgUrl)
        console.log(x.imgUrl)
        console.log(x.description)
    }
    const deleteMenu = (id) => {
        axios.delete(`https://queueless-server.herokuapp.com/resto/menus/${id}`, {
            headers: {
                access_token: localStorage.getItem('access_token')
            }, 
        }, {})
        .then ((respData) => {
            swal('Successfully deleted menu')
            axios.get(`https://queueless-server.herokuapp.com/resto/menus/${localStorage.getItem('id')}`, {
                headers: {
                    access_token: localStorage.getItem('access_token')
                }
            }, {})
              .then ((respData) => {
                setMenu(respData.data.data.Menus)
              })
              .catch((err) => {
                console.log(err)
              })
              .finally(() => {
                setLoading(false)
              })    
          })
        .catch((err) => {
            console.log(err)
          })
    }

    const openAddMenu = () => {
        setAddMenuPic('')
        setAddPrice('')
        setAddDesc('')
        setAddName('')
    }
    const getAddMenuPic = (e) => {
        const file = e.target.files[0];
        const fileReader = new FileReader();

        fileReader.addEventListener("load", () => {
            setAddMenuPic(fileReader.result)
        });

        fileReader.readAsDataURL(file);
        setPicture(file)
      }

      const addMenu = async (e) => {
        try {
        e.preventDefault()
          const pictureUpload = ref(storage, `/menuPicture/${picture.name}-${new Date().getFullYear()}-${new Date().getMonth()}-${new Date().getDate()}`);
          setLoadingAdd(true)
          console.log("please wait");
  
          await uploadBytes(pictureUpload, picture)
          const pictureUrl = await getDownloadURL(pictureUpload)
          console.log(pictureUrl)
          await axios.post(`https://queueless-server.herokuapp.com/resto/menus`, {
            name: addName, price: addPrice, imgUrl: pictureUrl, description: addDesc
          },{
            headers: {
                access_token: localStorage.getItem('access_token')
            }
          })
          document.getElementById('exitAddMenu').click()
          setLoadingAdd(false)
          setLoading(true)
          axios.get(`https://queueless-server.herokuapp.com/resto/menus/${localStorage.getItem('id')}`, {
                headers: {
                    access_token: localStorage.getItem('access_token')
                }
            }, {})
            .then ((respData) => {
                setMenu(respData.data.data.Menus)
            })
            .catch((err) => {
                console.log(err)
            })
            .finally(() => {
                setLoading(false)
            })
          swal('success added')
        } catch (err) {
          console.log(err);
        }
      }
  

    return (
        <div style={{backgroundColor: '#F0F4F9', height:'100vh', display:'flex'}}>
            <Navbar/>
            <div>
                <Navbar2/>
                <div className='shadow' style={{width:1100, height:90, backgroundColor:'#E3E8F1', marginLeft:30.5, marginTop: 30.5, borderTopLeftRadius:'10px',borderTopRightRadius:'10px', padding:25, display:'flex'}}>
                    <div style={{fontFamily:'arial', fontSize:30, fontWeight:700}}>
                        Menu
                    </div>
                    <div style={{marginLeft:'75%'}}>
                        <button className='btn' style={{backgroundColor:'#1F4690', color: 'white'}} onClick={() => openAddMenu()} data-bs-toggle="modal" data-bs-target="#addMenuModal" >Add Menu</button>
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
                                    <th style={{textAlign:'center'}}>Name</th>
                                    <th style={{textAlign:'center'}}>Price</th>
                                    <th style={{textAlign:'center'}}>Detail</th>
                                    <th style={{textAlign:'center'}}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {menu.map((el) => {
                                    return (
                                        <tr>
                                            <td style={{textAlign:'center'}}>{el.name}</td>
                                            <td style={{textAlign:'center'}}>Rp. {el.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}</td>
                                            <td style={{textAlign:'center'}}>
                                                <button className='btn' style={{backgroundColor:'#1F4690', color:'white'}} onClick={() => openDetail(el.id)} data-bs-toggle="modal" data-bs-target="#detailModal">Detail</button>
                                            </td>
                                            <td style={{textAlign:'center'}}>
                                                <button className='btn btn-danger' onClick={() => deleteMenu(el.id)}>Delete</button>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
            <div className="modal fade" id="addMenuModal" tabindex="-1" aria-labelledby="addMenuModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title" id="addMenuModalLabel">Add Menu</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body" style={{overflow:'auto'}}>
                        {addMenuPic && (
                            <div className='bg-image' style={{backgroundImage: `url(${addMenuPic})`, backgroundSize: 'cover', backgroundPositionX:'center', backgroundPositionY:'center', backgroundRepeat:'no-repeat', width:'100%', height:300, borderRadius: 5, marginBottom: '10px'}}>
                                <button className='btn btn-secondary' style={{display:'flex', marginLeft:'92.6%'}} onClick={() => setAddMenuPic()}>x</button>
                                {/* <img src={addMenuPic} style={{objectFit: 'cover', width:'100%', height:300, borderRadius: 5, marginBottom: '10px'}}/> */}
                            </div>
                        )}
                        {!addMenuPic && (
                            <div style={{height:300, width:'100%', backgroundColor:'gainsboro', borderRadius: 5, marginBottom: '10px'}}>
                                <div style={{textAlign: 'center'}}>
                                    <button className='btn btn-secondary' style={{marginTop: '27%'}} onClick={() => document.getElementById('inputFile').click()}>
                                        Upload Photo
                                        <input id='inputFile' type='file' style={{display:'none'}} onChange={(e)=>getAddMenuPic(e)}/>
                                    </button>  
                                </div>
                            </div>
                        )}
                        <input type='text' placeholder='Name' style={{width: '100%', marginBottom:'10px'}} value={addName} onChange={(e)=>setAddName(e.target.value)}/>
                        <input type='number' placeholder='Price' style={{width: '100%', marginBottom:'10px'}} value={addPrice} onChange={(e)=>setAddPrice(e.target.value)}/>
                        <textarea placeholder='Description' style={{width: '100%', resize:'none', height:100}} value={addDesc} onChange={(e)=>setAddDesc(e.target.value)}/>
                    </div>
                    <div className="modal-footer">
                        {!loadingAdd && (
                            <button type="button" className="btn btn-primary" onClick={(e) => addMenu(e)}>Submit</button>
                        )}
                        {loadingAdd && (
                            <button className='btn btn-secondary'>loading..</button>
                        )}
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal" id='exitAddMenu'>Close</button>
                    </div>
                    </div>
                </div>
            </div>
            <div className="modal fade" id="detailModal" tabindex="-1" aria-labelledby="detailModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="detailModalLabel">Detail Menu</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                                <div className='bg-image' style={{backgroundImage: `url(${editMenuPic})`, backgroundPositionX:'center', backgroundPositionY:'center', backgroundSize: 'cover', backgroundRepeat:'no-repeat', width:'100%', height:300, borderRadius: 5, marginBottom: '10px'}}>
                                </div>
                                {/* <div>{editMenuPic}</div> */}
                                <div>
                                    <textarea placeholder='Description' style={{width: '100%', resize:'none', height:100}} value={editDescData} disabled/>
                                    {/* <button className='btn btn-danger' onClick={() => setEditDesc(true)}  style={{marginLeft:'43%'}}>Edit</button> */}
                                </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}