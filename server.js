import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import mongoose from "mongoose";
import { resumeData } from "./src/data/resumeData.js";

// MongoDB Configuration & Connection
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/shoaib_portfolio";
let isConnectedToMongo = false;
let mongoDbError = null;

// Mongoose Schemas & Models
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, default: "General Inquiry" },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const projectSchema = new mongoose.Schema({
  id: { type: String, unique: true },
  title: String,
  subtitle: String,
  category: String,
  description: String,
  longDescription: String,
  highlights: [String],
  features: [String],
  techStack: [String],
  demoType: String,
  githubUrl: String,
  liveUrl: String,
  dates: String,
  createdAt: { type: Date, default: Date.now },
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  role: String,
  status: { type: String, default: "Active" },
  createdAt: { type: Date, default: Date.now },
});

const ContactMessage = mongoose.models.ContactMessage || mongoose.model("ContactMessage", contactSchema);
const Project = mongoose.models.Project || mongoose.model("Project", projectSchema);
const User = mongoose.models.User || mongoose.model("User", userSchema);

// In-memory fallback stores
const contactMessages = [];
const fallbackUsers = [
  { id: 1, name: "Shoaib Raza", email: "rshoaib869@gmail.com", role: "Full-Stack Developer", status: "Active" },
  { id: 2, name: "Ananya Sharma", email: "ananya@slogsolutions.com", role: "UI/UX Designer", status: "Active" },
  { id: 3, name: "Rahul Verma", email: "rahul.v@company.org", role: "Backend Engineer", status: "Inactive" },
  { id: 4, name: "Priya Patel", email: "priya.p@tech.io", role: "Database Admin", status: "Active" }
];

async function connectMongoDB() {
  try {
    mongoose.set("strictQuery", false);
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 4000,
    });
    isConnectedToMongo = true;
    mongoDbError = null;
    console.log(`[MongoDB] Connected successfully to ${MONGODB_URI.replace(/:([^:@]+)@/, ":****@")}`);

    // Seed initial projects if empty
    const count = await Project.countDocuments();
    if (count === 0 && resumeData && resumeData.projects) {
      await Project.insertMany(resumeData.projects);
      console.log(`[MongoDB] Seeded ${resumeData.projects.length} initial projects into database.`);
    }

    // Seed initial sample users if empty
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      await User.insertMany(fallbackUsers);
      console.log("[MongoDB] Seeded sample users into database.");
    }
  } catch (err) {
    isConnectedToMongo = false;
    mongoDbError = err.message;
    console.log("[MongoDB Info] Connection attempt note:", err.message);
    console.log("[MongoDB Info] Operating with in-memory persistence fallback until MongoDB cluster is connected.");
  }
}

