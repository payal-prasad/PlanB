require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");


const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// connect database
connectDB();

app.get("/", (req, res) => {
  res.send("API running...");
});

// Routes
app.use("/api/auth", authRoutes);

// Global error handler (optional)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong", error: err.message });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
