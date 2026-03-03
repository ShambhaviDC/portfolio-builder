const cors = require("cors");
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authMiddleware = require("./middleware/authMiddleware");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/portfolio", require("./routes/portfolioRoutes"));

// Protected Route
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "You accessed protected route!",
    userId: req.user,
  });
});

app.get("/", (req, res) => {
  res.send("Backend + DB working 🚀");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});