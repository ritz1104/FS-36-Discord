import userModel from "../model/user.model.js";


export const createUser = async (data)=>{
    return await userModel.create(data)
}

export const findUserByEmail = async (email)=>{
  return await userModel.findOne({email})

}

export const findUserByEmailWithPassword = async (email) => {
    return userModel.findOne({ email }).select("+password");
};

export const findUserById = async (id) => {
    return userModel.findById(id);
};

export const updateRefreshTokenVersion = async (id) => {
    return userModel.findByIdAndUpdate(
        id,
        { $inc: { refreshTokenVersion: 1 } },
        { new: true }
    );
};

export const updateUserById = async (id, data) => {
    return userModel.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    });
};

export const findUsersByName = async (namePattern) => {
    return userModel.find({ name: { $regex: namePattern, $options: "i" } })
        .select("name avtar");
};