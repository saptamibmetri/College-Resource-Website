
const express = require("express");
const router = express.Router();
const Subject = require("../../models/subjects");
const {isLoggedIn} = require("../../middleware/auth");
const {isAdmin} = require("../../middleware/auth");
const {requireProfileComplete} = require("../../middleware/auth");

router.use(isLoggedIn, isAdmin , requireProfileComplete);

router.get("/", async (req, res) => {
  const { branch, year } = req.query;

  let filter = {};

  if (branch) filter.branch = branch;
  if (year) filter.year = year;

  const subjects = await Subject.find(filter);

  res.render("admin/adminSub.ejs", { subjects, branch, year });
});
router.get("/new", async (req, res) => {
  const { branch, year } = req.query;

  let filter = {};
  if (branch) filter.branch = branch;
  if (year) filter.year = year;

  const subjects = await Subject.find(filter).sort({ year: 1 });

  res.render("admin/newsubject.ejs", {
    subjects,
    branch,
    year
  });
});
router.post("/", async (req, res) => {
  try {
    const { name, icon, description, branch, year } = req.body;

    // ✅ Basic validation
    if (!name || !branch || !year || !description) {
      return res.status(400).send("All fields are required");
    }

    const newSubject = new Subject({
      name,
      icon,
      description,
      branch,
      year
    });

    await newSubject.save();

    res.redirect("/admin/subject");
  } catch (error) {
    console.log(error);

    // ✅ Handle duplicate error (important because of unique index)
    if (error.code === 11000) {
      return res.send("Subject already exists for this branch & year");
    }

    res.status(500).send("Server Error");
  }
});

router.get("/:id/edit", async(req,res)=>{
    let {id}= req.params;
    let subject = await Subject.findById(id)
    res.render("admin/editsub.ejs",{subject})
})

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, icon, description, branch, year } = req.body;

    if (!name || !branch || !year || !description) {
      return res.status(400).send("All fields are required");
    }

    await Subject.findByIdAndUpdate(id, {
      name,
      icon,
      description,
      branch,
      year
    });

    res.redirect("/admin/subject");
  } catch (error) {
    console.log(error);
    res.status(500).send("Update failed");
  }
});

router.delete("/:id", async (req,res)=>{
    const {id} = req.params;
    let subject = await Subject.findByIdAndDelete(id);
    res.redirect("/admin/subject");
})
module.exports = router;

