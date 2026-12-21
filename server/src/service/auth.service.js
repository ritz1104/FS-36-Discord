import {
    advanceRefreshTokenVersion,
    createUser,
    findUserByEmail,
    findUserByEmailWithPassword,
    findUserById,
    invalidateRefreshTokens
} from "../dao/auth.dao.js";
import { sendFiles } from "../config/imagekit.config.js";
import ApiError from "../utils/ApiError.js";
import { generateToken, verifyToken } from "../utils/token.js";

const publicUser = (user) => {
    const data = user.toObject();
    delete data.password;
    delete data.refreshTokenVersion;
    return data;
};

const createTokenPair = (user) => ({
    accessToken: generateToken(user._id, "15min", "access"),
    refreshToken: generateToken(
        user._id,
        "2d",
        "refresh",
        user.refreshTokenVersion ?? 0
    )
});

export const registerUser = async (data, avatarFile) => {
    const { name, email, password } = data;
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !password
    ) {
        throw new ApiError(400, "Name, email, and password are required");
    }

    const normalizedEmail = email.trim().toLowerCase();
    const alreadyExists = await findUserByEmail(normalizedEmail);
    if (alreadyExists) {
        throw new ApiError(409, "User already exists");
    }

    const avatar = avatarFile ? await sendFiles(avatarFile) : undefined;
    const user = await createUser({
        name,
        email: normalizedEmail,
        password,
        ...(avatar && { avtar: avatar })
    });
    const tokens = createTokenPair(user);

    return { user: publicUser(user), ...tokens };
};

export const loginUser = async (email, password) => {
    if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
        throw new ApiError(400, "Email and password are required");
    }

    const user = await findUserByEmailWithPassword(email.trim().toLowerCase());
    if (!user || !user.password || !await user.comparePassword(password)) {
        throw new ApiError(401, "Invalid email or password");
    }

    const tokenUser = await invalidateRefreshTokens(user._id);
    if (!tokenUser) {
        throw new ApiError(401, "Invalid email or password");
    }
    const tokens = createTokenPair(tokenUser);

    return { user: publicUser(user), ...tokens };
};

export const rotateRefreshToken = async (token) => {
    let payload;
    try {
        payload = verifyToken(token);
    } catch {
        throw new ApiError(401, "Invalid or expired refresh token");
    }

    if (payload.type !== "refresh" || !Number.isInteger(payload.tokenVersion)) {
        throw new ApiError(401, "Invalid refresh token");
    }

    const user = await advanceRefreshTokenVersion(payload.id, payload.tokenVersion);
    if (!user) {
        throw new ApiError(401, "Refresh token has already been used or revoked");
    }

    const tokens = createTokenPair(user);
    return { accessToken: tokens.accessToken, refreshToken: tokens.refreshToken };
};

export const changeUserPassword = async (userId, currentPassword, newPassword) => {
    if (typeof currentPassword !== "string" || typeof newPassword !== "string" || !currentPassword || !newPassword) {
        throw new ApiError(400, "Current and new passwords are required");
    }
    if (newPassword.length < 8) {
        throw new ApiError(400, "New password must be at least 8 characters");
    }

    const user = await findUserById(userId);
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
    await invalidateRefreshTokens(userId);
};

export const logoutUser = async (userId) => {
    await invalidateRefreshTokens(userId);
};

export const getUserById = async (id) => {
    const user = await findUserById(id);
    if (!user) {
        throw new ApiError(404, "User not found");
    }
    return publicUser(user);
};
