
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(cookieParser());
app.use("/api/auth", authRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("User Authentication API is running!");
});


const PORT = process.env.PORT || 5000;

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });


app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Authentication API is healthy!",
        status: "Active"
    });
});
app.get("/api/welcome", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to User Authentication System!",
        developer: "Rehana"
    });
});