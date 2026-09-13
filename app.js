require("dotenv").config();

// Path //
const path = require("path");

//- EXPRESS -//
const express = require("express")
const app = express();
const port = 8080;
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Methodoverride //

const methodOverride = require("method-override");
app.use(methodOverride("_method"));
const User = require("./models/user");
const passport = require("passport");
const LocalStrategy = require("passport-local");

app.use(express.json());
// const session = require("express-session");
// const { default: MongoStore } = require('connect-mongo');
const flash = require("connect-flash");

const  dburl = process.env.ATLAS_URL

// const store = MongoStore.create({
//   mongoUrl:  process.env.ATLAS_URL,                 // MUST match mongoose URL
//   crypto: {
//     secret: process.env.SESSION_SECRET, // optional encryption
//   },
//   collectionName: "sessions",
//   touchAfter: 24 * 3600 // seconds
// });


// store.on("error", (e) => {
//     console.log("SESSION STORE ERROR", e);
// });

// const sessionOptions = {
//   store,
//   secret: process.env.SESSION_SECRET, // 🔑 your secret key
//   resave: false,               // don't save session if unmodified
//   saveUninitialized: true,     // save new sessions
//   cookie: {
//     maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
//     httpOnly: true,                  // can't be accessed by JS on client        
//   }
// };



// app.use(session(sessionOptions));
app.use(flash());

// app.use(passport.initialize());
// app.use(passport.session());

// passport.use(
//   new LocalStrategy(
//     { usernameField: "email" },   // 👈 REQUIRED
//     User.authenticate()
//   )
// );

// passport.serializeUser(User.serializeUser());
// passport.deserializeUser(User.deserializeUser());

const session = require("express-session");
const { default: MongoStore } = require("connect-mongo");

const store = MongoStore.create({
  mongoUrl: process.env.ATLAS_URL,
  collectionName: "sessions",
  ttl: 15 * 24 * 60 * 60,
});

store.on("error", (err) => {
  console.log("SESSION STORE ERROR:", err);
});

app.use(session({
  store,
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,

  cookie: {
    maxAge: 15 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  },
}));


// global locals
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});



// ejs-mate //
const ejsMate = require("ejs-mate");

// // use ejs-locals for all ejs templates:
// app.engine('ejs', engine);

// view engine
app.set("view engine", "ejs");


// views folder path
app.set("views", path.join(__dirname, "views"));
// public //
app.use(express.static(path.join(__dirname, "public")));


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

app.get("/terms", (req, res) => {
  res.render("terms.ejs");
});

app.get("/privacy", (req, res) => {
  res.render("privacy.ejs");
});


// user.routes.js
app.get("/", (req, res) => {
  res.redirect("/home");
});


// let  login = require("./routes/admin/user.routes")
// app.use("/login",login)

// const loginRoutes = require("./routes/admin/adminlogin.routes");
// app.use("/admin", loginRoutes);




const completeProfile = require("./routes/completeprofile.routes");
app.use("/" , completeProfile)


app.get("/login", (req, res) => {
  // If already logged in, don't show the login page
  if (req.session.user?.isLoggedIn) {
    return res.redirect("/");
  }
  res.render("login.ejs");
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

// const user = require("./models/user");
app.use('/admin/module',adminResource)

// dashboard 
const dashboard = require("./routes/admin/dasboard.routes");
app.use('/admin/dashboard',dashboard);

// pro and pro plus page 

const pro = require("./routes/proandplus.routes");
app.use("/",pro)

app.get("/proplus", (req, res) => {
  res.render("proplus.ejs");
});

app.get("/skillmode", (req, res) => {
  res.render("skillmode/skillhome");
});

app.get("/labmode", (req, res) => {
  res.render("labmode/labhome");
});

// user 
// =====================================================
// FIREBASE AUTH ROUTES
// =====================================================

const authRoutes = require("./routes/admin/user.routes");

app.use("/api/auth", authRoutes);

app.use((req, res) => {
  res.redirect("/home");
});

// // 👇 IMPORT ROUTE
// const subjectRoutes = require("./routes/api.routes");

// // 👇 USE ROUTE
// app.use("/api/subject", subjectRoutes);



app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// Server Start

app.listen(port, () => {
  console.log(`Server running at ${port}`);
});


