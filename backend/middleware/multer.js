import multer from "multer";
import fs from "fs";
import path from "path";

// folder path
const uploadDir = "uploads/";

// create folder if not exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir); // ✅ save in uploads/
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName); // ✅ avoid duplicate names
  }
});

const upload = multer({ storage });

export default upload;