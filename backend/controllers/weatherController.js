import axios from "axios";
import SearchHistory from "../models/SearchHistory.js";

// -----------------------
// Get Weather By City
// -----------------------
export const getWeather = async (req, res) => {
  try {
    const city = req.params.city;
    const apiKey = process.env.WEATHER_API_KEY;

    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await axios.get(url);

    // Save search history to DB
    await SearchHistory.create({ city });

    res.json({
      city: response.data.name,
      temperature: response.data.main.temp,
      humidity: response.data.main.humidity,
      wind: response.data.wind.speed,
      condition: response.data.weather[0].description,
    });

  } catch (error) {
    res.status(500).json({ error: "City not found" });
  }
};


// -----------------------
// Get Search History (NEW FUNCTION)
// -----------------------
export const getHistory = async (req, res) => {
  try {
    const history = await SearchHistory.find()
      .sort({ createdAt: -1 })
      .limit(5); // last 5 searches

    res.json(history);
  } catch (err) {
    res.status(500).json({ message: "Failed to load history" });
  }
};
