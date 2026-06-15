
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dns = require('dns');

// IPv4-க்கு முன்னுரிமை அளிக்கவும்
dns.setDefaultResultOrder('ipv4first');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    family: 4, // IPv4-ஐ மட்டும் பயன்படுத்த கட்டாயப்படுத்துகிறது
    serverSelectionTimeoutMS: 30000 // அதிக நேரம் கனெக்ட் ஆக காத்திருக்கவும்
  })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => {
    console.error("MongoDB Connection Error:", err.message);
  });

app.listen(5000, () => {
  console.log("Server running on port 5000");
});