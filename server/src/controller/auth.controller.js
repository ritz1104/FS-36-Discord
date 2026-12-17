import userModel from "../model/user.model.js";
import { registerUser } from "../service/auth.service.js";

const resgiter = async (req,res)=>{

try {
    const data = req.body

const user = registerUser(data)

return res.status(201).json({
    success:true,
    message:"user register succesfully"
})
} catch (error) {
    return res.status(500).json({
    success:false,
    error:error.message
})
}

}