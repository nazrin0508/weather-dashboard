import express from "express";
import { getWeather, getHistory } from "../controllers/weatherController.js";

const router = express.Router();

// IMPORTANT — Put this first
router.get("/", getHistory);

// Then city route
router.get("/:city", getWeather);

export default router;
