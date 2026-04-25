import { v2 as cloudinary } from 'cloudinary';
import "dotenv/config"; // Backup check for this specific file

// Explicitly call config
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
    secure: true
});

// Add this log to your terminal to see if the key is actually loading
console.log("Configuring Cloudinary with Key:", process.env.API_KEY ? "FOUND" : "NOT FOUND");

export default cloudinary;