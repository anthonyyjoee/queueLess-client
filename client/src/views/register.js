import {useState, useEffect} from 'react'
import {useNavigate, Link} from 'react-router-dom'
import swal from 'sweetalert'
import axios from 'axios'
export default function Register() {
    const navigate = useNavigate()
    const [userInputs, setUserInputs] = useState({
        name: '',
        email: '',
        password: '',
        city: '',
        type: '',
        coordinate: ''
    })
    const handleSubmitRegister = (e) => {
        e.preventDefault()
        navigator.geolocation.getCurrentPosition(position => {
            const { latitude, longitude } = position.coords;
            setUserInputs({...userInputs, coordinate:`${latitude}|${longitude}` })
        });  
        // console.log(userInputs)
        axios.post('https://queueless-server.herokuapp.com/resto/register', {
            email: userInputs.email,
            name: userInputs.name,
            password: userInputs.password,
            city: userInputs.city,  
            type: userInputs.type,
            coordinate: userInputs.coordinate
        })
          .then ((respData) => {
              navigate('/login')
              console.log(respData.data.data)
              swal(`Account Registered!`)
          })
          .catch((err) => {
            swal(err.response.data.error.message)
          })
    }
    return (
        <div style={{backgroundColor:"#F0F4F9", height: "100vh", overflow:"auto", paddingTop:'5%', paddingLeft:'27%'}}>
            <div className='shadow' style={{height:480, width:680, backgroundColor: 'white', borderRadius:10, padding:40}}>
                <h1 style={{fontWeight: 500, textAlign:'center', marginBottom:'4%'}}>REGISTER</h1>
                <form onSubmit={handleSubmitRegister}>
                    <div>
                        <div style={{display:'flex'}}>
                            <div>Name</div>
                            <div style={{marginLeft:'44%'}}>Email</div>
                        </div>
                        <input type="text" placeholder="Name" style={{height: "40px", width:"49%", marginBottom: "2%"}} value={userInputs.username} onChange ={(e) => {
                            setUserInputs ({
                                ...userInputs,
                                name: e.target.value
                            })
                        }}/>
                        <input type="text" placeholder="Email" style={{height: "40px", width:"49%", marginBottom: "2%", marginLeft:'2%'}} value={userInputs.email} onChange ={(e) => {
                            setUserInputs ({
                                ...userInputs,
                                email: e.target.value
                            })
                        }}/>
                    </div>
                    Password
                    <input type="password" placeholder="Password" style={{height: "40px", width:"100%", marginBottom: "2%"}} value={userInputs.password} onChange ={(e) => {
                        setUserInputs ({
                            ...userInputs,
                            password: e.target.value
                        })
                    }} />
                    <div style={{display:'flex'}}>
                        <div>City</div>
                        <div style={{marginLeft:'46%'}}>Type</div>
                    </div>
                    <input type="text" placeholder="City" style={{height: "40px", width:"49%", marginBottom: "2%"}} value={userInputs.address} onChange ={(e) => {
                        setUserInputs ({
                            ...userInputs,
                            city: e.target.value
                        })
                    }} />
                    <input type="text" placeholder="Type" style={{height: "40px", width:"49%", marginBottom: "5%", marginLeft:'2%'}} value={userInputs.address} onChange ={(e) => {
                        setUserInputs ({
                            ...userInputs,
                            type: e.target.value
                        })
                    }} />
                    <button style={{width:'100%', marginBottom: '5%'}} className="btn btn-primary" type="submit">Register</button>
                    <div style={{textAlign:'center'}}>Already registered? <Link to="/login">Login</Link></div>
                </form>
            </div>
        </div>
    );    
}