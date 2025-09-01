const mongoose = require('mongoose');

// Define the QR code schema
const qrCodeSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true,  // Content that generated the QR code
    },
    qrCode: {
        type: String,
        required: true,  // Base64 string of the generated QR code
    }
});


const QRCode = mongoose.model('QRCode', qrCodeSchema, 'qrcodes'); 

module.exports = QRCode;
