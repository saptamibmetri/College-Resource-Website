
const express = require("express");
const router = express.Router();
const Subject = require("../../models/subjects");
const {isLoggedIn} = require("../../middleware/auth");
const {isAdmin} = require("../../middleware/auth");
const {requireProfileComplete} = require("../../middleware/auth");

router.use(isLoggedIn, isAdmin , requireProfileComplete);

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
    let newdata = await new Subject({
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

router.get("/:id/edit", async(req,res)=>{
    let {id}= req.params;
    let subject = await Subject.findById(id)
    res.render("admin/editsub.ejs",{subject})
})

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, icon, description } = req.body;
  await Subject.findByIdAndUpdate(id, {
    name,
    icon,
    description
  });
  res.redirect("/admin/subject");

});

router.delete("/:id", async (req,res)=>{
    const {id} = req.params;
    let subject = await Subject.findByIdAndDelete(id);
    res.redirect("/admin/subject");
})

module.exports = router;

