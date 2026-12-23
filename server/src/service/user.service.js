import {
    findUserByEmailWithPassword,
    findUserById,
    findUsersByName,
    updateRefreshTokenVersion,
    updateUserById
} from "../dao/auth.dao.js";
import { sendFiles } from "../config/imagekit.config.js";
import ApiError from "../utils/ApiError.js";

const publicUser = (user) => {
    const data = user.toObject();
    delete data.password;
    delete data.refreshTokenVersion;
    return data;
};

export const getUserProfile = async (id) => {
    const user = await findUserById(id);
    if (!user) {
        throw new ApiError(404, "User not found");
    }
    return publicUser(user);
};

export const updateUserProfile = async (id, data) => {
    const user = await updateUserById(id, data);
    if (!user) {
        throw new ApiError(404, "User not found");
    }
    return publicUser(user);
};

export const searchUsers = async (query) => {
    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return findUsersByName(escapedQuery);
};

export const changeUserPassword = async (id, currentPassword, newPassword) => {
    const user = await findUserById(id);
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    const userWithPassword = await findUserByEmailWithPassword(user.email);
    if (!userWithPassword || !userWithPassword.password) {
        throw new ApiError(400, "Password is not set for this account");
    }
    if (!await userWithPassword.comparePassword(currentPassword)) {
        throw new ApiError(401, "Current password is incorrect");
    }

    userWithPassword.password = newPassword;
    await userWithPassword.save();
    await updateRefreshTokenVersion(id);
};

export const updateUserAvatar = async (id, file) => {
    if (!file) {
        throw new ApiError(400, "Profile picture is required");
    }

    const avatar = await sendFiles(file);
    const user = await updateUserById(id, { avtar: avatar });
    if (!user) {
        throw new ApiError(404, "User not found");
    }
    return publicUser(user);
};
