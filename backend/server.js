const express = require("express");
const app = express();
const port =  8080;
const mongoose = require("mongoose");
const portSchema = require("./models/Schema/index.js");

const MONGO_URL = "mongodb://localhost:27017/portfolio";

async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("DB Connected Successfully");
}

main().catch((err) => {
    console.log("Database connection error:", err);
});

app.get("/sampleTest", async (req, res)=>{
    let sampleTest = new portSchema({
        fullname : "shoaib raza",
        emailAddress : "rshoaib869@gmail.com",
        subject : "Computer",
        message : "Approved your work"
    });

    await sampleTest.save();
    console.log("data saved");
    res.send("data was saved in DB");
});

app.get("/", (req, res)=>{
    console.log("server is working");
    res.send("I am Root");
});

app.listen(port, ()=>{
    console.log(`server is listening on ${port}`);
});