import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: String,
  poster: String,
  language: String,
  rating: Number,
});

export default mongoose.model("Movie", movieSchema);
