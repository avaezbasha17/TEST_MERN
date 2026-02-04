import express from 'express'
import bodyParser from 'body-parser'
import mongoose from 'mongoose'
import cors from 'cors'
import registerData from './model/registermodel.js'

mongoose.connect("mongodb://127.0.0.1:27017/reactCRUD")
mongoose.connection
.once("open",()=>{console.log("MongoDB is Connected");})
.on("error",()=>{console.log("MongoDB is Not connected");})

let app = express()
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:true}))
app.use(cors())

app.post("/submit",(req,res)=>{
    registerData.findOne({phone:req.body.phone})
    .then((x)=>{
        console.log(x);
        if(x==null){
            let registerSave = new registerData(req.body)
            registerSave.save()
            .then((res)=>{
                res.json("Success")
            })
            .catch((err)=>{res.json(err)})
        }else{
            res.json("Already Exists")
        }
    })
    .catch((err)=>{res.json(err)})
})

app.post("/login",(req,res)=>{
    console.log(req.body);
    registerData.findOne({phone:req.body.user})
    .then((x)=>{
        console.log("X:",x);
        if(x==null){
            res.json("User Not Found")
        }else if(x.password !==req.body.pass){
            console.log(x.password,req.body.pass);
            res.json("Password Not Match")
        }else{
            res.json("Success")
        }
    })
    .catch((err)=>{res.json(err)})
})

app.listen(4000,()=>{console.log("Server is up on 4000");})