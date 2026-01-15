const express = require("express");
const router = express.Router();
const Subject = require("../models/subjects");

router.get("/",async (req,res)=>{
    // const subjects = await Subject.find({});
   res.send("hi admin")
});

module.exports = router;