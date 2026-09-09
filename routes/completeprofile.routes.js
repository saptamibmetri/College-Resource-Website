const express = require("express");
const router = express.Router();
const User = require("../models/user");

// ===============================
// GET - Complete Profile Page
// ===============================
router.get("/complete-profile", async (req, res) => {
  // Only accessible if phone is verified but profile isn't complete yet
  if (!req.session || !req.session.verifiedPhone) {
    return res.redirect("/login");
  }

  res.render("complete-profile.ejs");
});


router.post("/complete-profile", async (req, res) => {
  try {

    // ============================================
    // 1. Check phone verification
    // ============================================

    if (!req.session || !req.session.verifiedPhone) {
      return res.redirect("/login");
    }

    // ============================================
    // 2. Get verified phone
    // ============================================

    const phone = req.session.verifiedPhone;

    // ============================================
    // 3. Get form data
    // ============================================

    const {
      branch,
      year,
      semester,
      section
    } = req.body;

    // ============================================
    // 4. Validate form
    // ============================================

    if (!branch || !year || !semester || !section) {
      return res.status(400).send("Please fill all profile details");
    }

    // ============================================
    // 5. Find user
    // ============================================

    const user = await User.findOne({ phone });

    if (!user) {
      return res.status(404).send("User not found");
    }

    // ============================================
    // 6. Save profile
    // ============================================

    user.branch = branch;
    user.year = year;
    user.semester = semester;
    user.section = section;

    await user.save();

    // ============================================
    // 7. Create FULL login session
    // ============================================

    req.session.userId = user._id;

    req.session.user = {
      id: user._id,
      name: user.name,
      phone: user.phone,
      role: user.role || "user"
    };

    // ============================================
    // 8. Remove temporary verification session
    // ============================================

    delete req.session.verifiedPhone;

    // ============================================
    // 9. Save session before redirect
    // ============================================

    req.session.save((err) => {

      if (err) {
        console.error("Session save error:", err);
        return res.status(500).send("Could not save session");
      }

      // ==========================================
      // CHANGE THIS TO YOUR SUBJECTS URL
      // ==========================================

      return res.redirect("/subjects");
    });

  } catch (error) {

    console.error("Complete Profile Error:", error);

    return res.status(500).send("Something went wrong");
  }
});



module.exports = router;