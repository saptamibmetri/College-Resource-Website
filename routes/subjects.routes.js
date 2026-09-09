const express = require("express");
const router = express.Router();
const Subject = require("../models/subjects");
const User = require("../models/user");


const { isLoggedIn, requireProfileComplete } = require("../middleware/auth");
// GET all posts

router.get(
  "/",
  isLoggedIn,
  requireProfileComplete,
  async (req, res) => {

    try {

      console.log("SESSION:", req.session);

      const user = await User.findById(req.session.userId);

      console.log("USER:", user);

      if (!user) {
        return res.redirect("/login");
      }

    

      const subjects = await Subject.find({
        branch: user.branch,
        year: user.year
      });

   

      res.render("subjects/index", {
        subjects,
        user
      });

    } catch (error) {

      console.error("SUBJECT ERROR:", error);

      res.status(500).send("Error loading subjects");
    }
  }
);



module.exports = router;