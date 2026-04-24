import { useEffect, useState } from "react";
import axios from "axios";

const ManageResults = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/interview/results")
      .then((response) => {
        setResults(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setError("Failed to fetch results");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Manage Interview Results</h2>
      <table>
        <thead>
          <tr>
            <th>Application ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody>
          {results.map((result) => (
            <tr key={result.applicantId}>
              <td>{result.applicantId}</td>
              <td>{result.fullName}</td>
              <td>{result.email}</td>
              <td>{result.phone}</td>
              <td>{result.result}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageResults;