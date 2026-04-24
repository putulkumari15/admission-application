import React, { useState } from 'react';
import axios from 'axios';
import "../Styles/SubmitFee.css"; // Ensure CSS is in the Styles folder

function SubmitFee() {
  const [feeDetails, setFeeDetails] = useState({
    paymentAmount: '',
    paymentMode: '',
    transactionNumber: '',
    dateOfTransaction: new Date().toISOString().slice(0, 10),
  });

  const [receipt, setReceipt] = useState(null); // Store receipt details
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFeeDetails((prevState) => ({ ...prevState, [name]: value.trim() }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!/^[a-zA-Z0-9]+$/.test(feeDetails.transactionNumber)) {
      setError('Transaction number should be alphanumeric.');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/fees', feeDetails);
console.log(response.data); // Debugging purpose

      setReceipt(feeDetails); // Store submitted details for receipt
      alert('Fee Submitted Successfully!');
      setFeeDetails({
        paymentAmount: '',
        paymentMode: '',
        transactionNumber: '',
        dateOfTransaction: new Date().toISOString().slice(0, 10),
      });
    } catch (error) {
      console.error('Error submitting fees:', error);
      setError(error.response?.data || 'Failed to submit fees. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fee-container">
      <h1 className="fee-title">💳 Fee Submission Portal</h1>

      {receipt ? (
        // Display Receipt
        <div className="receipt">
          <h2>🎟️ Payment Receipt</h2>
          <p><strong>Amount Paid:</strong> ₹{receipt.paymentAmount}</p>
          <p><strong>Payment Mode:</strong> {receipt.paymentMode}</p>
          <p><strong>Transaction Number:</strong> {receipt.transactionNumber}</p>
          <p><strong>Date of Transaction:</strong> {receipt.dateOfTransaction}</p>
          <button className="submit-btn" onClick={() => setReceipt(null)}>Submit Another Payment</button>
        </div>
      ) : (
        // Display Form
        <form className="fee-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>💰 Payment Amount:</label>
            <input
              type="number"
              name="paymentAmount"
              value={feeDetails.paymentAmount}
              onChange={handleInputChange}
              min="1"
              required
            />
          </div>
          <div className="form-group">
            <label>🏦 Mode of Payment:</label>
            <select name="paymentMode" value={feeDetails.paymentMode} onChange={handleInputChange} required>
              <option value="">Select mode of payment</option>
              <option value="UPI">UPI</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Debit Card">Debit Card</option>
            </select>
          </div>
          <div className="form-group">
            <label>🔢 Transaction Number:</label>
            <input
              type="text"
              name="transactionNumber"
              value={feeDetails.transactionNumber}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>📅 Date of Transaction:</label>
            <input
              type="date"
              name="dateOfTransaction"
              value={feeDetails.dateOfTransaction}
              max={new Date().toISOString().slice(0, 10)}
              onChange={handleInputChange}
              required
            />
          </div>
          {error && <p className="error-message">{error}</p>}
          <button className="submit-btn" type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Fee'}
          </button>
        </form>
      )}
    </div>
  );
}

export default SubmitFee;
