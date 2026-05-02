import { v2 as cloudinary } from "cloudinary";
import sharp from "sharp";
import { argv } from "process";
import { tmpdir } from "os";
import { join } from "path";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const filePath = argv[2];
const publicId = argv[3] || "oolala/upload";

if (!filePath) {
  console.error("Usage: node scripts/compress-upload.mjs <file-path> [public-id]");
  process.exit(1);
}

const tmpPath = join(tmpdir(), `oolala-${Date.now()}.jpg`);

console.log("Compressing...");
await sharp(filePath)
  .jpeg({ quality: 85 })
  .toFile(tmpPath);

const { size } = await sharp(tmpPath).metadata();
console.log("Compressed to:", (await import("fs")).statSync(tmpPath).size / 1024 / 1024, "MB");

console.log("Uploading...");
const result = await cloudinary.uploader.upload(tmpPath, {
  public_id: publicId,
  overwrite: true,
});

console.log("Uploaded:", result.secure_url);
console.log("Public ID:", result.public_id);
console.log("Dimensions:", result.width, "x", result.height);
