const express = require("express");
const router = express.Router();
const User = require("../../models/user")
const passport = require("passport");


router.get("/signup",(req,res)=>{
   res.render("signup.ejs",{ error: req.flash("error") })
});

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const newUser = new User({ name, email });
    await User.register(newUser, password);
    res.redirect("/home");
  } catch (err) {
    console.error(err);
    req.flash("error", err.message);
    res.redirect("/signup");
  }
});

router.get("/login",(req,res)=>{
   res.render("login.ejs")
});

router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {

    console.log("INFO OBJECT:", info); // 👈 ADD THIS ONCE

    if (err) {
      req.flash("error", "Something went wrong.");
      return res.redirect("/login");
    }

   if (!user) {
  const errorMsg =
    info instanceof Error
      ? info.message
      : info?.message || "Invalid email or password";

  req.flash("error", errorMsg);
  return res.redirect("/login");
}

    req.logIn(user, err => {
      if (err) {
        req.flash("error", "Login failed.");
        return res.redirect("/login");
      }

      if (user.role === "admin") return res.redirect("/admin/subject");
      res.redirect("/home");
    });

  })(req, res, next);
});



module.exports = router;

