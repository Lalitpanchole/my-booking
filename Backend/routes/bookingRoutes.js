import express from "express";
import {
  createBooking,
  getBookingsByEmail, getAllBookings ,updateBookingStatus
} from "../controllers/bookingController.js";

const router = express.Router();

router.post("/", createBooking);
router.get("/", getBookingsByEmail);
router.get("/all", getAllBookings);
router.patch("/:id/status", updateBookingStatus);
export default router;