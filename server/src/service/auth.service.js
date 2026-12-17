import { createUser, findUserByEmail } from "../dao/auth.dao.js"
import { generateToken } from "../utils/token.js"

export const registerUser = async (data)=>{
const {email} = data
const alreadyExists = await findUserByEmail(email)

if(alreadyExists) {
    throw Error("user already exist")
}

const user = await createUser(data)

const accessToken = generateToken(user._id,"15min")
const refreshToken = generateToken(user._id,"2d")

return {
    user,
    accessToken,
    refreshToken
}

}