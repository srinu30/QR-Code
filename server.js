const express =  require('express');
const cors = require('cors');
const connectDb = require("./config/connectDb");
const dotenv = require('dotenv');
const qrCodeRoutes = require('./routes/qrCodeRoutes');


dotenv.config();

const app = express();

connectDb();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Welcome to the QR Code App");
});

app.use('/api/qrcode', qrCodeRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
});
