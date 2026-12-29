const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

// Cloudinary ko .env credentials se connect karna
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
});

// Upload hone wali files kis folder aur format me save hongi
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "staynest_DEV",
        allowedFormats: ["png", "jpg", "jpeg", "webp"],
    },
});

module.exports = {
    cloudinary,
    storage,
};