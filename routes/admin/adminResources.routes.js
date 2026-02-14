const express = require("express");
const router = express.Router();
const Module = require("../../models/module");
const Subject = require("../../models/subjects");
const Resource = require("../../models/resource");

const upload = require("../../middleware/upload");
const cloudinary = require("../../cloudinary");

const {isLoggedIn} = require("../../middleware/auth");
const {isAdmin} = require("../../middleware/auth");
const {requireProfileComplete} = require("../../middleware/auth");

router.use(isLoggedIn, isAdmin);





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
  res.render("admin/newresource.ejs", { modules, subject,type ,id});
});

router.post(
  "/:id/resource/newdoc",
  upload.single("file"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).send("No file uploaded");
      }

      // ✅ Upload to Cloudinary with correct metadata
      const uploadedFile = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          {
        resource_type: "auto",
    folder: "studyhub/resources",
    public_id: req.file.originalname.replace(/\.[^/.]+$/, ""), // remove extension safely
    use_filename: true,
    unique_filename: false,
    access_mode: "public",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        ).end(req.file.buffer);
      });

      // ✅ STORE ORIGINAL secure_url (NO fl_attachment)
      const resource = new Resource({
        tittle: req.body.tittle,
        description: req.body.description,
        type: "doc",
        filepath: uploadedFile.secure_url,
        originalName: req.file.originalname,
        subjectid: req.body.subjectid,
        moduleid: req.body.moduleid,
      });

      await resource.save();

      res.redirect(`/admin/module/${req.params.id}/resource`);
    } catch (err) {
      console.error("UPLOAD ERROR:", err);
      res.status(500).send("Upload failed morew then 10mb");
    }
  }
);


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


router.get("/resource/:id/editdoc",async(req,res)=>{
  let {id} = req.params;
  let resource = await Resource.findById(id);
  let modules = await Module.findById(resource.moduleid);
  let subject = await Subject.findById(resource.subjectid);
  res.render("admin/editdoc",{modules,resource,subject})
});

router.put(
  "/resource/:id/editdoc",
  upload.single("file"),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { tittle, description } = req.body;

      let resource = await Resource.findById(id);
      if (!resource) {
        return res.status(404).send("Resource not found");
      }

      // Update basic fields
      resource.tittle = tittle;
      resource.description = description;

      //  If a NEW file is uploaded, replace old one
      if (req.file) {
        const uploadToCloudinary = () => {
          return new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
              {
                resource_type: "raw",
                folder: "studyhub/resources",
              },
              (error, result) => {
                if (error) reject(error);
                else resolve(result);
              }
            );

            stream.end(req.file.buffer);
          });
        };

        const uploadedFile = await uploadToCloudinary();
        resource.filepath = uploadedFile.secure_url;
      }

      await resource.save();

      res.redirect(`/admin/module/${resource.moduleid}/resource`);
    } catch (err) {
      console.error("EDIT DOC ERROR:", err);
      res.status(500).send("Document update failed");
    }
  }
);


module.exports = router;