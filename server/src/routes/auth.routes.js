import express from "express";
import {
    getMe,
    login,
    logout,
    refreshToken,
    register
} from "../controller/auth.controller.js";
import { isLoggedIn } from "../middleware/auth.middleware.js";
import { uploadAvatarFile } from "../middleware/avatarUpload.middleware.js";

const router = express.Router();

router.post("/register", uploadAvatarFile, register);
router.post("/login", login);
router.get("/getme", isLoggedIn, getMe);
router.post("/logout", isLoggedIn, logout);
router.post("/refresh-token", refreshToken);

export default router;
