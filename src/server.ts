//console.log("Node Running");
// const http = require("http");

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { "Content-Type": "text/plain" });
//   res.end("In-Out Server Running Successfully");
// });

// server.listen(3000, () => {
//   console.log("Access Running Server at http://localhost:3000");
// });

// JS Content

// const express = require("express");
// const path = require("path");
// const app = express();
// const PORT = process.env.PORT || 3000;

// app.use(express.static(path.join(__dirname, "public")));

// app.get("/api/ping", (req, res) => { // Test Route
//     res.send({message: "Server is Live and Running"});
// });

// app.listen(PORT, () => {
//     console.log(`Access Running Server at http://localhost:${PORT}`);
// });

// TS Content
import express, { Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "../public")));

app.get("/api/ping", (req: Request, res: Response) => {
  // Test Route
  res.json({ message: "Server is Live and Running Successfully" });
});

app.listen(PORT, () => {
  console.log(`Server Running at http://localhost:${PORT}`);
});
