import { changeUserPassword } from "../service/auth.service.js";

export const changePassword = async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    await changeUserPassword(req.user._id, currentPassword, newPassword);

    return res.status(200).json({
        success: true,
        message: "Password changed successfully"
    });
};
