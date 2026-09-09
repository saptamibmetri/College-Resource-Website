// require("dotenv").config();

// const mongoose = require("mongoose");
// const Subject = require("./models/subjects"); // adjust path

// mongoose.connect(process.env.ATLAS_URL)
//   .then(async () => {
//     console.log("DB Connected");

//     const result = await Subject.updateMany(
//       {
//         $or: [
//           { branch: { $exists: false } },
//           { year: { $exists: false } }
//         ]
//       },
//       {
//         $set: {
//           branch: "CSE",
//           year: 1
//         }
//       }
//     );

//     console.log("Updated subjects:", result.modifiedCount);

//     process.exit();
//   })
//   .catch(err => {
//     console.error(err);
//     process.exit(1);
//   });