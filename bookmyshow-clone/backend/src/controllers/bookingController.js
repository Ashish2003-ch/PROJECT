import Booking from "../models/Booking.js";

// CREATE BOOKING
export const createBooking = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "User not authorized" });
    }

    const { movie, theatre, showTime, seats, totalPrice } = req.body;

    if (
      !movie ||
      !theatre ||
      !showTime ||
      !Array.isArray(seats) ||
      seats.length === 0 ||
      !totalPrice
    ) {
      return res.status(400).json({ message: "Invalid booking data" });
    }

    const booking = new Booking({
      userId: req.user._id,
      movie,
      theatre,
      showTime,
      seats,
      totalPrice
    });

    const savedBooking = await booking.save();
    res.status(201).json(savedBooking);
  } catch (error) {
    console.error("BOOKING ERROR:", error);
    res.status(500).json({ message: "Booking failed" });
  }
};

// GET MY BOOKINGS
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      userId: req.user._id
    }).sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};

// CANCEL BOOKING
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    if (booking.status === "CANCELLED") {
      return res.status(400).json({ message: "Already cancelled" });
    }

    booking.status = "CANCELLED";
    await booking.save();

    res.json({ message: "Booking cancelled successfully" });
  } catch (error) {
    console.error("Cancel error:", error);
    res.status(500).json({ message: "Cancel failed" });
  }
};