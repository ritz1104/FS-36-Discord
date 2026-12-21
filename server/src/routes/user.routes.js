import express from "express";
import { changePassword } from "../controller/user.controller.js";
import { isLoggedIn } from "../middleware/auth.middleware.js";

const router = express.Router();

router.patch("/change-password", isLoggedIn, changePassword);

export default router;
