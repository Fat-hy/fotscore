import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import https from "https";
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Sample route
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// HTTPS request using ES Modules style
const options = {
  method: "GET",
  hostname: "sportapi7.p.rapidapi.com",
  port: null,
  path: "/api/v1/sport/football/categories",
  headers: {
    "x-rapidapi-key": "cb1490e1fbmsh81e77104b00a329p1d7d54jsn3fc3a262cc02",
    "x-rapidapi-host": "sportapi7.p.rapidapi.com",
  },
};

const req = https.request(options, function (res) {
  const chunks = [];

  res.on("data", function (chunk) {
    chunks.push(chunk);
  });

  res.on("end", function () {
    const body = Buffer.concat(chunks);
    console.log(body.toString());
  });
});

req.end();
