import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get("https://my-booking-backend-lnn3.onrender.com/api/bookings/all");
      setBookings(res.data);
    } catch (err) {
      setError("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`https://my-booking-backend-lnn3.onrender.com/api/bookings/${id}/status`, { status });
      // update frontend state
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status } : b))
      );
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Confirmed":
        return "bg-green-100 text-green-800";
      case "Completed":
        return "bg-blue-100 text-blue-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-indigo-600">All Bookings</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg shadow-sm">
          <thead className="bg-indigo-50">
            <tr>
              {[
                "Expert",
                "Category",
                "Date",
                "Time",
                "Name",
                "Email",
                "Phone",
                "Notes",
                "Status",
                "Action",
              ].map((head) => (
                <th key={head} className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, idx) => (
              <tr key={b._id} className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-indigo-100 transition-colors`}>
                <td className="px-4 py-3 text-sm">{b.expertId.name}</td>
                <td className="px-4 py-3 text-sm">{b.expertId.category}</td>
                <td className="px-4 py-3 text-sm">{b.date}</td>
                <td className="px-4 py-3 text-sm">{b.time}</td>
                <td className="px-4 py-3 text-sm">{b.name}</td>
                <td className="px-4 py-3 text-sm">{b.email}</td>
                <td className="px-4 py-3 text-sm">{b.phone}</td>
                <td className="px-4 py-3 text-sm">{b.notes || "-"}</td>
                <td className="px-4 py-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusClass(b.status)}`}>
                    {b.status}
                  </span>
                </td>
                <td className="px-4 py-3 space-x-2">
                  {b.status === "Pending" && (
                    <>
                      <button
                        className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-sm"
                        onClick={() => updateStatus(b._id, "Confirmed")}
                      >
                        Confirm
                      </button>
                      <button
                        className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                        onClick={() => updateStatus(b._id, "Rejected")}
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
