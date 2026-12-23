const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

// Uses the same Gemini model as the existing interview-report feature.
async function generateResumeHtml(jobDescription, resumeText, selfDescription) {
    if (!jobDescription?.trim() || !resumeText?.trim() || !selfDescription?.trim()) {
        throw new Error("Job description, resume and self-description are required.");
    }

    const prompt = `
You are an expert resume writer and ATS resume specialist.
Create a polished, professional, ATS-friendly resume tailored to the target job description.

Return ONLY a complete HTML document. Do not wrap it in Markdown fences and do not add explanations.
The document must include its own CSS inside a <style> tag and be suitable for preview in a browser and saving as an .html file.

CONTENT AND ACCURACY RULES:
1. Use the supplied existing resume as the source of truth for identity, education, dates, projects, employment, achievements, links and contact details.
2. Use the self-description to clarify the candidate's skills, interests, goals and additional context.
3. Tailor the summary, skills ordering, project descriptions and bullet points to the job description.
4. Never invent names, contact details, companies, dates, degrees, marks, CGPA, certifications, metrics, achievements, project outcomes or work experience.
5. Do not claim a skill merely because it appears in the job description. Include it only if supported by the resume or self-description.
6. You may rewrite and reorganize existing facts to make them clearer and more relevant, but preserve their meaning and factual scope.
7. If information is missing, omit that field rather than using placeholders or fabricated details.
8. Prefer concise achievement-oriented bullet points and relevant keywords naturally. Avoid keyword stuffing.
9. Keep the resume clean, readable, professional and ideally one page where the supplied content permits.
10. Use semantic HTML, print-friendly CSS, a white background, dark text, restrained accent color, sensible spacing and responsive layout.
11. Do not include JavaScript, external scripts, remote fonts, trackers, forms or interactive elements.
12. Use standard resume sections where supported: Summary, Skills, Education, Experience, Projects, Certifications, Achievements.
13. Do not include an ATS score or claims that the resume is guaranteed to pass ATS.

TARGET JOB DESCRIPTION:
${jobDescription}

CANDIDATE SELF-DESCRIPTION:
${selfDescription}

EXISTING RESUME TEXT:
${resumeText}

Now return the complete HTML document only.
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
            responseMimeType: "text/plain",
            maxOutputTokens: 8192
        }
    });

    if (!response.text?.trim()) {
        throw new Error("Gemini returned an empty resume.");
    }

    let html = response.text.trim();
    html = html.replace(/^```(?:html)?\s*/i, "").replace(/\s*```$/, "");

    if (!/<html[\s>]/i.test(html) || !/<body[\s>]/i.test(html)) {
        throw new Error("Gemini returned invalid HTML. Please try again.");
    }

    // Remove executable content as a defence-in-depth measure.
    html = html
        .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, "")
        .replace(/\son\w+\s*=\s*(["']).*?\1/gi, "")
        .replace(/javascript\s*:/gi, "");

    return html;
}

module.exports = generateResumeHtml;
