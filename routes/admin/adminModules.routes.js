const express = require("express");
const router = express.Router();
const Module = require("../../models/module");
const Subject = require("../../models/subjects");

router.get("/:id/module/new", async (req, res) => {
  const { id } = req.params; 
  let subject = await Subject.findById(id);
  
  let modules = await Module.find({ subjectId: id });

  res.render("admin/adminmodule.ejs",{subject,modules});
});
module.exports = router;
