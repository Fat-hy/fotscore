import express from "express";
import cors from "cors";
// import https from "https";
import dotenv from "dotenv";

// Routes and middleware
import apiRoutes from "./routes/apiRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 9100;

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api", apiRoutes);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`FOTSCORE Server is running on http://localhost:${PORT}`);
});
