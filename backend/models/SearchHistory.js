import mongoose from "mongoose";

const SearchHistorySchema = new mongoose.Schema({
  city: { type: String, required: true },
  temp: Number,
  condition: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("SearchHistory", SearchHistorySchema);
