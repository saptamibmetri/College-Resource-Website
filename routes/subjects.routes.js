const express = require("express");
const router = express.Router();
// GET all posts


router.get("/", (req, res) => {
  res.send("All Subjects 😎");
});

module.exports = router;