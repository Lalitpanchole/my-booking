import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Experts() {
  const [experts, setExperts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchExperts = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://my-booking-backend-lnn3.onrender.com/api/experts", {
        params: { search, category },
      });
      setExperts(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperts();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-indigo-600 mb-6">Experts</h2>

        <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-slate-200 rounded-md px-3 py-2
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-slate-200 rounded-md px-3 py-2
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">All Categories</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
          </select>
          <button
            onClick={fetchExperts}
            className="bg-indigo-600 text-white px-5 py-2 rounded-md hover:bg-indigo-700 transition"
          >
            Search
          </button>
        </div>

        {loading ? (
          <p className="text-slate-600">Loading experts...</p>
        ) : experts.length === 0 ? (
          <p className="text-slate-500">No experts found</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {experts.map((expert) => (
              <div
                key={expert._id}
                className="bg-white rounded-xl shadow-sm p-5 border border-slate-200 hover:shadow-md transition"
              >
                <h3 className="text-xl font-semibold text-slate-800">{expert.name}</h3>
                <p className="text-sm text-slate-600 mt-1">{expert.category} • {expert.experience}</p>
                <p className="mt-2 text-sm text-slate-700">
                  Rating: <span className="font-medium">⭐ {expert.rating}</span>
                </p>
                <Link
                  to={`/experts/${expert._id}`}
                  className="inline-block mt-4 text-emerald-600 font-medium hover:underline"
                >
                  View Details →
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
