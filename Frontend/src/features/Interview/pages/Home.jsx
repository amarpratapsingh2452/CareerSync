import React, { useState } from 'react';
import { useNavigate } from 'react-router'; 
import { generateInterviewReport } from '../services/interview.api'; 
import { logoutUser } from '../services/interview.api'; // Import the logout function
import '../style/home.scss';

const Home = () => {
    const navigate = useNavigate();
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = async () => {
        // ... (Keep your existing handleGenerate code exactly as it is)
        const jobDescription = document.getElementById('jobDescription').value;
        const selfDescription = document.getElementById('selfDescription').value;
        const resume = document.getElementById('resume').files[0];

        if (!jobDescription.trim() || !selfDescription.trim() || !resume) {
            alert('Please fill all fields and upload your resume.');
            return;
        }

        if (resume.type !== 'application/pdf') {
            alert('Please upload a PDF resume.');
            return;
        }

        const formData = new FormData();
        formData.append('jobDescription', jobDescription);
        formData.append('selfDescription', selfDescription);
        formData.append('resume', resume);

        try {
            setIsGenerating(true);
            const data = await generateInterviewReport(formData);
            const report = data.interviewReport;
            navigate(`/interview/${report._id}`, {
                state: { interviewReport: report }
            });
        } catch (error) {
            console.error('Error generating interview report:', error);
            alert(error.response?.data?.message || 'Failed to generate interview report. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    // --- NEW LOGOUT HANDLER ---
    const handleLogout = async () => {
        try {
            await logoutUser();
            // Force reload or navigate to clear any local state
            navigate('/login'); 
        } catch (error) {
            console.error("Logout failed", error);
            // Even if backend fails, navigate to login
            navigate('/login');
        }
    };

    return (
        <main className="home">
            {/* Top Right Buttons */}
            <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', gap: '10px' }}>
                <button 
                    onClick={() => navigate('/interview/history')}
                    style={{ padding: '8px 16px', cursor: 'pointer' }}
                >
                    My Reports
                </button>
                
                {/* NEW LOGOUT BUTTON */}
                <button 
                    onClick={handleLogout}
                    style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#ff4d4d', color: 'white', border: 'none' }}
                >
                    Logout
                </button>
            </div>

            {/* ... (Keep the rest of your textareas and buttons exactly the same) ... */}
            <div className="left">
                <textarea
                    name="jobDescription"
                    placeholder="Enter Job Description"
                    id="jobDescription"
                    disabled={isGenerating}
                />
            </div>

            <div className="right">
                <div className="input-group">
                    <label htmlFor="resume">Upload Resume</label>
                    <input
                        type="file"
                        name="resume"
                        id="resume"
                        accept=".pdf"
                        disabled={isGenerating}
                    />
                </div>

                <div className="input-group">
                    <label htmlFor="selfDescription">Self Description</label>
                    <textarea
                        name="selfDescription"
                        placeholder="Enter Self Description"
                        id="selfDescription"
                        disabled={isGenerating}
                    />
                </div>

                <button
                    className="generate-btn"
                    onClick={handleGenerate}
                    disabled={isGenerating}
                >
                    {isGenerating ? (
                        <>
                            <span className="loading-spinner"></span>
                            Generating Report...
                        </>
                    ) : (
                        'Generate Interview Report'
                    )}
                </button>

                {isGenerating && (
                    <p className="generating-message">
                        Analyzing your resume and job description.
                        This may take a little while. Please don't close this page.
                    </p>
                )}
            </div>
        </main>
    );
};

export default Home;
