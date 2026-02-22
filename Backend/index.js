import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./DB.js";
import expertRoutes from './routes/expertRoutes.js'
import bookingRoutes from "./routes/bookingRoutes.js";
dotenv.config();
const app = express();
app.use(cors({
  origin: "http://localhost:5173",              
}));
app.use(express.json());
connectDB();
app.get("/", (req, res) => {
  res.send(" API Running 🚀");
});
app.use("/api/experts", expertRoutes);
app.use("/api/bookings", bookingRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

