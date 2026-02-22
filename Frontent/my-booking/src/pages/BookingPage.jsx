import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function BookingPage() {
  const { expertId } = useParams(); // Route param
  const navigate = useNavigate();
  const location = useLocation();

  // Destructure slot info from state
  const { date: stateDate, time: stateTime, expertName, category } = location.state || {};

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState(stateDate || "");
  const [time, setTime] = useState(stateTime || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load slot from localStorage if state is missing
  useEffect(() => {
    if (!stateDate || !stateTime) {
      const savedSlot = JSON.parse(localStorage.getItem("selectedSlot"));
      if (savedSlot) {
        setDate(savedSlot.date);
        setTime(savedSlot.time);
      } else {
        // Redirect to slot selection page if no slot is found
        navigate(`/booking/${expertId}`);
      }
    } else {
      // Save current slot in localStorage
      localStorage.setItem(
        "selectedSlot",
        JSON.stringify({ date: stateDate, time: stateTime })
      );
    }
  }, [expertId, stateDate, stateTime, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!date || !time) {
      setError("⚠ No slot selected! Go back and select a slot.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await axios.post("https://my-booking-backend-lnn3.onrender.com/api/bookings", {
        expertId,
        name,
        email,
        phone,
        date,
        time,
        notes,
      });

      alert("✅ Booking successful!");
      navigate("/booking"); // go back to booking list or homepage
    } catch (err) {
      setError("⚠ Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // If slot missing
  if (!date || !time) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-red-600 font-medium">
          ⚠ No slot selected! Go back and select a slot.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-lg p-6 border">
          <h2 className="text-2xl font-bold text-indigo-600 mb-2">{expertName}</h2>
          <p className="text-slate-600 mb-4">
            {category} • {date} • {time}
          </p>

          {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="tel"
              placeholder="Your Phone"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <textarea
              placeholder="Your Notes (optional)"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2 rounded-lg text-white font-medium transition ${
                loading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {loading ? "Booking..." : "Confirm Booking"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
