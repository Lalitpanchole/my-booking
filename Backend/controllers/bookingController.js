import Booking from "../models/Booking.js";

/* CREATE BOOKING */
export const createBooking = async (req, res) => {
  try {
    const { expertId, name, email, phone, date, time, notes } = req.body;

    // 🔴 Prevent double booking
    const existingBooking = await Booking.findOne({
      expertId,
      date,
      time,
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "This slot is already booked",
      });
    }

    const booking = new Booking({
      expertId,
      name,
      email,
      phone,
      date,
      time,
      notes,
    });

    await booking.save();

    res.status(201).json({
      message: "Booking successful",
      booking,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

/* GET BOOKINGS BY EMAIL */
export const getBookingsByEmail = async (req, res) => {
  try {
    const { email } = req.query;

    const bookings = await Booking.find({ email }).populate("expertId");

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
// GET /api/bookings/all
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("expertId", "name category"); // show expert name & category
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // "Confirmed" or "Completed" or "Rejected"

    const booking = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!booking) return res.status(404).json({ message: "Booking not found" });

    res.status(200).json({ message: "Status updated", booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};