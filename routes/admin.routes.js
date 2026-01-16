const express = require("express");
const router = express.Router();
const Subject = require("../models/subjects");

router.get("/",async (req,res)=>{
    const subjects = await Subject.find({});
    res.render("admin/admin.ejs",{subjects})
});

module.exports = router;