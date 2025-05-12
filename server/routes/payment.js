const express = require("express");
const router = express.Router();
const { initializePayment, verifyPayment } = require("../controllers/paymentController");

router.post('/', initializePayment);
router.get('/verify/:id', verifyPayment);

module.exports = router;
