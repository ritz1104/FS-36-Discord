import ImageKit from "imagekit";
import { randomUUID } from "node:crypto";
import path from "node:path";
import ApiError from "../utils/ApiError.js";

let imagekit;

const getImageKitClient = () => {
    const { IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, IMAGEKIT_URL_ENDPOINT } = process.env;
    if (!IMAGEKIT_PUBLIC_KEY || !IMAGEKIT_PRIVATE_KEY || !IMAGEKIT_URL_ENDPOINT) {
        throw new ApiError(500, "ImageKit environment variables are not configured");
    }

    if (!imagekit) {
        imagekit = new ImageKit({
            publicKey: IMAGEKIT_PUBLIC_KEY,
            privateKey: IMAGEKIT_PRIVATE_KEY,
            urlEndpoint: IMAGEKIT_URL_ENDPOINT
        });
    }
    return imagekit;
};

export const sendFiles = async (file) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const result = await getImageKitClient().upload({
        file: file.buffer,
        fileName: `avatar-${randomUUID()}${extension}`,
        folder: "/avatars"
    });
    return result.url;
};
