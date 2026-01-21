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

router.get("/:id/resource/newdoc", async (req, res) => {
  const { type } = req.query;
  const { id } = req.params;
  const modules = await Module.findById(id);
  const subject = await Subject.findById(modules.subjectId);
  res.render("admin/newresource.ejs", { modules, subject,type });
});

router.get("/:id/resource/newlink", async (req, res) => {
  
  const { id } = req.params;
  const modules = await Module.findById(id);
  const subject = await Subject.findById(modules.subjectId);
  // console.log(subject)
  res.render("admin/adminresourcelink.ejs", { modules, subject , id});
});

router.post("/:id/resource/newlink", async (req, res) => {
  const { id } = req.params; // module id
  const {
    tittle,
    description,
    youtube,
    subjectid
  } = req.body;

  const newResource = new Resource({
    tittle,
    description,
    type:"youtube",
    youtube,
    subjectid: subjectid,
    moduleid: id
  });
  await newResource.save();

  res.redirect(`/admin/module/${id}/resource`);
});

router.delete("/resource/:id",async(req,res)=>{
  let {id} = req.params;
   let resource = await Resource.findByIdAndDelete(id);
   
  res.redirect(`/admin/module/${resource.moduleid}/resource`);
})


router.get("/resource/:id/edit",async(req,res)=>{
  let {id} = req.params;

  let resource = await Resource.findById(id);
  let modules = await Module.findById(resource.moduleid);
  let subject = await Subject.findById(resource.subjectid);

  res.render("admin/editlink.ejs",{modules,resource,subject})

});

router.put("/resource/:id/edit",async(req,res)=>{
   let {id} = req.params;
   
   let {tittle,description,youtube}= req.body;
   await Resource.findByIdAndUpdate(id,{
    tittle,
    description,
    youtube
   });
let resource = await Resource.findById(id);
   res.redirect(`/admin/module/${resource.moduleid}/resource`);

})


module.exports = router;