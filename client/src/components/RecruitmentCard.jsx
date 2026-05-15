export default function RecruitmentCard({ item }) {
  const handleClick = () => {
    const link = item?.recruitmentLink;

    if (link && link.trim() !== "") {
      window.open(link, "_blank");
    } else {
      alert("Recruitment link not available");
      console.log("Missing recruitmentLink:", item);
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
     
      <p className="text-3xl text-yellow-400 font-bold mb-2  uppercase tracking-wide">
        🏷️ {item.clubName}
      </p>

   
      <h3 className="text-xl font-bold mb-3">
        Recruitment Open For
      </h3>

     
      <div className="mb-4 space-y-2 text-sm">

        {item.eligibility && (
          <p className="text-white font-bold">
            🎓 {item.eligibility}
          </p>
        )}

        {item.deadline && (
          <p className="text-blue-400 font-bold">
            📅 Deadline: {new Date(item.deadline).toDateString()}
          </p>
        )}

        

        {item.contact && (
          <p className="text-green-400 font-bold">
            📞 {item.contact}
          </p>
        )}

      </div>

     
      <div className="flex justify-between items-center">
        <p className="text-sm text-blue-400 font-bold">
          🚀 Open for Applications
        </p>

        <p className="text-sm text-white font-bold">
          ⏰ Limited Time
        </p>
      </div>

      <p className="mt-4 text-sm text-green-400 font-bold">
        Click to Apply →
      </p>
    </div>
  );
}