import mongoose from "mongoose";

let registerSchema = mongoose.Schema({
    firstName:String,
    lastName:String,
    email:String,
    phone:Number,
    password:String
})

let registerData = mongoose.model("demo3",registerSchema)

export default registerData