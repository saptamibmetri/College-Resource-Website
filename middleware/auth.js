// middleware/auth.js



const User = require("../models/user");
// =====================================================
// CHECK USER IS LOGGED IN
// =====================================================

const isLoggedIn = async (req, res, next) => {
  if (!req.session) {
    req.flash("error", "Please login first");
    return res.redirect("/login");
  }

  if (req.session.userId) {
    const user = await User.findById(req.session.userId);

    if (!user) {
      req.flash("error", "Please login first");
      return res.redirect("/login");
    }

    // Admins don't need branch/year/semester/section
    if (user.role === "admin") return next();

    const profileComplete = user.branch && user.year && user.semester && user.section;
    if (profileComplete) return next();

    req.session.verifiedPhone = user.phone;
    return res.redirect("/complete-profile");
  }

  if (req.session.verifiedPhone) {
    return res.redirect("/complete-profile");
  }

  req.flash("error", "Please login first");
  return res.redirect("/login");
};
// =====================================================
// CHECK ADMIN
// =====================================================



const isAdmin = async (req, res, next) => {
  try {

    // ==========================================
    // CHECK LOGIN
    // ==========================================

    if (!req.session || !req.session.userId) {
      req.flash("error", "Please login first");
      return res.redirect("/login");
    }


    // ==========================================
    // GET CURRENT USER FROM DATABASE
    // ==========================================

    const user = await User.findById(req.session.userId);

    if (!user) {
      req.flash("error", "User not found");

      req.session.destroy(() => {
        return res.redirect("/login");
      });

      return;
    }


    // ==========================================
    // CHECK ADMIN ROLE
    // ==========================================

    

    if (user.role !== "admin") {
      req.flash("error", "Access denied");
      return res.redirect("/");
    }


    // ==========================================
    // STORE CURRENT USER IN SESSION
    // ==========================================

    req.session.user = {
      id: user._id.toString(),
      name: user.name,
      phone: user.phone,
      role: user.role,
      isLoggedIn: true
    };


    next();

  } catch (error) {

    console.error("Admin Middleware Error:", error);

    return res.status(500).send("Server Error");
  }
};


// module.exports = isAdmin;


// =====================================================
// CHECK PROFILE COMPLETION
// =====================================================

const requireProfileComplete = (req, res, next) => {

  // No session
  if (!req.session) {
    return res.redirect("/login");
  }

  // Profile is incomplete
  if (req.session.verifiedPhone && !req.session.userId) {
    return res.redirect("/complete-profile");
  }

  // User is logged in and profile is complete
  if (req.session.userId) {
    return next();
  }

  // Not logged in
  return res.redirect("/login");
};


// =====================================================
// ALLOW PHONE-VERIFIED USER TO COMPLETE PROFILE
// =====================================================

const requirePhoneVerified = (req, res, next) => {

  // User has verified phone
  if (req.session && req.session.verifiedPhone) {
    return next();
  }

  // Already logged in
  if (req.session && req.session.userId) {
    return res.redirect("/");
  }

  // Not logged in
  return res.redirect("/login");
};


// =====================================================
// CHECK ADMIN AND REDIRECT
// =====================================================

const redirectAdmin = (req, res, next) => {

  // No logged-in user
  if (!req.session || !req.session.userId) {
    return res.redirect("/login");
  }

  // Admin
  if (req.session.user && req.session.user.role === "admin") {
    return res.redirect("/admin");
  }

  // Normal user
  next();
};


// =====================================================
// EXPORT
// =====================================================

module.exports = {
  isLoggedIn,
  isAdmin,
  requireProfileComplete,
  requirePhoneVerified,
  redirectAdmin
};