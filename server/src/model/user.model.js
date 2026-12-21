import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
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
    },
    refreshTokenVersion:{
        type:Number,
        default:0,
        select:false
    }
},{timestamps:true})


userSchema.pre("save",function(){
 if(!this.isModified("password")) return

 this.password = bcrypt.hashSync(this.password,10)
})

userSchema.methods.comparePassword = function(password) {
    return bcrypt.compare(password, this.password);
};

const userModel = mongoose.model("users",userSchema)

export default userModel