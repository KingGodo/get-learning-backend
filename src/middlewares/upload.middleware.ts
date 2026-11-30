import multer from "multer";
import { AppError } from "../common/errors/AppError.js";

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const storage = multer.memoryStorage();

const IMAGE_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export const IMAGE_UPLOAD_MAX_BYTES = 5 * 1024 * 1024;

export const uploadImage = multer({
  storage,
  limits: { fileSize: IMAGE_UPLOAD_MAX_BYTES },
  fileFilter: (_req, file, cb) => {
    if (!IMAGE_MIME_TYPES.has(file.mimetype)) {
      cb(
        new AppError(
          "That file type is not supported. Save the photo as JPEG, PNG, or WebP and try again.",
          400,
        ),
      );
      return;
    }
    cb(null, true);
  },
});

export const uploadDocument = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(new AppError("Only PDF and Word documents are allowed", 400));
      return;
    }
    cb(null, true);
  },
});
