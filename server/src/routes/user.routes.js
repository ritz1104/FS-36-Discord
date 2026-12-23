import express from "express";
import {
    changePassword,
    getProfile,
    searchUser,
    updateAvatar,
    updateProfile
} from "../controller/user.controller.js";
import { isLoggedIn } from "../middleware/auth.middleware.js";
import { uploadAvatarFile } from "../middleware/avatarUpload.middleware.js";

const router = express.Router();

router.get("/search", searchUser);
router.get("/profile/:id", getProfile);
router.patch("/profile", isLoggedIn, updateProfile);
router.patch("/avatar", isLoggedIn, uploadAvatarFile, updateAvatar);
router.patch("/change-password", isLoggedIn, changePassword);

export default router;
