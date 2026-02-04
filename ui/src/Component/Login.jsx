import axios from 'axios'
import React, { useState } from 'react'

const Login = () => {
    let[user,setUser] = useState()
    let[pass,setPass] = useState("")
    let submit=()=>{
        if(user=="" || user==undefined){
            alert("User-Id should not be empty")
        }else if(pass==""){
            alert("Password should not be empty")
        }else{
            axios.post("http://localhost:4000/login",{user,pass})
            .then((res)=>{
                if(res.data=="User Not Found"){
                    alert(res.data)
                }else if(res.data=="Password Not Match"){
                    alert(res.data)
                }else{
                    alert("Login Successful")
                }
            })
            .catch((err)=>console.log(err))
        }
    }
  return (
    <div>
        <label htmlFor="">User_id</label>
        <input type="number" value={user} onChange={(e)=>{setUser(e.target.value)}}/>    
        <label htmlFor="">Password</label>
        <input type="password" value={pass} onChange={(e)=>{setPass(e.target.value)}} />
        <button onClick={submit}>Submit</button>
    </div>
  )
}

export default Login