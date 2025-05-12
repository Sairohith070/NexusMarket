const axios = require("axios");

const CHAPA_URL = process.env.CHAPA_URL || "https://api.chapa.co/v1/transaction/initialize";
const CHAPA_AUTH = process.env.CHAPA_AUTH;

const initializePayment = async (req, res) => {
    const config = {
        headers: {
            Authorization: `Bearer ${CHAPA_AUTH}`,
            'Content-Type': 'application/json',
        },
    };

    const CALLBACK_URL = "http://localhost:3000/payment-success";
    const TEXT_REF = "tx-" + Date.now();

    const data = {
        amount: req.body.amount,
        currency: 'ETB',
        email: 'ato@ekele.com',
        first_name: 'Ato',
        last_name: 'Ekele',
        tx_ref: TEXT_REF,
        callback_url: CALLBACK_URL,
    };

    try {
        const response = await axios.post(CHAPA_URL, data, config);
        res.json({ checkout_url: response.data.data.checkout_url });
    } catch (err) {
        console.error("Payment init failed:", err.response?.data || err.message);
        res.status(500).json({ error: "Payment initialization failed" });
    }
};

const verifyPayment = async (req, res) => {
    const config = {
        headers: {
            Authorization: `Bearer ${CHAPA_AUTH}`,
        },
    };

    try {
        const response = await axios.get(`https://api.chapa.co/v1/transaction/verify/${req.params.id}`, config);
        res.json({ message: response.data });
    } catch (err) {
        console.error("Verification failed:", err.response?.data || err.message);
        res.status(500).json({ error: "Verification failed" });
    }
};

module.exports = { initializePayment, verifyPayment };
