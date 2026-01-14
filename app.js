//- EXPRESS -//
const express = require("express")
const app = express();
const port = 8080;

// MONGOOSE
const mongoose = require("mongoose");

 // GET  ROUTES
 let route = require("./routes/subjects.routes");

// MongoDB Connection
main()
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch(err => {
    console.log(" MongoDB Connection Error:", err);
  });

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

// Test Routes
app.use('/subjects',route);

// Server Start
app.listen(port, () => {
  console.log(`Server running at ${port}`);
});