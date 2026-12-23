import {
    loginUser,
    logoutUser,
    refreshAccessToken,
    registerUser
} from "../service/auth.service.js";
import {
    loginSchemaValidation,
    refreshTokenSchemaValidation,
    registerSchemaValidation
} from "../validators/auth.validator.js";

export const register = async (req, res) => {
    const data = registerSchemaValidation.parse(req.body);
    const userData = await registerUser(data, req.file);

    res.cookie("accessToken", userData.accessToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 15 * 60 * 1000
    });
    res.cookie("refreshToken", userData.refreshToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 2 * 24 * 60 * 60 * 1000
    });

    return res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: {
            user: userData.user,
            accessToken: userData.accessToken
        }
    });
};

export const login = async (req, res) => {
    const { email, password } = loginSchemaValidation.parse(req.body);
    const data = await loginUser(email, password);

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
    const { refreshToken: token } = refreshTokenSchemaValidation.parse({
        refreshToken: req.cookies?.refreshToken
    });
    const accessToken = await refreshAccessToken(token);
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 15 * 60 * 1000
    });

    return res.status(200).json({
        success: true,
        message: "Access token regenerated successfully"
    });
};
