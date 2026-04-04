const express = require("express");
const router = express.Router();

const Module = require("../../models/module");
const Subject = require("../../models/subjects");
const Resource = require("../../models/resource");

const upload = require("../../middleware/upload");
const cloudinary = require("../../cloudinary");

const { isLoggedIn, isAdmin } = require("../../middleware/auth");

router.use(isLoggedIn, isAdmin);

/* ===========================================
   SHOW ALL RESOURCES OF A MODULE
=========================================== */

router.get("/:id/resource", async (req, res) => {
  const { id } = req.params;

  const modules = await Module.findById(id);
  const subject = await Subject.findById(modules.subjectId);
  const resources = await Resource.find({ moduleid: id });

  res.render("admin/adminresource.ejs", { resources, modules, subject });
});

/* ===========================================
   CREATE NEW DOCUMENT
=========================================== */

router.get("/:id/resource/newdoc", async (req, res) => {
  const { id } = req.params;

  const modules = await Module.findById(id);
  const subject = await Subject.findById(modules.subjectId);

  res.render("admin/newresource.ejs", { modules, subject, id });
});

router.post(
  "/:id/resource/newdoc",
  upload.single("file"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).send("No file uploaded");
      }

      const uploadedFile = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          {
            resource_type: "auto",
            folder: "studyhub/resources",
            
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        ).end(req.file.buffer);
      });

      const resource = new Resource({
        tittle: req.body.tittle,
        description: req.body.description,
        type: "doc",
        filepath: uploadedFile.secure_url,
        subjectid: req.body.subjectid,
        moduleid: req.body.moduleid,
      });

      await resource.save();

      res.redirect(`/admin/module/${req.params.id}/resource`);
    } catch (err) {
      console.error(err);
      res.status(500).send("Upload failed");
    }
  }
);





/* ===========================================
   CREATE YOUTUBE LINK
=========================================== */

router.get("/:id/resource/newlink", async (req, res) => {
  const { id } = req.params;

  const modules = await Module.findById(id);
  const subject = await Subject.findById(modules.subjectId);

  res.render("admin/adminresourcelink.ejs", { modules, subject, id });
});

router.post("/:id/resource/newlink", async (req, res) => {
  const { id } = req.params;

  const { tittle, description, youtube, subjectid } = req.body;

  const newResource = new Resource({
    tittle,
    description,
    type: "youtube",
    youtube,
    subjectid,
    moduleid: id,
  });

  await newResource.save();

  res.redirect(`/admin/module/${id}/resource`);
});





/* ===========================================
   DELETE RESOURCE
=========================================== */

router.delete("/resource/:id", async (req, res) => {
  const { id } = req.params;

  const resource = await Resource.findByIdAndDelete(id);

  res.redirect(`/admin/module/${resource.moduleid}/resource`);
});





/* ===========================================
   EDIT YOUTUBE LINK
=========================================== */

router.get("/resource/:id/edit", async (req, res) => {
  const { id } = req.params;

  const resource = await Resource.findById(id);
  const modules = await Module.findById(resource.moduleid);
  const subject = await Subject.findById(resource.subjectid);

  res.render("admin/editlink.ejs", { modules, resource, subject });
});

router.put("/resource/:id/edit", async (req, res) => {
  const { id } = req.params;
  const { tittle, description, youtube } = req.body;

  await Resource.findByIdAndUpdate(id, {
    tittle,
    description,
    youtube,
  });

  const resource = await Resource.findById(id);

  res.redirect(`/admin/module/${resource.moduleid}/resource`);
});





/* ===========================================
   EDIT DOCUMENT
=========================================== */

router.get("/resource/:id/editdoc", async (req, res) => {
  const { id } = req.params;

  const resource = await Resource.findById(id);
  const modules = await Module.findById(resource.moduleid);
  const subject = await Subject.findById(resource.subjectid);

  res.render("admin/editdoc.ejs", { modules, resource, subject });
});

router.put(
  "/resource/:id/editdoc",
  upload.single("file"),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { tittle, description } = req.body;

      const resource = await Resource.findById(id);
      if (!resource) return res.status(404).send("Resource not found");

      resource.tittle = tittle;
      resource.description = description;

      if (req.file) {
        const uploadedFile = await new Promise((resolve, reject) => {
          cloudinary.uploader.upload_stream(
            {
              resource_type: "auto",
              folder: "studyhub/resources",
            },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          ).end(req.file.buffer);
        });

        resource.filepath = uploadedFile.secure_url;
      }

      await resource.save();

      res.redirect(`/admin/module/${resource.moduleid}/resource`);
    } catch (err) {
      console.error(err);
      res.status(500).send("Document update failed");
    }
  }
);

module.exports = router;