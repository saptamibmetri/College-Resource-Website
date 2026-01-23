const multer = require("multer");

// store file in memory (needed for Cloudinary)
const storage = multer.memoryStorage();

// file filter
const fileFilter = (req, file, cb) => {
  const allowedExt = /pdf|ppt|pptx/;
  const ext = allowedExt.test(file.originalname.toLowerCase());

  if (ext) {
    cb(null, true);
  } else {
    cb(new Error("Only PDF / PPT / PPTX files allowed"));
  }
};

// multer instance
const upload = multer({
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB
  },
  fileFilter,
});

module.exports = upload;
