import React, { useState } from 'react'
import axios from 'axios'

const Register = () => {
    let [firstName,setFirstName] = useState("")
    let [lastName,setLastName] = useState("")
    let [email,setEmail] = useState("")
    let [phone,setPhone] = useState()
    let [password,setPassword] = useState("")
    let [confPass,setConfPass] = useState("")

    let submit=()=>{
        console.log(firstName,lastName,email,phone,password,confPass);
        if(firstName==""){
            alert("First Name should not be empty")
        }else if(lastName==""){
            alert("Last Name should not be empty")
        } else if(email==""){
            alert("Email should not be empty")
        }else if(phone=="" ||phone==undefined){
            alert("Phone Number should not be empty")
        }else if(password==""){
            alert("Password should not be empty")
        }else if(confPass==""){
            alert("Confirm Password should not be empty")
        }else if( password !==confPass){
            alert("Confirm is Not matching with Password")
        }else{
            axios.post("http://localhost:4000/submit",{firstName,lastName,email,phone,password})
            .then((res)=>{
                console.log(res);
                if(res.data=="Already Exists"){
                    // console.log(res.data);
                    alert("User already exists")
                }
            })
            .catch((err)=>{console.log(err);})
        }
    }
  return (
    <div>
        <div>
            <label htmlFor="">First_Name:</label>
            <input type="text" value={firstName} onChange={(e)=>{setFirstName(e.target.value)}}/>

            <label htmlFor="">Last_Name:</label>
            <input type="text" value={lastName} onChange={(e)=>{setLastName(e.target.value)}}/>

            <label htmlFor="">Email:</label>
            <input type="email" value={email} onChange={(e)=>{setEmail(e.target.value)}}/>

            <label htmlFor="">Phone Number:</label>
            <input type="number" value={phone} onChange={(e)=>{setPhone(e.target.value)}}/>

            <label htmlFor="">Password:</label>
            <input type="password" value={password} onChange={(e)=>{setPassword(e.target.value)}} />

            <label htmlFor="">Confirm-Password:</label>
            <input type="password" value={confPass} onChange={(e)=>{setConfPass(e.target.value)}}/>

            <button onClick={submit}>Submit</button>
        </div>
    </div>
  )
}

export default Register