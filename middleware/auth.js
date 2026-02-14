

// middleware/auth.js
module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.flash("error", "Please login first");
    return res.redirect("/login");
  }
  next();
};

module.exports.isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    req.flash("error", "Access denied");
    return res.redirect("/login");
  }
  next();
};

module.exports.requireProfileComplete = (req, res, next) => {
  if (!req.user.phone || !req.user.section) {
    return res.redirect("/complete-profile");
  }
  next();
};