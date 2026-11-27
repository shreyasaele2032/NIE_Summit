import { Link } from "react-router-dom";

export default function Home() {
  const clubs = [
    {
      name: "AEROtantrix",
      logo: "/aero.png",
      description:
        "Science, Technology & Engineering Official aeromodeling club of NIE Mysore Team of aerospace enthusiasts filled with passion to build beautiful flying machines National Institute of Engineering, Mysuru",
    },
    {
      name: "The BYTE Club NIE",
      logo: "/byte.png",
      description:
        "The 'Build Your Technical Expertise' Club NIE, Mysuru. Where passion meets innovation. Built by Team GDSC [23-24]. Empowering tech enthusiasts.",
    },
    {
      name: "Anveshan NIE",
      logo: "/anveshan.png",
      description:
        "The Applied Research and AIML Club at The National Institute of Engineering, Mysuru is committed to advancing knowledge in Artificial Intelligence and Machine Learning through research, innovation, and hands-on learning experiences.",
    },
    {
      name: "IEEE NIE",
      logo: "/ieee.png",
      description:
        "NISB is the IEEE student branch of National Institute of Engineering. It is one of the oldest and most active student branches of Karnataka.Having been active for more than 25 years, we have been honoured and humbled with numerous awards and accolades over time.",
    },
    {
      name: "OWASP NIE",
      logo: "/owasp.png",
      description:
        "OWASP NIE Student Chapter Tech • Fun • Innovation Cybersecurity | OpportunitiesLeave no bugs behind | Join us,NIE Mysuru",
    },
    {
      name: "Onyx E-Cell",
      logo: "/onyx.png",
      description:
        "Non profit organization. We are the E-Cell of NIE Mysuru and nurturing the entrepreneurial mindset since 2009,NIE Mysuru",
    },
    {
      name: "ISSA NIE",
      logo: "/issa.png",
      description:
        "Elevate, Connect, Thrive.Network with like-minded individuals.Grow professionally.Join the journey to success! #ISSAClub LEARN - GROW - CONNECT,NIE Mysuru",
    },
    {
      name: "HORTIX Club NIE",
      logo: "/hortix.png",
      description:
        "Agri • Sustainability • Technology Focused on real world problem solving.The platform aims to promote sustainable practices, agricultural advancements, and interdisciplinary collaboration to create meaningful impact in society.,NIE Mysuru"
    },
    {
      name: "The 4th Wall NIE",
      logo: "/wall.png",
      description:
        " 4th Wall is a cinema and acting club dedicated to nurturing creativity, storytelling, and performance skills. We bring together passionate individuals who love film, theatre, and expression, providing a platform to act, direct and write,NIE Mysuru",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">

     
      <div className="text-center py-20 px-6 bg-gradient-to-br from-black to-gray-800 text-white">

        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Welcome to NIE Summit
        </h1>

        <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
          NIE Summit is a centralized platform designed to connect all clubs
          and students of our college. It helps club members and club leads by
          reducing manual work and improving coordination. Through this
          platform, users can explore upcoming events, recruitment drives,
          stay updated with club activities, and manage event information
          efficiently. Our goal is to enhance communication between club
          leads and students using a modern and digital system.
        </p>

      </div>

      
      <div className="px-6 py-16">

        <h2 className="text-3xl font-bold text-center mb-12">
          Our Clubs
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {clubs.map((club, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 
                         p-6 rounded-2xl shadow-md
                         hover:shadow-xl hover:-translate-y-1
                         transition duration-300"
            >

             
              <img
                src={club.logo}
                alt={club.name}
                className="w-12 h-12 object-contain mb-4"
              />

              <h3 className="text-xl font-bold mb-3 text-black">
                {club.name}
              </h3>

              <p className="text-gray-800 font-semibold leading-relaxed">
                {club.description}
              </p>

            </div>
          ))}

        </div>
      </div>

    </div>
  );
}