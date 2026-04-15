import {useState} from 'react'
import facebook from "../../assets/facebook.png"
import apple from "../../assets/apple.png"
import google from "../../assets/google.png"
import "./SingUp.css"
import { Link } from 'react-router-dom'

const SingUp = () => {
    const [checked, setChecked] = useState(true);
  return (
    <div>
        <section className='scnWelcome'>
            <div className='welcome'>
               <h3>Welcome!</h3>
               <p>Use these awesome forms to login or create new <br /> account in your project for free.</p> 
            </div>


            <div style={{padding:"10px 400px"}}>
            <div  className='register'>
                <h4 style={{fontSize: "18px", textAlign:"center"}}>Register with</h4>
                <div style={{textAlign:"center"}}  className='btns'>
                    <button><img src={facebook} alt="" /></button>
                    <button><img src={apple} alt="" /></button>
                    <button><img src={google} alt="" /></button>
                </div>
                <p style={{color: "#A0AEC0", textAlign:"center"}}>or</p>
                <form>
                    <label style={{padding:"10px 5px 0px"}} htmlFor="">Name</label><br />
                    <input type="text" placeholder='Your full name'/><br />
                    <label style={{padding:"10px 5px 0px"}} htmlFor="">Eamil</label><br />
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
                    <button style={{width:"350px", height:"45px", color:"white", borderRadius:"15px", background:"#4FD1C5", border:"none", padding:"10px"}}> Sing Up </button>  <br/>             
                    <span>Already have an account? <button><Link to="/singin">Sing up</Link></button></span>
                </form>

            </div>
            </div>
        </section>
    </div>
  )
}

export default SingUp