import {useState} from 'react'
import { Link } from 'react-router-dom';
import "./SingIn.css"
import chakra from "../../assets/chakra.png"

const SingIn = () => {
    const [checked, setChecked] = useState(true);
  return (
    <div>
        <main className='main'>
            <div>
                <h2 style={{color:"#4FD1C5"}}>Welcome Back</h2>
                <p style={{color:"#A0AEC0"}}>Enter your email or password to singin</p>
                <form>
                <label style={{padding:"10px 5px 0px"}} htmlFor="">Email</label><br />
                    <input type="email" placeholder='Your email address'/><br />
                    <label style={{padding:"10px 5px 0px"}} htmlFor="">Password</label><br />
                    <input type="password" placeholder='Your password'/><br />
                    <div className="remember-container">
                      <label className="switch">
                        <input
                        style={{width:"45px"}}
                          type="checkbox"
                          checked={checked}
                          onChange={() => setChecked(!checked)}
                        />
                        <span className="slider"></span>
                      </label>
                      <span className="text">Remember me</span>
                    </div>
                    <button style={{width:"350px", height:"45px", color:"white", borderRadius:"15px", background:"#4FD1C5", border:"none", padding:"10px"}}>Sing In</button><br />
                    <span>Already have an account? <button style={{color:"#4FD1C5" , border:"none", background:"none", padding:"10px"}}><Link to="/singup">Sing in</Link></button></span>
                </form>
            </div>
            <img src={chakra} alt="" />
        </main>

    </div>
  )
}

export default SingIn