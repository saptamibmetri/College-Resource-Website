const multer = require("multer");

const storage = multer.memoryStorage(); // ✅ REQUIRED

const fileFilter = (req, file, cb) => {
  const allowedExt = /pdf|ppt|pptx/;
  const ext = allowedExt.test(file.originalname.toLowerCase());

  if (ext) cb(null, true);
  else cb(new Error("Only PDF / PPT / PPTX files allowed"));
};

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter,
});

module.exports = upload;
