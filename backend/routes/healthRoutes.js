import express from "express";
import mongoose from "mongoose";

const router = express.Router();

const dbStates = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

router.get("/", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Server is healthy",
    db: dbStates[mongoose.connection.readyState] || "unknown",
    timestamp: new Date().toISOString(),
  });
});

export default router;
