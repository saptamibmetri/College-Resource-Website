const express = require("express");
const router = express.Router();
const adminAuth = require("../../firebaseAdmin"); // this is already the Auth instance
const User = require("../../models/user");

router.post("/login", async (req, res) => {
  const { token, name } = req.body;

  if (!token) {
    return res.status(400).json({
      success: false,
      message: "Token is required",
    });
  }

  try {
    // Verify Firebase ID Token
    // NOTE: firebaseAdmin.js exports the Auth instance (getAuth()) directly,
    // NOT the admin namespace — so we call verifyIdToken() straight on it,
    // not admin.auth().verifyIdToken(). Calling admin.auth() here was
    // throwing "admin.auth is not a function", which was being swallowed
    // by the catch block below and reported as a generic 401 "Invalid token".
    const decodedToken = await adminAuth.verifyIdToken(token);

    const phone = decodedToken.phone_number;

    if (!phone) {
      return res.status(400).json({
        success: false,
        message: "Phone number not found",
      });
    }

    // Find existing user
    let user = await User.findOne({ phone });
    


    if (!user) {
      // Create new user
      user = await User.create({
        phone,
        name: name || "",
      });

      // console.log("✅ New User Created:", user);
    } else {
      // Update name if provided and not already saved
      if (name && !user.name) {
        user.name = name;
        await user.save();
      }
    }

    // ============================================
    // Check if profile is complete
    // ============================================
    const profileComplete = !!(
      user.branch &&
      user.year &&
      user.semester &&
      user.section
    );

    if (!profileComplete) {
      // Mark phone as verified, but don't fully log them in yet
      req.session.verifiedPhone = phone;

      return req.session.save((err) => {
        if (err) {
          console.error("Session save error:", err);
          return res.status(500).json({
            success: false,
            message: "Session error",
          });
        }

        return res.json({
          success: true,
          redirectTo: "/complete-profile",
        });
      });
    }

    // ============================================
    // Profile already complete → full login
    // ============================================
    req.session.userId = user._id;
    req.session.user = {
      id: user._id,
      name: user.name,
      phone: user.phone,
      role: user.role,
      isLoggedIn: true,
    };

    // Get the page the user wanted before login
    const redirectTo = req.session.returnTo || "/";

    // Remove it from the session after using it
    delete req.session.returnTo;

    req.session.save((err) => {
      if (err) {
        console.error("Session save error:", err);
        return res.status(500).json({
          success: false,
          message: "Session error",
        });
      }

      res.json({
        success: true,
        redirectTo,
        user: {
          id: user._id,
          name: user.name,
          phone: user.phone,
        },
      });
    });
  } catch (error) {
    console.error("Login verification error:", error);

    res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
});

module.exports = router;