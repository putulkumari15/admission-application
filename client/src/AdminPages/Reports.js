import React, { useState } from 'react';
import axios from 'axios';
import { FaFilter, FaSyncAlt } from 'react-icons/fa';
import '../Styles/Reports.css';

const Reports = () => {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState([]);
  const [error, setError] = useState(null);

  // Function to fetch reports from backend
  const fetchReports = async () => {
    if (!fromDate || !toDate) {
      alert('Please select both From Date and To Date.');
      return;
    }

    const from = new Date(fromDate);
    const to = new Date(toDate);

    if (to < from) {
      alert("To Date should be greater than or equal to From Date.");
      return;
    }

    setLoading(true);
    setError(null);
    console.log("📢 Fetching reports for:", { fromDate, toDate });

    try {
      const response = await axios.get(`http://localhost:5000/api/reports`, {
        params: { fromDate, toDate },
      });
      console.log("✅ Report data received:", response.data);
      setReportData(response.data);
    } catch (error) {
      console.error('❌ Error fetching reports:', error.response?.data || error.message);
      setError('Failed to fetch reports. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Reset function
  const handleReset = () => {
    setFromDate('');
    setToDate('');
    setReportData([]);
    setError(null);
  };

  return (
    <div className="reports">
      <h2>📊 Admission Reports</h2>

      {/* Filter Section */}
      <div className="filter">
        <div className="date-container">
          <label>From Date</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="date-input"
          />
        </div>

        <div className="date-container">
          <label>To Date</label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="date-input"
            min={fromDate} // Prevents selecting a To Date before From Date
          />
        </div>

        <button onClick={fetchReports} disabled={loading} className="filter-btn">
          {loading ? <FaSyncAlt className="spin" /> : <FaFilter />} Filter
        </button>
        <button onClick={handleReset} disabled={loading} className="reset-btn">
          Reset
        </button>
      </div>

      {/* Error Message */}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Displaying the report table */}
      {loading ? (
        <p>Loading reports...</p>
      ) : reportData.length > 0 ? (
        <table className="report-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Application No</th>
              <th>Course</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile Number</th>
            </tr>
          </thead>
          <tbody>
            {reportData.map((report, index) => (
              
              <tr key={report.id}>
                <td>{report.id}</td>
                <td>{report.course}</td>
                <td>{report.course}</td>
                <td>{report.firstName}</td>
                <td>{report.emailAddress}</td>
                <td>{report.mobileNumber}</td>
            
              </tr>

            ))}
          </tbody>
        </table>
      ) : (
        <p>No reports found for the selected date range.</p>
      )}
    </div>
  );
};

export default Reports;
