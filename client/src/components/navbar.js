import {useNavigate} from 'react-router-dom'
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';
import OrderIcon from '../ordericon.png'
import HistoryIcon from '../historyIcon.png'
import MenuIcon from '../menuIcon.png'
import TablesIcon from '../tablesIcon.png'
import BookingIcon from '../bookingIcon.png'
import LogoutIcon from '../logoutIcon.png'
import { initializeApp } from "firebase/app";
import axios from 'axios'
import swal from 'sweetalert'
// yang harus di import buat upload file
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from '../config';

export default function Navbar() {
    const navigate = useNavigate()
    const [isHoveringOrder, setIsHoveringOrder] = useState(false);
    const [isHoveringHistory, setIsHoveringHistory] = useState(false);
    const [isHoveringMenu, setIsHoveringMenu] = useState(false);
    const [isHoveringTable, setIsHoveringTable] = useState(false);
    const [isHoveringLogout, setIsHoveringLogout] = useState(false);
    const [isHoveringResto, setIsHoveringResto] = useState(false)
    const [isHoveringBooking, setIsHoveringBooking] = useState(false)
    const [editPic, setEditPic] = useState(false)
    const [editText, setEditText] = useState(false)
    const [editCoord, setEditCoord] = useState(false)
    const [loadingAdd, setLoadingAdd] = useState(true)
    const [loading, setLoading] = useState(true)
    const [picture, setPicture] = useState('')
    const [images, setImages] = useState('')
    const [showUpImg, setShowUpImg] = useState('')
    const [uploadPic, setUploadPic] = useState(false)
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
      
    const addPhoto = async (e) => {
        try {
        e.preventDefault()
          const pictureUpload = ref(storage, `/restoPicture/${picture.name}-${new Date().getFullYear()}-${new Date().getMonth()}-${new Date().getDate()}`);
          setLoadingAdd(true)
          console.log("please wait");
  
          await uploadBytes(pictureUpload, picture)
          const pictureUrl = await getDownloadURL(pictureUpload)
          console.log(pictureUrl)
          await axios.post(`https://queueless-server.herokuapp.com/resto/images`, {
            imgUrl: pictureUrl
          },{
            headers: {
                access_token: localStorage.getItem('access_token')
            }
          })
          setUploadPic(false)
          setEditPic('')
          setLoadingAdd(false)
          setLoading(true)
          axios.get(`https://queueless-server.herokuapp.com/resto/images/${localStorage.getItem('id')}`, {
              headers: {
                  access_token: localStorage.getItem('access_token')
              }
          })
          .then ((resp) => {
              setImages(resp.data.data)
              setShowUpImg(resp.data.data[0].imgUrl)
          })
          .catch((errResp) => {
              console.log(errResp)
          })
          .finally(() => {
              setLoading(false)
          })  
          swal('success added')
        } catch (err) {
          console.log(err);
        }
      }
      useEffect(() => {
        setLoading(true)
        axios.get(`https://queueless-server.herokuapp.com/resto/images/${localStorage.getItem('id')}`, {
            headers: {
                access_token: localStorage.getItem('access_token')
            }
        })
        .then ((resp) => {
            setImages(resp.data.data)
            setShowUpImg(resp.data.data[0].imgUrl)
        })
        .catch((errResp) => {
            console.log(errResp)
        })
        .finally(() => {
            setLoading(false)
        })
      }, [])
      useEffect(() => {
        setLoading(true)
        axios.get(`https://queueless-server.herokuapp.com/resto/images/${localStorage.getItem('id')}`, {
            headers: {
                access_token: localStorage.getItem('access_token')
            }
        })
        .then ((resp) => {
            setImages(resp.data.data)
        })
        .catch((errResp) => {
            console.log(errResp)
        })
        .finally(() => {
            setLoading(false)
        })
      }, [showUpImg])

    const getProfPic = (e) => {
        const file = e.target.files[0];
        const fileReader = new FileReader();

        fileReader.addEventListener("load", () => {
            setEditPic(fileReader.result)
        });

        fileReader.readAsDataURL(file);
        setPicture(file);
      }

    const logout =() => {
        localStorage.clear()
        navigate('/login')
    }

    const openImage = (id) => {
        setUploadPic(false)
        console.log(id)
        const x = images.find((el) => el.id === id)
        console.log(x.imgUrl)
        setShowUpImg(x.imgUrl)
    }
    const openImages = () => {
        setShowUpImg(images[0].imgUrl) 
        setUploadPic(false)   
    }

    const submitEditCoord = () => {
        setEditCoord(false)
    }
    const submitEditPic = () => {
        setEditPic(false)
    }
    const submitEditText = () => {
        setEditText(false)
    }

    const handleOrder = () => {
        setIsHoveringOrder(true)
    }
    const handleOrderFalse = () => {
        setIsHoveringOrder(false)
    }
    const handleHistory = () => {
        setIsHoveringHistory(true)
    }
    const handleHistoryFalse = () => {
        setIsHoveringHistory(false)
    }
    const handleMenu = () => {
        setIsHoveringMenu(true)
    }
    const handleMenuFalse = () => {
        setIsHoveringMenu(false)
    }
    const handleTables = () => {
        setIsHoveringTable(true)
    }
    const handleTablesFalse = () => {
        setIsHoveringTable(false)
    }
    const handleLogout = () => {
        setIsHoveringLogout(true)
    }
    const handleLogoutFalse = () => {
        setIsHoveringLogout(false)
    }
    const handleResto = () => {
        setIsHoveringResto(true)
    }
    const handleRestoFalse = () => {
        setIsHoveringResto(false)
    }
    const handleBooking = () => {
        setIsHoveringBooking(true)
    }
    const handleBookingFalse = () => {
        setIsHoveringBooking(false)
    }
    const goToOrder = () => {
        navigate('/')
    }
    const goToHistory = () => {
        navigate('/history')
    }
    const goToMenu = () => {
        navigate('/menu')
    }
    const goToTables = () => {
        navigate('/tables')
    }
    const goToBooking = () => {
        navigate('/booking')
    }

    return (
        <div style={{width:280, height:"100vh", backgroundColor: 'white', padding: '20px', paddingTop:'15px'}}>
                <button style={{width: 240, height:50, backgroundColor: isHoveringResto ? '#dfe8ed' : 'white', borderRadius: '10px', padding:'5px', hoverColor:'blue', border:'none', marginBottom:'5%'}} onMouseEnter={handleResto} onMouseLeave={handleRestoFalse} data-bs-toggle="modal" data-bs-target="#detailNavbar" onClick={() => openImages()}>
                    <div style={{fontSize: 25}}>
                        {localStorage.getItem('name')}
                    </div>
                </button>
                <div style={{width:'100%', height:'.1%', backgroundColor:'gainsboro'}}></div>
                <div style={{backgroundColor:'white', borderRadius:10, width:240, padding:10}}>
                <button style={{display:'flex',width: 220, height:50, backgroundColor: isHoveringOrder ? '#dfe8ed' : 'white', borderRadius: '10px', paddingTop:'3%', paddingLeft:'4%', hoverColor:'blue', border:'none'}} onMouseEnter={handleOrder} onMouseLeave={handleOrderFalse} onClick={()=>goToOrder()}>
                        <img src={OrderIcon} style={{height:25, width:25, marginTop:'3.5%'}}/>
                        <div style={{fontFamily: 'Source Sans Pro, sans-serif', fontSize: 17, marginLeft:'4%', marginTop:'3.5%'}}>
                            Order
                        </div>
                </button>
                {/* <button style={{display:'flex', width: 220, height:50, backgroundColor: isHoveringHistory ? '#dfe8ed' : '#cfd8dc', borderRadius: '10px', padding:'5px', hoverColor:'blue', border:'none', paddingLeft:'22%'}} onMouseEnter={handleHistory} onMouseLeave={handleHistoryFalse} onClick={()=>goToHistory()}>
                    <img src={HistoryIcon} style={{height:25, width:25, marginTop:'3.5%'}}/>
                    <div style={{fontFamily: 'Source Sans Pro, sans-serif', fontSize: 25, marginLeft:'4%'}}>
                        History
                    </div>
                </button> */}
                <button style={{display:'flex', width: 220, height:50, backgroundColor: isHoveringMenu ? '#dfe8ed' : 'white', borderRadius: '10px', paddingTop:'3%', paddingLeft:'4%', hoverColor:'blue', border:'none'}} onMouseEnter={handleMenu} onMouseLeave={handleMenuFalse} onClick={()=>goToMenu()}>
                    <img src={MenuIcon} style={{height:25, width:25, marginTop:'3.5%'}}/>
                    <div style={{fontFamily: 'Source Sans Pro, sans-serif', fontSize: 17, marginLeft:'4%', marginTop:'3.5%'}}>
                        Menu
                    </div>
                </button>
                <button style={{width: 220, height:50, backgroundColor: isHoveringTable ? '#dfe8ed' : 'white', borderRadius: '10px', paddingTop:'3%', paddingLeft:'4%', hoverColor:'blue', border:'none', display: 'flex'}} onMouseEnter={handleTables} onMouseLeave={handleTablesFalse} onClick={()=>goToTables()}>
                    <img src={TablesIcon} style={{height:25, width:25, marginTop:'3.5%'}}/>
                    <div style={{fontFamily: 'Source Sans Pro, sans-serif', fontSize: 17, marginLeft:'4%', marginTop:'3.5%'}}>
                        Tables
                    </div>
                </button>
                <button style={{width: 220, height:50, backgroundColor: isHoveringBooking ? '#dfe8ed' : 'white', borderRadius: '10px', paddingTop:'3%', paddingLeft:'4%', hoverColor:'blue', border:'none', display:'flex'}} onMouseEnter={handleBooking} onMouseLeave={handleBookingFalse} onClick={()=>goToBooking()}>
                    <img src={BookingIcon} style={{height:25, width:25, marginTop:'3.5%'}}/>
                    <div style={{fontFamily: 'Source Sans Pro, sans-serif', fontSize: 17, marginLeft:'4%', marginTop:'3.5%'}}>
                        Booking
                    </div>
                </button>
                <button style={{width: 220, height:50, backgroundColor: isHoveringLogout ? '#dfe8ed' : 'white', borderRadius: '10px', paddingTop:'3%', paddingLeft:'4%', hoverColor:'blue', border:'none', display:'flex'}} onMouseEnter={handleLogout} onMouseLeave={handleLogoutFalse} onClick={() => logout()}>
                    <img src={LogoutIcon} style={{height:25, width:25, marginTop:'3.5%'}}/>
                    <div style={{fontFamily: 'Source Sans Pro, sans-serif', fontSize: 17, marginLeft:'4%', marginTop:'3.5%'}}>
                        Logout
                    </div>
                </button>
                </div>
                <div className="modal fade" id="detailNavbar" tabindex="-1" aria-labelledby="detailNavbarLabel" aria-hidden="true">
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title" id="detailNavbarLabel">Edit Restaurant Photo</h5>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div className="modal-body">
                                {loading && (
                                    <div className="text-center" style={{marginTop:"30px"}}>
                                        <div className="spinner-border" role="status">
                                            <span className="visually-hidden">Loading...</span>
                                        </div>
                                    </div>
                                )}
                                <div>
                                    {!uploadPic && !loading && (
                                        <img src={showUpImg} style={{objectFit: 'cover', width:'100%', height:350, borderRadius: 5, marginBottom: '10px'}}/>
                                    )}
                                    {uploadPic && editPic && !loading && (
                                        <div>
                                            <div className='bg-image' style={{backgroundImage: `url(${editPic})`, backgroundSize: 'cover', backgroundPositionX:'center', backgroundPositionY:'center', backgroundRepeat:'no-repeat', width:'100%', height:350, borderRadius: 5, marginBottom: '10px'}}>
                                                <button className='btn btn-secondary' style={{display:'flex', marginLeft:'92%'}} onClick={() => setEditPic()}>x</button>
                                            </div>
                                            <div>
                                                <button className='btn btn-primary' onClick={(e) => addPhoto(e)} style={{marginLeft:'43%', marginBottom:'10px'}}>Submit</button>
                                            </div>
                                        </div>                                
                                    )}
                                    {uploadPic && !editPic &&!loading && (
                                        <div>
                                            <div style={{height:350, width:'100%', backgroundColor:'gainsboro', borderRadius: 5, marginBottom: '10px'}}>
                                                <div style={{textAlign: 'center'}}>
                                                    <button className='btn btn-secondary' style={{marginTop: '33%'}} onClick={() => document.getElementById('inputProfPic').click()}>
                                                        Upload Photo
                                                        <input id='inputProfPic' type='file' style={{display:'none'}} onChange={(e)=>getProfPic(e)}/>
                                                    </button>  
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    {!loading && (
                                        <div style={{display:'flex', height:'100%', width: '100%'}}>
                                            {images.map((el) => {
                                                return(
                                                        <button onClick={() => openImage(el.id)} style={{padding:0, marginRight: '1%'}}>
                                                            <img src={el.imgUrl} style={{height:50, width:50}}/>
                                                        </button>
                                                )
                                            })}
                                            <button className='btn btn-secondary' style={{height:53, width:52}} onClick={() => setUploadPic(true)}>
                                                +
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
        </div>
    )
}
