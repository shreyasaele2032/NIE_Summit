export default function EventCard({ event }) {

  const handleClick = () => {
    console.log("EVENT CLICKED:", event);

    const link = event?.googleFormLink;

    if (link && link.trim() !== "") {
      window.open(link, "_blank");
    } else {
      alert("Registration link not available");
      console.log("Missing googleFormLink:", event);
    }
  };

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer bg-gradient-to-br from-gray-900 to-black 
                 text-white p-6 rounded-2xl 
                 shadow-xl border border-gray-700
                 hover:scale-105 hover:shadow-2xl
                 transition-all duration-300"
    >

      {/* CLUB NAME ADDED HERE */}
      <p className="text-sm text-yellow-400 font-semibold mb-2 uppercase tracking-wide">
        🏷️ {event.club}
      </p>

      <h3 className="text-2xl font-bold mb-3">
        {event.title}
      </h3>

      <p className="text-gray-300 mb-4 leading-relaxed">
        {event.description}
      </p>

      <div className="flex justify-between items-center">

        <p className="text-sm text-blue-400 font-medium">
          📅 {new Date(event.date).toDateString()}
        </p>

        <p className="text-sm text-gray-400">
          ⏰ {event.time}
        </p>

      </div>

      <p className="mt-4 text-sm text-green-400 font-semibold">
        Click to Register →
      </p>

    </div>
  );
}