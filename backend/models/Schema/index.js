const mongoose = require("mongoose");

const portSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    emailAddress: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    }
});

const Portfolio = mongoose.model("Portfolio", portSchema);
module.exports = Portfolio;
