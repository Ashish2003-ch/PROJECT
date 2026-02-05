import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: String,
  movie: String,
  seats: Array,
  total: Number,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Booking", bookingSchema);
