import userModel from "../model/user.model.js";
import { registerUser } from "../service/auth.service.js";

export const resgiter = async (req,res)=>{

try {
   

const data = await registerUser(req.body)

res.cookie("accessToken",data.accessToken,{
    httpOnly:true,
    sameSite:"lax",
    secure:true,
    maxAge:15*60*1000
})

res.cookie("refreshToken",data.refreshToken,{
     httpOnly:true,
    sameSite:"lax",
    secure:true,
    maxAge:2*24*60*60*1000
})

return res.status(201).json({
    success:true,
    message:"user register succesfully",
    data:{
        user:data.user,
        accessToken : data.accessToken
    }
})
} catch (error) {
    return res.status(500).json({
    success:false,
    error:error.message
})
}

}