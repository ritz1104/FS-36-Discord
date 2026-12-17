import userModel from "../model/user.model.js";


export const create = async (data)=>{
    return await userModel.create(data)
}

export const findUserByEmail = async (email)=>{
  return await userModel.findOne({email})

}