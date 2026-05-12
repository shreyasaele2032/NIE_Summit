import { useEffect, useRef, useState } from "react";

export default function About() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center px-6 py-8">

      {/* 🔥 TOP WEBSITE CONTENT SECTION */}
      <div className="text-center max-w-4xl mb-6">

        <h1 className="text-5xl font-bold text-black mb-6">
          Motive Of NIE Summit
        </h1>

        <p className="text-lg text-black leading-relaxed ">
          NIE Summit is a centralized platform designed to connect all clubs
          and students of our college.It is designed to help club members and club leads by reducing manual work. Here you can explore upcoming events,
          stay updated with club activities, and manage event information
          efficiently. Our goal is to improve communication between club
          leads and students using a modern digital system.
        </p>

      </div>

      {/* Frosted Glass Card */}
      <div className="backdrop-blur-2xl bg-white 
                       rounded-3xl py-4 max-w-5xl w-full text-center">

        <h1 className="text-4xl text-black font-bold mb-3">
          About Us
        </h1>

        {/* Images Section */}
        <div
          ref={sectionRef}
          className="flex flex-col md:flex-row justify-center items-stretch gap-12"
        >

          {/* Card 1 */}
          <div
            className={`flex flex-col items-center backdrop-blur-xl bg-white
            rounded-2xl p-6 w-72 transition-all duration-700
            ${visible ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
          >
            <img
              src="/images/image1.jpg"
              className="w-48 h-48 rounded-full object-cover mb-4"
            />

            <h1 className="text-black font-bold text-2xl mb-2 whitespace-nowrap">
              Shreyas A S
            </h1>

            <h2 className="text-gray-700 leading-relaxed">
              ISE-C 4th Sem
              <br />
              Technical Core Member at
              <br />
              The Byte Club NIE
            </h2>
          </div>

          {/* Card 2 */}
          <div
            className={`flex flex-col items-center backdrop-blur-xl bg-white
            rounded-2xl p-6 w-72 transition-all duration-700 delay-200
            ${visible ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
          >
            <img
              src="/images/image2.jpg"
              className="w-48 h-48 rounded-full object-cover mb-4"
            />

            <h1 className="text-black font-bold text-2xl mb-2 whitespace-nowrap">
              Sreerangan Sreeraman
            </h1>

            <h2 className="text-gray-800 leading-relaxed">
              ISE-C 4th Sem
              <br />
              Creativity, Marketing and Sponsorship Lead at
              <br />
              The Anveshan NIE
            </h2>
          </div>

        </div>

      </div>
    </div>
  );
}