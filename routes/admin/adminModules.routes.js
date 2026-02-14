const express = require("express");
const router = express.Router();
const Module = require("../../models/module");
const Subject = require("../../models/subjects");

const {isLoggedIn} = require("../../middleware/auth");
const {isAdmin} = require("../../middleware/auth");
const {requireProfileComplete} = require("../../middleware/auth");
router.use(isLoggedIn, isAdmin,requireProfileComplete);


router.get("/:id/module/new", async (req, res) => {
  const { id } = req.params; 
  let subject = await Subject.findById(id);
  let modules = await Module.find({ subjectId: id });
  
  res.render("admin/adminmodule.ejs",{subject,modules});
});

router.post("/:id/module/new", async(req,res)=>{
  const { id } = req.params;
  let { modulename } = req.body;
  let newmodule  = await new Module({
        modulename :modulename,
        subjectId : id
  })
  newmodule.save();
    res.redirect(`/admin/subject/${id}/module/new`)
});

router.delete("/module/:id", async(req,res)=>{
  let {id} = req.params;
  let module = await Module.findByIdAndDelete(id);
  res.redirect(`/admin/subject/${module.subjectId}/module/new`)
  
});

router.get("/module/:id/edit",async(req,res)=>{
       let {id} = req.params;
       let module = await Module.findById(id);
       res.render("admin/editmodule.ejs",{module});
});

router.put("/module/:id",async(req,res)=>{
  let {id} = req.params;
  let {modulename}=req.body;
  await Module.findByIdAndUpdate(id,{modulename})
       let module = await Module.findById(id);
      res.redirect(`/admin/subject/${module.subjectId}/module/new`)
});
module.exports = router;