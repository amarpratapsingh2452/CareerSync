const express = require("express");
const resumeRouter = express.Router();
const authenticateToken = require("../middleware/auth.middleware");
const upload = require("../middleware/file.middleware");
const { generateResumeController } = require("../controllers/resume.controller");

resumeRouter.post(
    "/generate",
    authenticateToken,
    upload.single("resume"),
    generateResumeController
);

module.exports = resumeRouter;
