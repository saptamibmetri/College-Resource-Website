const express = require("express");
const router = express.Router();
const Module = require("../models/module");
const Subject = require("../models/subjects");
const Resource = require("../models/resource"); 
const { models } = require("mongoose");
const { isLoggedIn, requireProfileComplete } = require("../middleware/auth");


router.get("/:id",isLoggedIn,requireProfileComplete,async(req,res)=>{
    let {id} = req.params;
    let subject = await Subject.findById(id)
    let modules = await Module.find({subjectId:id})
    let resources = await Resource.find({subjectid:id}).lean();
   res.render("subjects/resoureses.ejs",{subject,modules, resources: JSON.stringify(resources)})
});
module.exports = router;
