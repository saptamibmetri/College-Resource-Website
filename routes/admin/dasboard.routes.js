
const express = require("express");
const router = express.Router();

const {isLoggedIn} = require("../../middleware/auth");
const {isAdmin} = require("../../middleware/auth");
const {requireProfileComplete} = require("../../middleware/auth");

router.get("/",isAdmin,isLoggedIn,requireProfileComplete,async (req,res)=>{
    res.render("dashboard.ejs")
});
module.exports = router;