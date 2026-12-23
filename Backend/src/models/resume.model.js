const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
    html: {
        type: String,
        required: [true, "Generated resume HTML is required"]
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    }
}, {
    timestamps: true
});

const Resume = mongoose.model("Resume", resumeSchema);

module.exports = Resume;
