exports.submitFee = (req, res) => {
    try {
        console.log("Received Data:", req.body);

        const { paymentAmount, paymentMode, transactionNumber, dateOfTransaction } = req.body;

        if (!paymentAmount || !paymentMode || !transactionNumber || !dateOfTransaction) {
            return res.status(400).json({ message: "All fields are required." });
        }

        console.log("Fee Submission Data:", req.body);

        return res.status(200).json({
            message: "Fee submitted successfully!",
            receipt: {
                paymentAmount,
                paymentMode,
                transactionNumber,
                dateOfTransaction,
                receiptNumber: `REC-${Date.now()}`, // Unique Receipt Number
            }
        });
    } catch (error) {
        console.error("Error submitting fee:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};
