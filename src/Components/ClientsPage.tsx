import { useNavigate } from "react-router-dom";
import ScrollReveal from "../Components/ScrollReveal";

import TANGEDCOImg from "../assets/OurClients/TANGEDCO.png";
import TNEGAImg from "../assets/OurClients/TNEGA.png";
import ELCOTImg from "../assets/OurClients/ELCOT.png";
import TASMACImg from "../assets/OurClients/Tasmac.png";
import TWADImg from "../assets/OurClients/TWAD.png";
import GOVTImg from "../assets/OurClients/Govt.png";
import SCRBImg from "../assets/OurClients/Police.png";
import TANCEMImg from "../assets/OurClients/TANCEM.png";

import PoliceImg from "../assets/OurClients/SCRBPolice.jpg";
import CementImg from "../assets/OurClients/Cement.webp";
import EBImg from "../assets/OurClients/EB.avif";
import ComputerImg from "../assets/OurClients/Tnega.jpg";
import ElectronicsImg from "../assets/OurClients/Elcot.avif";
import SystemImg from "../assets/OurClients/TASMAC.webp";
import WaterImg from "../assets/OurClients/water.jpg";
import IrtImg from "../assets/OurClients/irt.webp";
import CodeVideo from "../assets/OurClients/ClientsVideo.mp4";

const ClientsPage = () => {
  const navigate = useNavigate();

  const clients = [
    { name: "SCRB", img: SCRBImg, bg: PoliceImg, size: { h: 80, w: 100 }, path: "/scrb" },
    { name: "TANCEM", img: TANCEMImg, bg: CementImg, size: { h: 90, w: 140 }, path: "/tancem" },
    { name: "TANGEDCO", img: TANGEDCOImg, bg: EBImg, size: { h: 85, w: 95 }, path: "/tangedco" },
    { name: "TNEGA", img: TNEGAImg, bg: ComputerImg, size: { h: 90, w: 130 }, path: "/tnega" },
    { name: "ELCOT", img: ELCOTImg, bg: ElectronicsImg, size: { h: 90, w: 180 }, path: "/elcot" },
    { name: "TASMAC", img: TASMACImg, bg: SystemImg, size: { h: 90, w: 150 }, path: "/tasmac" },
    { name: "TWAD", img: TWADImg, bg: WaterImg, size: { h: 85, w: 85 }, path: "/twad" },
    { name: "IRT", img: GOVTImg, bg: IrtImg, size: { h: 85, w: 110 }, path: "/irt" },

    { name: "SCRB", img: SCRBImg, bg: PoliceImg, size: { h: 80, w: 100 }, path: "/scrb" },
    { name: "TANCEM", img: TANCEMImg, bg: CementImg, size: { h: 90, w: 140 }, path: "/tancem" },
    { name: "TANGEDCO", img: TANGEDCOImg, bg: EBImg, size: { h: 85, w: 95 }, path: "/tangedco" },
    { name: "TNEGA", img: TNEGAImg, bg: ComputerImg, size: { h: 90, w: 130 }, path: "/tnega" },
    { name: "ELCOT", img: ELCOTImg, bg: ElectronicsImg, size: { h: 90, w: 180 }, path: "/elcot" },
    { name: "TASMAC", img: TASMACImg, bg: SystemImg, size: { h: 90, w: 150 }, path: "/tasmac" },
    { name: "TWAD", img: TWADImg, bg: WaterImg, size: { h: 85, w: 85 }, path: "/twad" },
    { name: "IRT", img: GOVTImg, bg: IrtImg, size: { h: 85, w: 110 }, path: "/irt" },
  ];

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  return (
    <ScrollReveal>
      <div className="relative w-full h-[700px] overflow-hidden">
        
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover -z-10 opacity-40 pointer-events-none"
          src={CodeVideo}
          autoPlay
          loop
          muted
          playsInline
        />

        {/* Gradients */}
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-gray-950/100 to-transparent pointer-events-none z-20" />
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-gray-950/100 to-transparent pointer-events-none z-20" />

        {/* Title */}
        <div className="pt-10 mt-10 flex items-center justify-center mb-5">
          <h1 className="text-3xl md:text-4xl font-bold text-orange-400 z-10">
            Our Clients
          </h1>
        </div>

        {/* Scrollable Grid */}
        <div
          className="relative z-10 h-[550px] p-1 overflow-y-scroll scrollbar-hide grid grid-cols-2 md:grid-cols-4 gap-6 px-6 md:px-16"
          onWheel={(e) => {
            const el = e.currentTarget;
            const atTop = el.scrollTop === 0;
            const atBottom = el.scrollHeight - el.scrollTop === el.clientHeight;

            if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom)) return;
            e.stopPropagation();
          }}
        >
          {clients.map((client, i) => {
            const row = Math.floor(i / 4) + 1; // 4 cards per row
            const animationClass = row % 2 === 1 ? "float-lr" : "float-rl";

            return (
              <div
                key={i}
                className={`
                  ${animationClass}
                  rounded-xl overflow-hidden 
                  relative flex flex-col items-center justify-between 
                  h-[240px] md:h-[160px] p-5 
                  transition-all duration-300 
                  hover:scale-105 active:scale-110 
                  cursor-pointer
                `}
                style={{
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
                onClick={() => handleNavigate(client.path)}
              >
                {/* Logo Box */}
                <div className="relative flex justify-center z-10 bg-white bg-opacity-20 rounded-xl h-[100px] w-[150px] p-2">
                  <img
                    src={client.img}
                    alt={client.name}
                    className="object-contain"
                    style={{
                      height: `${client.size.h}px`,
                      width: `${client.size.w}px`,
                    }}
                  />
                </div>

                {/* Name */}
                <h2 className="relative z-10 mt-2 text-white text-lg font-semibold text-center">
                  {client.name}
                </h2>
              </div>
            );
          })}
        </div>
      </div>
    </ScrollReveal>
  );
};

export default ClientsPage;
