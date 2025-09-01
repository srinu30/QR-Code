const QRCodeGenerator = require('qrcode');
const QRCode = require('../models/qrCode');  

// POST METHOD: Generate QR code from the provided data and save it to the database
const generateQRCode = async (req, res) => {
    const { data } = req.body;

    if (!data) {
        return res.status(400).json({ error: 'Data is required to generate QR Code.' });
    }

    try {
        const qrCodeDataUrl = await QRCodeGenerator.toDataURL(data);

        console.log('Generated QR Code:', qrCodeDataUrl);

        
        const newQRCode = new QRCode({
            content: data,
            qrCode: qrCodeDataUrl,
        });

    
        console.log('Saving QRCode:', newQRCode);

    
        await newQRCode.save();

        res.json({
            message: 'QR code generated and saved successfully.',
            qrCode: qrCodeDataUrl
        });
    } catch (error) {
        console.error('Error generating QR code:', error);
        res.status(500).json({ error: 'Failed to generate or save QR code.' });
    }
};

const getAllQRCodes = async (req, res) => {
  try {
    const codes = await QRCode.find().sort({ createdAt: -1 });
    res.json(codes);
  } catch (error) {
    console.error("Error fetching QR codes:", error);
    res.status(500).json({ message: "Failed to fetch QR codes." });
  }
};

// GET METHOD: Retrieve a sample QR code (you can modify this as needed)
const getQRCode = async (req, res) => {
    try {
        const qrCodeDataUrl = await QRCodeGenerator.toDataURL('Sample QR Code');
        res.json({ qrCode: qrCodeDataUrl });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to generate QR code.' });
    }
};

module.exports = { generateQRCode, getQRCode, getAllQRCodes };

