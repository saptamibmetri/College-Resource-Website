const express = require("express");
const router = express.Router();
const Subject = require("../models/subjects");
const {isLoggedIn} = require("../middleware/auth");

// GET all posts

router.get("/",isLoggedIn, async (req, res) => {
  const subjects = await Subject.find({});
  res.render("subjects/index",{subjects});
});
module.exports = router;