import { create, findUserByEmail } from "../dao/auth.dao.js"

export const registerUser = async (data)=>{
const {email} = data
const alreadyExists = await findUserByEmail(email)

if(alreadyExists) {
    throw Error("user already exist")
}

const user = await create(data)

return user

}