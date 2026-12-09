import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router'; // Corrected import
import { getReportHistory } from '../services/interview.api';
import '../style/history.scss'; 

const History = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await getReportHistory();
        setReports(response.data);
      } catch (err) {
        console.error("Failed to load history", err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  if (loading) return <div className="history-loading">Loading your reports...</div>;

  return (
    <div className="history-container">
      <div className="history-header">
        <h1>My Reports</h1>
        <button className="btn-back" onClick={() => navigate('/')}>Back to Home</button>
      </div>

      <div className="reports-list">
        {reports.length === 0 ? (
          <p className="no-reports">No reports generated yet.</p>
        ) : (
          reports.map((report) => (
            <div key={report._id} className="report-card">
              <div className="card-info">
                <h3>{report.jobTitle}</h3>
                <span className="date">
                  {new Date(report.createdAt).toLocaleDateString()}
                </span>
              </div>
              
              <div className="card-score">
                Score: <strong>{report.matchScore}/100</strong>
              </div>

              <button 
                className="btn-view" 
                onClick={() => navigate(`/interview/${report._id}`)} 
              >
                View Report
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default History;