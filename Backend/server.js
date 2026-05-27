const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const scanRoutes = require("./routes/scan");
const path = require("path");



dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());



app.get("/", (req, res) => {
  res.send("Brain Tumor Backend is running");
});

const authRoutes = require("./routes/auth");

app.use("/api/auth", authRoutes);
app.use("/api/scan", scanRoutes);
app.use("/uploads", express.static("uploads"));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

