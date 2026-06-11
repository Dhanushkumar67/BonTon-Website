import { useState, useEffect } from "react";
import { CheckCheck, ChevronLeft, ChevronRight } from "lucide-react";
import PoliceImg from "../../assets/Project/SmartKavalar4.jpg";
import PoliceImg2 from "../../assets/Project/SmartKavalar2.webp";
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader";
import BackImg from '../../assets/Project/BackPhoto6.jpg';

interface PoliceProps {
  setActive?: React.Dispatch<React.SetStateAction<string>>;
}

const Police: React.FC<PoliceProps> = () => {
  const images = [PoliceImg, PoliceImg2];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setIndex((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="flex flex-col min-h-screen w-full">

      
      <div className="relative z-30">
        <PageHeader
          title="Project"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Project", path: "/police" },
            { label: "Police", path: "/police" }
          ]}
          activeIndex={2}
        />
      </div>

      
      <div
        className="relative flex-1 w-full overflow-hidden flex flex-col"
        style={{
          backgroundImage: `url(${BackImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-black/55 z-0"></div>

        {/* Gradient top/bottom for smooth fade */}
        <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-b from-black/100 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-black/100 to-transparent z-10 pointer-events-none"></div>

        {/* CONTENT */}
        <div className="relative z-20 flex-1 max-w-7xl mx-auto px-5 md:px-10 py-16 flex flex-col lg:flex-row gap-12">

          {/* LEFT SIDE TEXT */}
          <div className="flex-1 animate-bottom-to-top opacity-0 text-white">
            <h1 className="font-bold text-[rgb(255,143,5)] text-lg lg:text-xl tracking-tight">
              Smart Kavalar, Field Policing App
            </h1>

            <p className="mt-2">
              Tracking of Field Executives in real time by Higher officials for Reporting.
              Creation of Data bank and Geo-tagging to enable the location importance.
              API Integration with external Databases like Vahan, Sarathi etc.
            </p>

            <ul className="ms-10 mt-2 space-y-1">
              {[
                "Beat Creation / Allocation / Self assigned",
                "Perform the Beat, Field Duties & General Tasks",
                "Monitoring & Live Beat Tracking",
                "Generating Customized Reports",
                "SoS, Chat & Broadcast"
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCheck className="text-orange-500 mt-1" size={18} />
                  {text}
                </li>
              ))}
            </ul>

            <h1 className="font-bold text-[rgb(255,143,5)] text-lg lg:text-xl tracking-tight mt-10">
              Highlights of Smart Kavalar
            </h1>

            <p className="mt-2">
              Holds 20,000 concurrent users and total users experience above 75,000.
              Utilization of Google Map API above 3 lakh requests per day.
              Geo location tagging of important landmarks. Supports both web & mobile.
            </p>
          </div>

          {/* RIGHT SIDE SLIDER */}
          <div className="flex flex-col gap-4 w-full lg:w-[500px] order-1 lg:order-none animate-top-to-bottom opacity-0">
            <div className="relative w-full h-[350px] rounded overflow-hidden shadow-lg select-none">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className={`absolute inset-0 w-full h-full object-cover 
                    transition-opacity duration-700
                    ${i === index ? "opacity-100" : "opacity-0"}`}
                />
              ))}

              <button
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 p-2 rounded-full text-white"
              >
                <ChevronLeft size={24} />
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 p-2 rounded-full text-white"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

        </div>
      </div>

      
      <div className="mt-auto">
        <Address />
      </div>

    </div>
  );
};

export default Police;
