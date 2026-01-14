const mongoose = require("mongoose");
const Subject = require("./models/subjects.js"); 


mongoose.connect("mongodb://127.0.0.1:27017/studyhub" 
)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Seed data
const subjects = [
  { name: "Database Systems", icon: "🗄️", description: "Learn about DBMS, SQL, NoSQL, and data modeling" },
  { name: "Operating Systems", icon: "🖥️", description: "Study processes, threads, memory management, and scheduling" },
  { name: "Computer Networks", icon: "🌐", description: "Networking concepts, protocols, and architectures" },
  { name: "Data Structures", icon: "📊", description: "Learn arrays, linked lists, trees, graphs, and algorithms" },
  { name: "Software Engineering", icon: "💻", description: "Software development lifecycle, methodologies, and best practices" },
  { name: "Artificial Intelligence", icon: "🤖", description: "Basics of AI, machine learning, and intelligent systems" }
];

// Seed function
const seedDB = async () => {
  try {
    await Subject.deleteMany({}); // Optional: removes existing subjects
    const inserted = await Subject.insertMany(subjects);
    console.log("Subjects added:", inserted);
    mongoose.connection.close();
  } catch (err) {
    console.log(err);
  }
};

seedDB();
