import ApiError from "../utils/ApiError.js";
import { getUserById } from "../service/auth.service.js";
import { verifyToken } from "../utils/token.js";

export const isLoggedIn = async (req, res, next) => {
    const token = req.cookies?.accessToken;
    if (!token) {
        throw new ApiError(401, "Access token is required");
    }

    let payload;
    try {
        payload = verifyToken(token);
    } catch {
        throw new ApiError(401, "Invalid or expired access token");
    }

    if (payload.type !== "access") {
        throw new ApiError(401, "Invalid access token");
    }

    req.user = await getUserById(payload.id);
    return next();
};
