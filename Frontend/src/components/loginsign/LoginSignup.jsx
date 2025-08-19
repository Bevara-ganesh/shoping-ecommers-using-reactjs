import React from 'react'
import './loginsignup.css'
import { useState } from 'react'



const LoginSignup = () => {
const [state , setState] = useState("Login");
const [formdata,setFormdata] = useState({
username:"",
password:"",
email:""
})
const [showPassword, setShowPassword] = useState(false);
const changeHandler = (e) => {
setFormdata({...formdata,[e.target.name]:e.target.value})
}

const login = async ()=>{
console.log("Login Function Executed", formdata);
let responsedata;
await fetch('http://localhost:4000/login',{
method:"POST",
headers:{
accept:'application/form-data',
'content-Type':'application/json',
},
body: JSON.stringify(formdata),
}).then((response)=> response.json()).then((data)=>responsedata=data)
if(responsedata.success){
localStorage.setItem('auth-token',responsedata.token);
window.location.replace("/");
}
else{
alert(responsedata.errors)
}

}
const signup = async ()=>{
console.log("Signup Function Executed", formdata);
let responsedata;
await fetch('http://localhost:4000/signup',{
method:"POST",
headers:{
accept:'application/form-data',
'content-Type':'application/json',
},
body: JSON.stringify(formdata),
}).then((response)=> response.json()).then((data)=>responsedata=data)
if(responsedata.success){
localStorage.setItem('auth-token',responsedata.token);
window.location.replace("/");
}
else{
alert(responsedata.errors)
}

}

return (
<div className='loginsignup'>
<div className="loginsignup-container">
<h1>{state}</h1>
<div className="loginsignup-fields">
{state==="Sign Up"?<input name='username' value={formdata.username} onChange={ changeHandler} type="text" placeholder='Your Name' />:<></>} 
<input name='email' value={formdata.email} onChange={ changeHandler} type="email" placeholder='Email Address' />
    <div style={{ position: "relative" }}>

    <input name='password' value={formdata.password} onChange={ changeHandler}  type={showPassword ? "text" : "password"} placeholder='password' />
  <span className='showhide'
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? "Hide" : "Show"}
  </span>
</div>

</div>
<button onClick={()=>{state==="Login"?login():signup()}}>Continue</button>
{state==="Sign Up" ?<p className="loginsignup-login">Already Have An Account? <span onClick={()=>{setState("login")}}> Login here</span></p>:
<p className="loginsignup-login">Create An Account?<span onClick={()=>{setState("Sign Up")}}> Click here</span></p> }
<div className="loginsignup-agree">
<input type="checkbox" name='' id='' />
<p>By Continuing, i agree to the terms of use & privacy policy</p>
</div>
</div>
</div>
)
}

export default LoginSignup






