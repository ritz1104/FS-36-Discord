import {
    changeUserPassword,
    getUserProfile,
    searchUsers,
    updateUserAvatar,
    updateUserProfile
} from "../service/user.service.js";
import {
    changePasswordSchemaValidation,
    profileIdSchemaValidation,
    searchUserSchemaValidation,
    updateProfileSchemaValidation
} from "../validators/user.validator.js";

export const getProfile = async (req, res) => {
    const { id } = profileIdSchemaValidation.parse(req.params);
    const user = await getUserProfile(id);

    return res.status(200).json({
        success: true,
        data: { user }
    });
};

export const updateProfile = async (req, res) => {
    const data = updateProfileSchemaValidation.parse(req.body);
    const user = await updateUserProfile(req.user._id, data);

    return res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        data: { user }
    });
};

export const searchUser = async (req, res) => {
    const { query } = searchUserSchemaValidation.parse(req.query);
    const users = await searchUsers(query);

    return res.status(200).json({
        success: true,
        data: { users }
    });
};

export const changePassword = async (req, res) => {
    const { currentPassword, newPassword } = changePasswordSchemaValidation.parse(req.body);
    await changeUserPassword(req.user._id, currentPassword, newPassword);

    return res.status(200).json({
        success: true,
        message: "Password changed successfully"
    });
};

export const updateAvatar = async (req, res) => {
    const user = await updateUserAvatar(req.user._id, req.file);

    return res.status(200).json({
        success: true,
        message: "Profile picture updated successfully",
        data: { user }
    });
};