connectMongoDB();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Get MongoDB connection status & live collection stats
  app.get("/api/db-status", async (req, res) => {
    let counts = {
      messages: contactMessages.length,
      projects: resumeData.projects ? resumeData.projects.length : 0,
      users: fallbackUsers.length
    };

    if (isConnectedToMongo) {
      try {
        counts = {
          messages: await ContactMessage.countDocuments(),
          projects: await Project.countDocuments(),
          users: await User.countDocuments()
        };
      } catch (e) {
        console.error("Error getting Mongo stats:", e);
      }
    }

    res.json({
      success: true,
      isConnected: isConnectedToMongo,
      databaseType: "MongoDB (Mongoose ODM)",
      uri: MONGODB_URI.replace(/:([^:@]+)@/, ":****@"),
      readyState: mongoose.connection.readyState,
      counts,
      error: mongoDbError
    });
  });

  // Get portfolio summary data endpoint
  app.get("/api/resume-summary", (req, res) => {
    res.json(resumeData);
  });

  // Get Projects Endpoint (connected to MongoDB)
  app.get("/api/projects", async (req, res) => {
    if (isConnectedToMongo) {
      try {
        const dbProjects = await Project.find().lean();
        if (dbProjects && dbProjects.length > 0) {
          return res.json({
            success: true,
            source: "MongoDB Database",
            count: dbProjects.length,
            data: dbProjects
          });
        }
      } catch (err) {
        console.error("Error querying MongoDB projects:", err);
      }
    }
    return res.json({
      success: true,
      source: "resumeData Static File",
      count: resumeData.projects.length,
      data: resumeData.projects
    });
  });

  // Handle Contact Form Submissions (persists to MongoDB)
  app.post("/api/contact", async (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: "Name, email, and message are required fields.",
      });
    }

    const messageData = {
      name: String(name).trim(),
      email: String(email).trim(),
      subject: String(subject || "General Inquiry").trim(),
      message: String(message).trim(),
    };

    let savedDoc = null;
    let persistedInMongo = false;

    if (isConnectedToMongo) {
      try {
        savedDoc = await ContactMessage.create(messageData);
        persistedInMongo = true;
      } catch (err) {
        console.error("MongoDB Contact save error:", err);
      }
    }

    if (!persistedInMongo) {
      const newMessage = {
        id: "msg_" + Date.now(),
        ...messageData,
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      contactMessages.push(newMessage);
      savedDoc = newMessage;
    }

    console.log(`[Contact Form Received] From ${messageData.name} (${messageData.email}): ${messageData.subject}`);

    return res.json({
      success: true,
      message: `Thank you ${messageData.name}! Your message has been received. Shoaib will respond to ${messageData.email} shortly.`,
      submissionId: savedDoc._id || savedDoc.id,
      persistedInMongoDB: persistedInMongo,
      database: persistedInMongo ? "MongoDB Collection: contactmessages" : "In-Memory Fallback"
    });
  });

  // Get Contact Submissions List
  app.get("/api/contact", async (req, res) => {
    if (isConnectedToMongo) {
      try {
        const msgs = await ContactMessage.find().sort({ createdAt: -1 }).lean();
        return res.json({ success: true, count: msgs.length, data: msgs, source: "MongoDB Collection" });
      } catch (err) {
        console.error("Error reading contact messages from MongoDB:", err);
      }
    }
    return res.json({ success: true, count: contactMessages.length, data: contactMessages, source: "In-Memory Fallback" });
  });

  // User Management CRUD Endpoints
  app.get("/api/users", async (req, res) => {
    if (isConnectedToMongo) {
      try {
        const usersList = await User.find().lean();
        return res.json({ success: true, data: usersList, source: "MongoDB" });
      } catch (err) {
        console.error("Error fetching users from MongoDB:", err);
      }
    }
    return res.json({ success: true, data: fallbackUsers, source: "In-Memory" });
  });

  app.post("/api/users", async (req, res) => {
    const { name, email, role, status } = req.body;
    if (!name || !email) {
      return res.status(400).json({ success: false, error: "Name and email are required" });
    }

    if (isConnectedToMongo) {
      try {
        const createdUser = await User.create({ name, email, role: role || "Developer", status: status || "Active" });
        return res.json({ success: true, user: createdUser, source: "MongoDB" });
      } catch (err) {
        console.error("Error creating user in MongoDB:", err);
      }
    }

    const newUser = { id: Date.now(), name, email, role: role || "Developer", status: status || "Active" };
    fallbackUsers.push(newUser);
    return res.json({ success: true, user: newUser, source: "In-Memory" });
  });

  app.delete("/api/users/:id", async (req, res) => {
    const { id } = req.params;
    if (isConnectedToMongo) {
      try {
        if (mongoose.Types.ObjectId.isValid(id)) {
          await User.findByIdAndDelete(id);
          return res.json({ success: true, message: "User deleted from MongoDB" });
        }
      } catch (err) {
        console.error("Error deleting user from MongoDB:", err);
      }
    }

    const index = fallbackUsers.findIndex(u => String(u.id) === String(id));
    if (index !== -1) {
      fallbackUsers.splice(index, 1);
    }
    return res.json({ success: true, message: "User deleted from in-memory store" });
  });

  // AI Recruiter Assistant Chat Endpoint powered by Gemini API
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, conversationHistory } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "A valid message string is required." });
      }

      const apiKey = process.env.GEMINI_API_KEY;

      const systemPrompt = `You are "Shoaib's AI Career Assistant", an intelligent and enthusiastic representative for Shoaib Raza, a Full-Stack MERN Developer and Software Engineer.
Your goal is to answer questions from recruiters, hiring managers, and portfolio visitors accurately and convincingly based on Shoaib's real resume.

SHOAIB RAZA'S PROFILE & RESUME DATA:
- Name: Shoaib Raza
- Role: Software Developer / Full-Stack MERN Developer
- Contact: Email: rshoaib869@gmail.com | Phone: +91 9006943276 | Location: Dehradun, Uttarakhand, India
- Links: LinkedIn (linkedin.com/in/shoaib-raza-330572259), GitHub (github.com/shoaib7570), HackerRank (hackerrank.com/profile/rshoaib869)
- Objective: Enthusiastic software developer with strong skills in Java, JavaScript, and web technologies. Skilled in problem-solving, full stack development, and eager to contribute to innovative projects while continuously learning new technologies.
- Education: Bachelor of Technology (B.Tech) in Computer Science Engineering at Uttarakhand Technical University (08/2022 – 06/2026), CGPA 6.8/10.
- Work Experience: Front End Intern at SLOG Solutions Pvt. Ltd., Dehradun. Worked on government projects, corporate training, FDPs, consulting assignments, UI/UX design, front-end development, modern web workflows, collaborating with experts.
- Projects:
  1. "Explore Express": Full-Stack Online Shopping Application (MERN - MongoDB, Express.js, React.js, Node.js, RESTful APIs). Features user auth, product search, categories, wishlist, shopping cart, order tracking, responsive UI. (05/2026 - 07/2026)
  2. "HireWire": FindingJobs Portal Web Application (MERN Stack). Search jobs, easy apply, real-time application status tracking, clean responsive UI.
  3. "User Management System": RESTful APIs CRUD operation web app built with Node.js, Express.js, EJS, MySQL. Seamless CRUD operations.
- Skills:
  - Technical: Java, JavaScript, Node.js, Express.js, React.js, MySQL, MongoDB, RESTful APIs, Git, GitHub, HTML, CSS, Bootstrap, DSA (Java), OOPs, AI/ML, Python.
  - Soft Skills: Problem solving, Communication skills, Leadership, Time management, Quick Learner.
- Certifications & Training:
  - Oracle Cloud Infrastructure 2025 Generative AI Professional
  - Front-End Developer Internship Certificate (SLOG Solution Pvt. Ltd. Dehradun)
  - Certification of Recognition (Uttarakhand Technical University - Competitive Tech Event)
  - Language certifications in Java, JavaScript, Python
- Awards:
  - Achievement award for active contribution and performance - IDEAKODE (22/10/2025 - KodeKalesh Hackathon organized by IDEAKODE).
- Languages: English, Hindi.

Tone instructions:
- Be polite, professional, concise, articulate, and encouraging.
- Highlight Shoaib's hands-on project experience with MERN stack, Java, RESTful APIs, and problem solving.
- If asked about contact info, provide email rshoaib869@gmail.com and phone +91 9006943276.
- Keep responses concise (1 to 3 paragraphs max) and bulleted when appropriate.`;

      if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
        try {
          const ai = new GoogleGenAI({ apiKey });
          const contents = [];

          // Add system context first
          contents.push({
            role: "user",
            parts: [{ text: systemPrompt + "\n\nPlease introduce yourself briefly as Shoaib's AI Assistant and acknowledge your role." }]
          });
          contents.push({
            role: "model",
            parts: [{ text: "Hello! I am Shoaib Raza's AI Career Assistant. I can tell you all about Shoaib's skills in MERN stack development, Java, projects like Explore Express & HireWire, his internship at SLOG Solutions, and how to get in touch with him. How can I assist you today?" }]
          });

          // Add past messages if present
          if (Array.isArray(conversationHistory)) {
            for (const msg of conversationHistory) {
              if (msg.text && (msg.sender === "user" || msg.sender === "ai")) {
                contents.push({
                  role: msg.sender === "user" ? "user" : "model",
                  parts: [{ text: msg.text }]
                });
              }
            }
          }

          // Add current prompt
          contents.push({
            role: "user",
            parts: [{ text: message }]
          });

          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: contents,
          });

          const replyText = response.text || "Thank you for asking! Shoaib Raza is an enthusiastic MERN Stack developer with strong skills in React, Node, Express, MongoDB, and Java.";
          return res.json({ reply: replyText });
        } catch (geminiError) {
          console.error("Gemini API call error:", geminiError);
          // Fallback to rule-based response generator
        }
      }
      
      const q = message.toLowerCase();
      let fallbackReply = "";

      if (q.includes("hire") || q.includes("why") || q.includes("strong") || q.includes("fit")) {
        fallbackReply = "Shoaib Raza brings a strong foundation in Computer Science (B.Tech at UTU), hands-on internship experience at SLOG Solutions building client/government web projects, and proven full-stack projects in the MERN stack (Explore Express e-commerce & HireWire job portal). He is proficient in Java DSA, RESTful APIs, MongoDB, MySQL, and has earned the Oracle Cloud Generative AI Professional certification!";
      } else if (q.includes("project") || q.includes("explore") || q.includes("hirewire") || q.includes("e-commerce")) {
        fallbackReply = "Shoaib has built 3 key full-stack applications:\n1. **Explore Express**: A modern e-commerce platform with MERN stack, user authentication, wishlist, cart state, and order tracking.\n2. **HireWire**: A full-stack job portal web app with real-time application status tracking.\n3. **User Management System**: A RESTful CRUD application built with Node.js, Express.js, EJS, and MySQL.";
      } else if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("reach") || q.includes("location")) {
        fallbackReply = "You can reach Shoaib Raza directly:\n• **Email**: rshoaib869@gmail.com\n• **Phone**: +91 9006943276\n• **Location**: Dehradun, Uttarakhand, India\n• **LinkedIn**: linkedin.com/in/shoaib-raza-330572259\n• **GitHub**: github.com/shoaib7570";
      } else if (q.includes("skill") || q.includes("tech") || q.includes("react") || q.includes("mongo") || q.includes("java")) {
        fallbackReply = "Shoaib's core technical toolkit includes:\n• **Frontend**: React.js, JavaScript (ES6+), HTML5, CSS3, Bootstrap, Tailwind CSS, UI/UX Design\n• **Backend**: Node.js, Express.js, RESTful APIs, EJS\n• **Databases**: MongoDB, MySQL\n• **Core Languages & Systems**: Java, Python, OOPs, Data Structures & Algorithms in Java, Oracle Cloud Infrastructure AI";
      } else if (q.includes("intern") || q.includes("experience") || q.includes("work") || q.includes("slog")) {
        fallbackReply = "Shoaib worked as a **Front End Intern** at **SLOG Solutions Pvt. Ltd.** in Dehradun. During his internship, he contributed to government projects, corporate training programs, and consulting assignments, refining his UI/UX design, front-end development, and team collaboration skills.";
      } else {
        fallbackReply = `Shoaib Raza is a Full-Stack MERN Developer and Software Engineer currently completing his B.Tech in CSE at Uttarakhand Technical University (CGPA 6.8). He is proficient in MongoDB, Express.js, React.js, Node.js, Java, and MySQL. How can I help you learn more about his work or schedule an interview?`;
      }

      return res.json({ reply: fallbackReply });
    } catch (err) {
      console.error("Chat route error:", err);
      res.status(500).json({ error: "Internal server error handling assistant chat." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
