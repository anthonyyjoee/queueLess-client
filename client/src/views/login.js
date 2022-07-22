import {useState, useEffect} from 'react'
import {useNavigate} from 'react-router-dom'
import {Link} from "react-router-dom"
import swal from 'sweetalert'
import axios from 'axios'
export default function Login() {
  const navigate = useNavigate()
   const [userInputs, setUserInputs] = useState({
        email: '',
        password: ''
      })
      const handleSubmitLogin = (e) => {
        e.preventDefault()
        axios.post('https://queueless-server.herokuapp.com/resto/login', {
            email: userInputs.email,
            password: userInputs.password  
        })
          .then ((respData) => {
              localStorage.setItem('access_token', respData.data.data.access_token)
              localStorage.setItem('name',respData.data.data.name)
              localStorage.setItem('id', respData.data.data.id)
              navigate('/')
              swal(`Welcome ${respData.data.data.name}`)
          })
          .catch((err) => {
            swal(err.response.data.error.message)
          })
      }
      useEffect(() => {
        setUserInputs({
          email: '',
          password: ''
        })
      }, [])
      return (
        <div style={{backgroundColor:"#F0F4F9", height: "100vh",paddingTop:'12%', paddingLeft:'23%'}}>
            <div className='shadow' style={{display:'flex', width:800, height:300, backgroundColor:'white', borderRadius:10, paddingLeft:'5%', paddingRight:'5%'}}>
              <div style={{width:'55%',height:'100%', display:'flex'}}>
                <div style={{width:'95%', marginTop:'22.5%', }}>
                  <h1>QueueLess</h1>
                  <div>Efficient, Quick, Effective. Create your ideal dining experience. </div>
                </div>
                <div style={{backgroundColor:'gainsboro', height:200, width:'.2%', marginTop:'13%'}}>
                </div>
              </div>
              <div style={{height:'100%', width:'45%', backgroundColor:'white', borderRadius:10, paddingTop:'8%', paddingLeft:'2%'}}>
                  {/* <h1 style={{fontWeight:'500'}}>LOGIN</h1> */}
                  <form onSubmit={handleSubmitLogin}>
                    <div>Email</div>
                      <input type="text" style={{height: "35px", width:"100%", border:'none', backgroundColor:'#e1e1e1', borderRadius:7, paddingLeft:'4%'}} value={userInputs.email} onChange ={(e) => {
                          setUserInputs ({
                          ...userInputs,
                          email: e.target.value
                          })
                      }}></input>
                      <div style={{marginTop:'2%'}}>Password</div>
                      <input type="password" style={{height: "35px", width:"100%", marginBottom:'8%', border: 'none', backgroundColor:'#e1e1e1', borderRadius:7, paddingLeft:'4%'}}  value={userInputs.password} onChange ={(e) => {
                          setUserInputs ({
                          ...userInputs,
                          password: e.target.value
                          })
                      }} ></input>
                      <button style={{width:'100%', height:'35px'}} className="btn btn-primary" type="submit">Login</button>
                      <div style={{marginTop:'4%', textAlign:'center'}}>Haven't registered? <Link to='/register'>Register</Link></div>
                  </form>
              </div>
            </div>
        </div>
      );    
}