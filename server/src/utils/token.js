import jwt from "jsonwebtoken";

export const generateToken = (id, time, type, tokenVersion) => {
    const payload = { id, type };
    if (type === "refresh") {
        payload.tokenVersion = tokenVersion;
    }

    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: time });
};

export const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);