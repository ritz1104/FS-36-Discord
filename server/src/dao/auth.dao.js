import userModel from "../model/user.model.js";


export const createUser = async (data)=>{
    return await userModel.create(data)
}

export const findUserByEmail = async (email)=>{
  return await userModel.findOne({email})

}

export const findUserByEmailWithPassword = async (email) => {
    return userModel.findOne({ email }).select("+password +refreshTokenVersion");
};

export const findUserById = async (id) => {
    return userModel.findById(id);
};

export const advanceRefreshTokenVersion = async (id, currentVersion) => {
    return userModel.findOneAndUpdate(
        { _id: id, refreshTokenVersion: currentVersion },
        { $inc: { refreshTokenVersion: 1 } },
        { new: true }
    ).select("+refreshTokenVersion");
};

export const invalidateRefreshTokens = async (id) => {
    return userModel.findByIdAndUpdate(
        id,
        { $inc: { refreshTokenVersion: 1 } },
        { new: true }
    ).select("+refreshTokenVersion");
};