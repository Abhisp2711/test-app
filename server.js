import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI);

app.use("/api", authRoutes);

// test api
app.get("/", (req, res) => {
  res.json({ message: "Welcome to api" });
});

app.listen(5000, () => console.log("API running on http://localhost:5000"));
