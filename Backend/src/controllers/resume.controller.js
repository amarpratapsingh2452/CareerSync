const pdfParse = require("pdf-parse");
const generateResumeHtml = require("../services/resume.service");
const Resume = require("../models/resume.model");

async function generateResumeController(req, res) {
    try {
        const { jobDescription, selfDescription } = req.body;
        const resumeFile = req.file;

        if (!jobDescription?.trim() || !selfDescription?.trim() || !resumeFile) {
            return res.status(400).json({
                message: "Job description, self-description and a PDF resume are required."
            });
        }

        if (resumeFile.mimetype !== "application/pdf") {
            return res.status(400).json({ message: "Please upload a PDF resume." });
        }

        const pdfData = await new pdfParse.PDFParse(
            Uint8Array.from(resumeFile.buffer)
        ).getText();

        if (!pdfData.text?.trim()) {
            return res.status(400).json({
                message: "Could not extract text from this PDF. Please upload a text-based PDF."
            });
        }

        const html = await generateResumeHtml(
            jobDescription,
            pdfData.text,
            selfDescription
        );

        const savedResume = await Resume.create({
            html,
            user: req.user.id
        });

        return res.status(201).json({
            message: "Tailored resume generated and saved successfully.",
            resumeId: savedResume._id,
            html: savedResume.html,
            createdAt: savedResume.createdAt
        });
    } catch (error) {
        console.error("Resume generation error:", error);
        return res.status(500).json({
            message: error.message || "Failed to generate resume. Please try again."
        });
    }
}

module.exports = { generateResumeController };
