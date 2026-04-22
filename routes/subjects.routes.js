const express = require("express");
const router = express.Router();
const Subject = require("../models/subjects");

const { isLoggedIn, requireProfileComplete } = require("../middleware/auth");
// GET all posts

router.get("/",  isLoggedIn, requireProfileComplete ,  async  (req, res) => {
  try {
    const user = req.user;

    // ✅ Safety check
    if (!user.branch || !user.year) {
      return res.redirect("/complete-profile");
    }

    // ✅ Filter subjects based on user
    const subjects = await Subject.find({
      branch: user.branch,
      year: user.year
    });

    res.render("subjects/index", { subjects });

  } catch (err) {
    console.log(err);
    res.send("Error loading subjects");
  }
});


module.exports = router;