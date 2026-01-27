
require("dotenv").config();
//- EXPRESS -//
const express = require("express")
const app = express();
const port = 8080;
app.use(express.urlencoded({ extended: true }));
// Methodoverride //
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
const User = require("./models/user");
const passport = require("passport");
const LocalStrategy = require("passport-local");

app.use(express.json());
const session = require("express-session");
const { default: MongoStore } = require('connect-mongo');
const flash = require("connect-flash");

const  dburl = process.env.ATLAS_URL

const store = MongoStore.create({
  mongoUrl:  process.env.ATLAS_URL,                 // MUST match mongoose URI
  crypto: {
    secret: process.env.SESSION_SECRET, // optional encryption
  },
  collectionName: "sessions",
  touchAfter: 24 * 3600 // seconds
});

store.on("error", (e) => {
    console.log("SESSION STORE ERROR", e);
});

const sessionOptions = {
  store,
  secret: process.env.SESSION_SECRET, // 🔑 your secret key
  resave: false,               // don't save session if unmodified
  saveUninitialized: true,     // save new sessions
  cookie: {
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
    httpOnly: true,                  // can't be accessed by JS on client        
  }
};



app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());

passport.use(
  new LocalStrategy(
    { usernameField: "email" },   // 👈 REQUIRED
    User.authenticate()
  )
);

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// global locals
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

app.get("/newuser",async (req,res)=>{
  let user1 = new User({
    name: "swapnil",
    email : "swapnilmetri@gmail.com"


  });
  let newman=  await User.register(user1,"helloswapnil");
  res.send(newman)
})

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
  await mongoose.connect(dburl);
}


// public //
app.use(express.static(path.join(__dirname, "public")));

// user.routes.js
// user.routes.js
app.get("/", (req, res) => {
  res.redirect("/home");
});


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
const user = require("./models/user");
app.use('/admin/module',adminResource)


// user 

const userroute  = require("./routes/admin/user.routes");
app.use("/",userroute);

app.use((req, res) => {
  res.redirect("/home");
});


// public //
app.use(express.static(path.join(__dirname, "public")));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// Server Start
app.listen(port, () => {
  console.log(`Server running at ${port}`);
});




