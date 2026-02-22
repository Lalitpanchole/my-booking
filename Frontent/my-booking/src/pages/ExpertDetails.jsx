import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function ExpertDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expert, setExpert] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchExpert = async () => {
      try {
        const res = await axios.get(`https://my-booking-backend-lnn3.onrender.com/api/experts/${id}`);
        setExpert(res.data);
      } catch (err) {
        console.error(err);
        setError("Expert not found or server error");
      }
    };
    fetchExpert();
  }, [id]);

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-red-600 font-medium">{error}</p>
      </div>
    );

  if (!expert)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-slate-600">Loading expert details...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-6">
        <div className="border-b border-slate-200 pb-4 mb-4">
          <h2 className="text-2xl font-bold text-indigo-600">{expert.name}</h2>
          <p className="text-slate-600 mt-1">{expert.category} • {expert.experience}</p>
          <p className="mt-2 text-sm text-slate-700">Rating: <span className="font-semibold">⭐ {expert.rating}</span></p>
        </div>

        <h3 className="text-lg font-semibold text-slate-800 mb-3">Available Slots</h3>

        {expert.availableSlots?.length > 0 ? (
          <div className="space-y-4">
            {expert.availableSlots.map((slot, index) => (
              <div key={index} className="border border-slate-200 rounded-lg p-4">
                <p className="font-medium text-slate-700 mb-2">{slot.date}</p>
                <div className="flex flex-wrap gap-2">
                  {slot.times.map((time, i) => (
                    <span
                      key={i}
                      onClick={() =>
                        navigate(`/booking/${expert._id}`, {
                          state: {
                            date: slot.date,
                            time,
                            expertName: expert.name,
                            category: expert.category,
                          },
                        })
                      }
                      className="px-3 py-1 text-sm rounded-full cursor-pointer bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition"
                    >
                      {time}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-500">No slots available</p>
        )}
      </div>
    </div>
  );
}
