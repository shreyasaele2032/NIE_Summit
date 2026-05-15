import { useEffect, useState } from "react";
import axios from "axios";
import RecruitmentCard from "../components/RecruitmentCard";

export default function RecruitmentDashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5005/api/recruitment")
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen p-10 bg-gradient-to-br from-gray-100 to-white">

      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Recruitment Sessions
      </h1>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : data.length === 0 ? (
        <p className="text-center text-gray-500">
          No recruitment sessions available.
        </p>
      ) : (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((item) => (
            <RecruitmentCard key={item._id} item={item} />
          ))}
        </div>
      )}

    </div>
  );
}