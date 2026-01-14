const express = require("express");
const router = express.Router();
const Subject = require("../models/subjects");
// GET all posts



router.get("/", async (req, res) => {
  const subjects = await Subject.find({});
  res.render("subjects/index",{subjects})
});


module.exports = router;