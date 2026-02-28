import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    movie: {
      type: String,
      required: true
    },
    theatre: {
      type: String,
      required: true
    },
    showTime: {
      type: String,
      required: true
    },
    seats: {
      type: [String],
      required: true
    },
    totalPrice: {
      type: Number,
      required: true
    },
    status: {
      type: String,
      enum: ["BOOKED", "CANCELLED"],
      default: "BOOKED"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);