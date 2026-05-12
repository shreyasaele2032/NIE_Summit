import { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../components/EventCard";

export default function Dashboard() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/events")
      .then(res => setEvents(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200 p-10">

      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">
          Upcoming Events
        </h1>
      </div>

      {/* Event Grid */}
      {events.length === 0 ? (
        <div className="text-center text-gray-500 text-lg">
          No events available.
        </div>
      ) : (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map(event => (
            <div key={event._id} className="hover:scale-105 transition duration-300">
              <EventCard event={event} />
            </div>
          ))}
        </div>
      )}

    </div>
  );
}