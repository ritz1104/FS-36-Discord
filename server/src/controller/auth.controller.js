import {
    loginUser,
    logoutUser,
    registerUser,
    rotateRefreshToken
} from "../service/auth.service.js";
import ApiError from "../utils/ApiError.js";

export const register = async (req, res) => {
    const data = await registerUser(req.body, req.file);

    res.cookie("accessToken", data.accessToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 15 * 60 * 1000
    });
    res.cookie("refreshToken", data.refreshToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 2 * 24 * 60 * 60 * 1000
    });

    return res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: {
            user: data.user,
            accessToken: data.accessToken
        }
    });
};

export const login = async (req, res) => {
    const data = await loginUser(req.body.email, req.body.password);
    res.cookie("accessToken", data.accessToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 15 * 60 * 1000
    });
    res.cookie("refreshToken", data.refreshToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 2 * 24 * 60 * 60 * 1000
    });

    return res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
            user: data.user,
            accessToken: data.accessToken
        }
    });
};

export const getMe = async (req, res) => {
    return res.status(200).json({
        success: true,
        data: { user: req.user }
    });
};

export const logout = async (req, res) => {
    await logoutUser(req.user._id);
    res.clearCookie("accessToken", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
    });
    res.clearCookie("refreshToken", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
    });

    return res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};

export const refreshToken = async (req, res) => {
    const token = req.cookies.refreshToken;
    if (!token) {
        throw new ApiError(401, "Refresh token is required");
    }

    const data = await rotateRefreshToken(token);
    res.cookie("accessToken", data.accessToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 15 * 60 * 1000
    });
    res.cookie("refreshToken", data.refreshToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 2 * 24 * 60 * 60 * 1000
    });

    return res.status(200).json({
        success: true,
        message: "Tokens refreshed successfully",
        data: { accessToken: data.accessToken }
    });
};
