const mongoose = require("mongoose");
const Subject = require("../models/subjects.js");
const Module = require("../models/module.js");

mongoose.connect("mongodb://127.0.0.1:27017/studyhub")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const seedModules = async () => {
  try {
    
    // get subjects from DB
    const dbms = await Subject.findOne({ name: "Database Systems" });
    const os = await Subject.findOne({ name: "Operating Systems" });
    const cn = await Subject.findOne({ name: "Computer Networks" });

    console.log("Subjects found:", dbms, os, cn);

    // Safety check
    if (!dbms || !os || !cn) {
      console.log("Error: One or more subjects not found!");
      mongoose.connection.close();
      return;
    }

    // module data
    const modules = [
      { modulename: "Introduction to DBMS", subjectId: dbms._id },
      { modulename: "Normalization", subjectId: dbms._id },
      { modulename: "SQL & Queries", subjectId: dbms._id },

      { modulename: "Process Management", subjectId: os._id },
      { modulename: "Memory Management", subjectId: os._id },
      { modulename: "Deadlocks", subjectId: os._id },

      { modulename: "OSI Model", subjectId: cn._id },
      { modulename: "TCP / UDP", subjectId: cn._id },
      { modulename: "Routing Algorithms", subjectId: cn._id }
    ];

    // optional: clear old modules
    await Module.deleteMany({});

    // insert modules
    const inserted = await Module.insertMany(modules);
    console.log("Modules added:", inserted);

    mongoose.connection.close();
  } catch (err) {
    console.log("Error inserting modules:", err);
    mongoose.connection.close();
  }
};

seedModules();
