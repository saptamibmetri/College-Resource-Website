

require("dotenv").config();
//- EXPRESS -//
const express = require("express")
const app = express();
const port = 8080;
app.use(express.urlencoded({ extended: true }));
// Methodoverride //
const methodOverride = require("method-override");
app.use(methodOverride("_method"));




// ejs-mate //
const ejsMate = require("ejs-mate");

// // use ejs-locals for all ejs templates:
// app.engine('ejs', engine);

// Path //
const path = require("path");

// view engine
app.set("view engine", "ejs");

// views folder path
app.set("views", path.join(__dirname, "views"));

// MONGOOSE
const mongoose = require("mongoose");


// MongoDB Connection
main()
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch(err => {
    console.log(" MongoDB Connection Error:", err);
  });

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/studyhub');
}

// public //
app.use(express.static(path.join(__dirname, "public")));

// HOME PAGE ROUTE //
let homeroute = require("./routes/home.routes");
app.use("/",homeroute);

 // GET user ROUTES
 let Subjectroute = require("./routes/subjects.routes");
app.use('/subject',Subjectroute);

// modules and resourses page /
let Resourceroute = require("./routes/modules_resources.routes");
app.use('/subject',Resourceroute)

 // admin subject ROUTES
const adminSubjects = require("./routes/admin/adminSubjects.routes");
app.use('/admin/subject',adminSubjects)
// admin module ROUTES
const adminModule = require("./routes/admin/adminModules.routes");
app.use('/admin/subject/',adminModule)

// admin resource ROUTES
const adminResource = require("./routes/admin/adminResources.routes");
app.use('/admin/module',adminResource)

// public //
app.use(express.static(path.join(__dirname, "public")));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// Server Start
app.listen(port, () => {
  console.log(`Server running at ${port}`);
});




