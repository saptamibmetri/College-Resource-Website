
const express = require("express");
const router = express.Router();
const Subject = require("../../models/subjects");


router.get("/",async (req,res)=>{
    const subjects = await Subject.find({});
    res.render("admin/adminSub.ejs",{subjects})
    
});

router.get("/new" , async (req,res)=>{
    const subjects = await Subject.find({});
    res.render("admin/newsubject.ejs",{subjects})
});

router.post("/",async(req,res)=>{
    let {name,icon,description} =req.body;
    let newdata = new Subject({
        name : name , 
        icon : icon ,
        description :description
    })
    newdata.save()
    .then((result)=>{
        console.log("chat saved")
    })
    .catch((error)=>{
        console.log(error)
    })
    res.redirect("/admin/subject")
})


module.exports = router;

