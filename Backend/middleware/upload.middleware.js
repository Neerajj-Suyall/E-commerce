import multer from "multer";

const storage =  multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

   filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e6)}-${file.originalname}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"), false);
  }
};



const upload = multer({
  storage, 
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // har image max 5MB
});

export const uploadProductImages = upload.array("images", 10);