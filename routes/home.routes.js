const express = require("express");
const router = express.Router();
const Subject = require("../models/subjects");
// GET all posts

router.get("/home", async (req, res) => {
      res.render("home.ejs",)
});

module.exports = router;
