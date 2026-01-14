//- EXPRESS -//
const express = require("express")
const app = express();
const port = 8080;

// Path //
const path = require("path");

// view engine
app.set("view engine", "ejs");

// views folder path
app.set("views", path.join(__dirname, "views"));

// MONGOOSE
const mongoose = require("mongoose");

 // GET  ROUTES
 let Subjectroute = require("./routes/subjects.routes");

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

// GET Routes

app.use('/subjects',Subjectroute);

// Server Start
app.listen(port, () => {
  console.log(`Server running at ${port}`);
});

// public //
app.use(express.static(path.join(__dirname, "public")));