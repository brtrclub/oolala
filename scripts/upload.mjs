import { v2 as cloudinary } from "cloudinary";
import { argv } from "process";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const filePath = argv[2];
const publicId = argv[3] || "oolala/upload";

if (!filePath) {
  console.error("Usage: node scripts/upload.mjs <file-path> [public-id]");
  process.exit(1);
}

if (!process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
  console.error("Missing CLOUDINARY_API_KEY or CLOUDINARY_API_SECRET in .env.local");
  process.exit(1);
}

const result = await cloudinary.uploader.upload(filePath, {
  public_id: publicId,
  overwrite: true,
});

console.log("Uploaded:", result.secure_url);
console.log("Public ID:", result.public_id);
