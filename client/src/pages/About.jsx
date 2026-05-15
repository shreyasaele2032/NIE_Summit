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

      
      <div className="text-center max-w-4xl mb-6">

        

      </div>

      
      <div className="backdrop-blur-2xl bg-white 
                       rounded-3xl py-4 max-w-5xl w-full text-center">

        <h1 className="text-4xl text-black font-bold mb-3">
          About Us
        </h1>
        <br/>

        <p className="text-gray-800 font-bold mb-6"> Developed in 2026 • Built for college club management • Designed as a full stack MERN project. </p>

      
        <div
          ref={sectionRef}
          className="flex flex-col md:flex-row justify-center items-stretch gap-12"
        >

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

            <h2 className="text-gray-600 leading-relaxed font-bold">
              ISE-C 4th Sem
              <br />
              Technical Core Member at
              <br />
              The Byte Club NIE
            </h2>
            <br/>
            <span className="text-1xl text-black font-bold">
    Design • Develop • Deploy
  </span>
          

       
          
          </div>

        </div>

      </div>
    </div>
  );
}