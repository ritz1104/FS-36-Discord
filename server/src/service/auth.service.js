import {
    createUser,
    findUserByEmail,
    findUserByEmailWithPassword,
    findUserById,
    updateRefreshTokenVersion
} from "../dao/auth.dao.js";
import { sendFiles } from "../config/imagekit.config.js";
import ApiError from "../utils/ApiError.js";
import {
    generateAccessToken,
    generateRefreshToken,
    verifyToken
} from "../utils/token.js";

const publicUser = (user) => {
    const data = user.toObject();
    delete data.password;
    delete data.refreshTokenVersion;
    return data;
};

const createTokens = (user) => ({
    accessToken: generateAccessToken(user._id),
    refreshToken: generateRefreshToken(user._id, user.refreshTokenVersion ?? 0)
});

export const registerUser = async (data, avatarFile) => {
    const { name, email, password } = data;

    const alreadyExists = await findUserByEmail(email);
    if (alreadyExists) {
        throw new ApiError(409, "User already exists");
    }

    const avatar = avatarFile ? await sendFiles(avatarFile) : undefined;
    const user = await createUser({
        name,
        email,
        password,
        ...(avatar && { avtar: avatar })
    });

    return { user: publicUser(user), ...createTokens(user) };
};

export const loginUser = async (email, password) => {
    const user = await findUserByEmailWithPassword(email);
    if (!user || !user.password || !await user.comparePassword(password)) {
        throw new ApiError(401, "Invalid email or password");
    }

    const updatedUser = await updateRefreshTokenVersion(user._id);
    if (!updatedUser) {
        throw new ApiError(401, "Invalid email or password");
    }

    return { user: publicUser(user), ...createTokens(updatedUser) };
};

export const refreshAccessToken = async (token) => {
    let payload;
    try {
        payload = verifyToken(token);
    } catch {
        throw new ApiError(401, "Invalid or expired refresh token");
    }

    if (payload.type !== "refresh" || !Number.isInteger(payload.tokenVersion)) {
        throw new ApiError(401, "Invalid refresh token");
    }

    const user = await findUserById(payload.id);
    if (!user || (user.refreshTokenVersion ?? 0) !== payload.tokenVersion) {
        throw new ApiError(401, "Invalid or revoked refresh token");
    }

    return generateAccessToken(user._id);
};

export const logoutUser = async (userId) => {
    await updateRefreshTokenVersion(userId);
};

export const getUserById = async (id) => {
    const user = await findUserById(id);
    if (!user) {
        throw new ApiError(404, "User not found");
    }
    return publicUser(user);
};
