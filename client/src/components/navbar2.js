import {useNavigate} from 'react-router-dom'
import {Link} from "react-router-dom"
import logo from '../realLogo.png'
export default function Navbar() {
    const navigate = useNavigate()
    const logout = () => {
        localStorage.clear()
        navigate('/login')
    }
    return (
        <div style={{display:'flex'}}>
            <div style={{height:80, width:1}}></div>
            <div style={{width:1160, height: 80, backgroundColor: 'white', paddingTop:'0px', paddingLeft:'20px'}}>
                <div style={{height: '100%', width:150, backgroundImage: `url(${logo})`, backgroundSize: 'cover', borderRadius:5}}>
                </div>
                {/* <div style={{fontFamily: 'papyrus', fontSize: 30, fontWeight:500}}>
                    Queueless
                </div> */}
            </div>
        </div>
    )
}