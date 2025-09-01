// routes/qrCodeRoutes.js
const express = require('express');
const { generateQRCode, getQRCode, getAllQRCodes } = require("../controllers/qrCodeController");

const router = express.Router();

// Matches frontend exactly
router.post('/', generateQRCode);   
router.get('/', getQRCode);         
router.get('/all', getAllQRCodes);  

module.exports = router;
