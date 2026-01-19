const express = require("express");
const router = express.Router();
const Module = require("../../models/module");
const Subject = require("../../models/subjects");
const Resource = require("../../models/resource");

// router.get("/resource", async (req, res) => {
//   const resources = await Resource.find()
//     .populate("subjectid")
//     .populate("moduleid")
    

//   res.render("admin/adminresource.ejs", { resources });
// });


router.get("/:id/resource",async(req,res)=>{
      
      let {id} = req.params;
     let modules = await Module.findById(id);
     let subject = await Subject.findById(modules.subjectId);
     let resources = await Resource.find({moduleid:id});
      res.render("admin/adminresource.ejs",{resources,modules,subject})
     
})


// router.get("/:id/resource",async(req,res)=>{
//       res.render("admin/adminresource.ejs")
// })

module.exports = router;