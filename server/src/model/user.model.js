import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minlength:3,
        maxlength:20,
        trim:true
    },
    email:{
        type:String,
        unique:true,
        required:true,
        lowercase:true
    },
    password:{
        type:String,
        select:false,
        minlength:8
    },
    googleId:{
        type:String,
        unique:true,
        sparse:true
    },
    avtar:{
        type:String,
        default:""
    }
},{timestamps:true})

const userModel = mongoose.model("users",userSchema)

export default userModel