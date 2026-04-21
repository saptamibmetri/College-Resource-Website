const express = require("express");
const router = express.Router();
const User = require("../../models/user")
const passport = require("passport");

const { isLoggedIn } = require("../../middleware/auth"); // ✅ ADD THIS
router.get("/signup",(req,res)=>{
   res.render("signup.ejs")
});

router.post("/signup", async (req, res , next) => {
  try {
    const { name, email, password } = req.body;
    const newUser = new User({ name, email });
    const newuser= await User.register(newUser, password);
    req.logIn(newuser,(err)=>{
      if(err){
        return next(err)
      }
     res.redirect("/complete-profile");
    })
   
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


router.get("/complete-profile", isLoggedIn, (req, res) => {
  if (req.user.phone && req.user.section) {
    return res.redirect("/dashboard");
  }
  res.render("complete-profile");
});

router.post("/complete-profile", isLoggedIn, async (req, res) => {
  const { phone, section, branch, year } = req.body;

  const validSections = ["A","B","C","D","E","F","G","H","I","J"];
  const validBranches = ["CSE", "SEMICONDUCTOR", "MECH", "CIVIL", "BBA", "BCA", "BIOENGINEERING"]; // customize
  const validYears = ["1","2","3","4"]; // or ["FY","SY","TY","Final"]

  // ✅ Phone validation
  if (!/^[0-9]{10}$/.test(phone)) {
    req.flash("error", "Invalid phone number");
    return res.redirect("/complete-profile");
  }

  // ✅ Section validation
  if (!validSections.includes(section)) {
    req.flash("error", "Invalid section");
    return res.redirect("/complete-profile");
  }

  // ✅ Branch validation
  if (!validBranches.includes(branch)) {
    req.flash("error", "Invalid branch");
    return res.redirect("/complete-profile");
  }

  // ✅ Year validation
  if (!validYears.includes(year)) {
    req.flash("error", "Invalid year");
    return res.redirect("/complete-profile");
  }

  try {
    // ✅ Save all fields
    req.user.phone = phone;
    req.user.section = section;
    req.user.branch = branch;
    req.user.year = year;

    await req.user.save();

    req.flash("success", "Profile completed successfully");
    return res.redirect("/home");

  } catch (err) {
    console.error(err);
    req.flash("error", "Something went wrong");
    return res.redirect("/complete-profile");
  }
});


router.get("/logout",(req,res,next)=>{
  req.logout((err)=>{
    if (err) {
      next(err);
    }
    req.flash("success","You are logged out")
    res.redirect("/home");
  })
});


module.exports = router;

