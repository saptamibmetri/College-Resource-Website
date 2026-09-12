const express = require("express");
const router = express.Router();


// Pro page — converted from src/routes/pro.tsx
router.get("/pro", (req, res) => {
  res.render("pro.ejs");
});

// Pro Plus page — converted from src/routes/proplus.tsx
router.get("/proplus", (req, res) => {
  res.render("proplus.ejs");
});

module.exports = router;
