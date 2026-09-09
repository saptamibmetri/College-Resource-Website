const isUser = (req, res, next) => {
  if (!req.session.user || !req.session.user.isLoggedIn) {
    req.session.returnTo = req.originalUrl;

    return res.redirect("/login");
  }

  next();
};

module.exports = isUser;