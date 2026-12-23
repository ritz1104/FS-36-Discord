import jwt from "jsonwebtoken";

const signToken = (payload, expiresIn) =>
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });

export const generateAccessToken = (id) =>
    signToken({ id, type: "access" }, "15min");

export const generateRefreshToken = (id, version) =>
    signToken({ id, type: "refresh", tokenVersion: version }, "2d");

export const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);