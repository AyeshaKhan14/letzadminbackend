const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

// env config
dotenv.config();

// app setup
const app = express();
app.use(cors());
app.use(express.json());

// db connect
connectDB();

// routes
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

// server listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT} 🚀`));
