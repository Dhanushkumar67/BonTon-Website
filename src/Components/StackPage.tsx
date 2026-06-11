import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import TANGEDCOImg from "../assets/OurClients/TANGEDCO.png";
import SCRBImg from "../assets/OurClients/Police.png";
import TANCEMImg from "../assets/OurClients/TANCEM.png";
import TNEGAImg from "../assets/OurClients/TNEGA.png";
import ELCOTImg from "../assets/OurClients/ELCOT.png";
import TASMACImg from "../assets/OurClients/Tasmac.png";
import TWADImg from "../assets/OurClients/TWAD.png";
import TNGOVTImg from "../assets/OurClients/Govt.png";
import BackgroundImg from "../assets/HomePage/back6.png";

const clients = [
  { name: "SCRB", img: SCRBImg, path: "/scrb" },
  { name: "TANCEM", img: TANCEMImg, path: "/tancem" },
  { name: "TANGEDCO", img: TANGEDCOImg, path: "/tangedco" },
  { name: "TNEGA", img: TNEGAImg, path: "/tnega" },
  { name: "ELCOT", img: ELCOTImg, path: "/elcot" },
  { name: "TASMAC", img: TASMACImg, path: "/tasmac" },
  { name: "TWAD", img: TWADImg, path: "/twad" },
  { name: "TN GOVT", img: TNGOVTImg, path: "/tn-govt" },
];

const StackPage = () => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [desktopVisible, setDesktopVisible] = useState(false);
  const [mobileVisible, setMobileVisible] = useState(false);
  const [supportsHover, setSupportsHover] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia?.("(hover: hover) and (pointer: fine)").matches
      : false
  );

  // Detect hover support
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const handler = () => setSupportsHover(mq.matches);
    if (mq.addEventListener) mq.addEventListener("change", handler);
    else mq.addListener(handler);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", handler);
      else mq.removeListener(handler);
    };
  }, []);

  // Mobile scroll-based trigger
  useEffect(() => {
    if (supportsHover) return;
    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setMobileVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [supportsHover]);

  const shouldAnimate = supportsHover ? desktopVisible : mobileVisible;

  return (
    <div
      ref={containerRef}
      className="w-full relative py-16 h-full px-4 md:px-10 lg:px-20 flex flex-col items-center"
      onMouseEnter={supportsHover ? () => setDesktopVisible(true) : undefined}
      onMouseLeave={supportsHover ? () => setDesktopVisible(false) : undefined}
    >
  
      <img
        src={BackgroundImg}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />
      <div className="absolute inset-0 bg-black/30 -z-10"></div>

    
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-black/90 to-transparent z-20" />
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/90 to-transparent z-20" />

      <h1 className="text-3xl sm:text-4xl font-bold text-[rgb(255,143,5)] drop-shadow-lg text-center mb-10 mt-10">
        Tech Stack We Work
      </h1>


      <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 w-full max-w-6xl">
        {clients.map((client, index) => {
          const isLeftSide = index < 4; 
          const rowIndex = index % 4; 
          const delayMs = rowIndex * 100;

        return (
          <div
            key={index}
            onClick={() => navigate(client.path)}
            className="w-full max-w-[250px] sm:max-w-[280px] rounded-xl cursor-pointer transition-transform duration-700 ease-out will-change-transform"
            style={{
              transform: shouldAnimate
                ? "translate3d(0,0,0)"
                : isLeftSide
                ? "translate3d(450%,0,0)"
                : "translate3d(-450%,0,0)",
            }}
          >
            {/* Card Background */}
            <div className="relative h-[180px] sm:h-[200px] rounded-xl shadow-lg overflow-hidden bg-white/20 flex items-center justify-center">
              
              {/* Logo Image */}
              <img
                src={client.img}
                alt={client.name}
                className="object-contain"
                style={{
                  width: "120px",  // control width
                  height: "120px", // control height
                }}
              />

             
              <div className="absolute bottom-2 w-full text-center">
                <h2 className="text-white text-sm sm:text-base font-semibold drop-shadow-lg">
                  {client.name}
                </h2>
              </div>
            </div>
          </div>
        );
        })}

      </div>
    </div>
  );
};

export default StackPage;


//import React, { useRef, useEffect, useState } from "react";

// import TANGEDCOImg from "../assets/TANGEDCO.png";
// import TNEGAImg from "../assets/TNEGA.png";
// import ELCOTImg from "../assets/ELCOT.png";
// import TASMACImg from "../assets/Tasmac.png";
// import SCRBImg from "../assets/Police.png";
// import TANCEMImg from "../assets/TANCEM.png";

// import CodeVideo from "../assets/ClientsVideo.mp4";
// import BackImg1 from "../assets/SmartKavalar4.jpg";
// import BackImg2 from '../assets/cementImg.jpg'
// import BackImg3 from '../assets/Tangedco1.jpg'
// import BackImg4 from '../assets/tnegaWork.jpg'
// import BackImg5 from '../assets/elcotWork.avif'
// import BackImg6 from '../assets/tasmacWork.jpg'



// interface Client {
//   name: string;
//   img: string;
//   bgImg: string;
// }

// const ClientsPage: React.FC = () => {
//   const clients: Client[] = [
//     { name: "SCRB", img: SCRBImg, bgImg: BackImg1 },
//     { name: "TANCEM", img: TANCEMImg, bgImg: BackImg2 },
//     { name: "TANGEDCO", img: TANGEDCOImg, bgImg: BackImg3 },
//     { name: "TNEGA", img: TNEGAImg, bgImg: BackImg4 },
//     { name: "ELCOT", img: ELCOTImg, bgImg: BackImg5 },
//     { name: "TASMAC", img: TASMACImg, bgImg: BackImg6 },
//   ];

//   const scrollRef = useRef<HTMLDivElement>(null);
//   const [logoOffsets, setLogoOffsets] = useState<number[]>(
//     Array(clients.length).fill(0)
//   );

//   useEffect(() => {
//     const el = scrollRef.current;
//     if (!el) return;

//     let lastScrollLeft = el.scrollLeft;

//     const handleScroll = () => {
//       const delta = el.scrollLeft - lastScrollLeft;
//       lastScrollLeft = el.scrollLeft;

//       const cards = Array.from(el.querySelectorAll(".client-card")) as HTMLElement[];
//       const containerRect = el.getBoundingClientRect();
//       const containerCenterX = containerRect.left + containerRect.width / 2;

//       const newOffsets = [...logoOffsets];

//       cards.forEach((card, i) => {
//         const rect = card.getBoundingClientRect();
//         const cardCenterX = rect.left + rect.width / 2;
//         const distanceToCenter = Math.abs(containerCenterX - cardCenterX);

//         const cardWidth = rect.width;
//         const logoWidth = 170;

//         // Only move logo when card is near center (within half width)
//         if (distanceToCenter < cardWidth / 2) {
//           let move = newOffsets[i] + delta;
//           move = Math.max(0, Math.min(move, cardWidth - logoWidth));
//           newOffsets[i] = move;
//         }
//       });

//       setLogoOffsets(newOffsets);
//     };

//     el.addEventListener("scroll", handleScroll);

//    const onWheel = (e: WheelEvent) => {
//   const el = scrollRef.current;
//   if (!el) return;

//   const maxScrollLeft = el.scrollWidth - el.clientWidth;

//   if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
    
//     let newScrollLeft = el.scrollLeft + e.deltaY * 2;

  
//     newScrollLeft = Math.max(0, Math.min(newScrollLeft, maxScrollLeft));


//     if (newScrollLeft !== el.scrollLeft) {
//       e.preventDefault();
//       el.scrollLeft = newScrollLeft;
//     }
//   }
// };



//     el.addEventListener("wheel", onWheel, { passive: false });

//     return () => {
//       el.removeEventListener("scroll", handleScroll);
//       el.removeEventListener("wheel", onWheel);
//     };
//   }, [logoOffsets]);

//   return (
//     <div className="relative w-full h-screen overflow-hidden">
      
//       <video
//         className="absolute inset-0 w-full h-full object-cover opacity-30 -z-10"
//         src={CodeVideo}
//         autoPlay
//         loop
//         muted
//         playsInline
//       />

//       <div className="absolute top-0 left-0 w-full h-24 
//           bg-gradient-to-b from-gray-950/100 to-transparent z-10" />

        
//         <div className="absolute bottom-0 left-0 w-full h-24
//           bg-gradient-to-t from-gray-950/100 to-transparent z-10" />


   
//       <div className="pt-10 flex justify-center mb-5 relative z-20">
//         <h1 className="text-3xl md:text-4xl font-bold text-orange-400">
//           Our Clients
//         </h1>
//       </div>

     
//       <div
//         ref={scrollRef}
//         className="relative z-20 flex gap-8 overflow-x-auto scrollbar-hide py-10 px-[50vw]"
//       >
//         {clients.map((client, i) => {
//           const logoWidth = 120;
//           return (
//             <div
//               key={i}
//               className="client-card relative flex-shrink-0 rounded-xl p-5 h-[350px] flex flex-col items-center w-[600px]"
//               style={{
//                 backgroundImage: `url(${client.bgImg})`,
//                 backgroundSize: "cover",
//                 backgroundPosition: "center",
//               }}
//             >
              
//               <div className="absolute inset-0 bg-black/40 rounded-xl pointer-events-none" />

             
//               <div className="relative w-full h-[150px] rounded-xl p-2 ">
//                 <img
//                   src={client.img}
//                   alt={client.name}
//                   className="absolute top-0 bg-white/40 p-1 mt-3.5 rounded-lg "
//                   style={{
//                     width: `${logoWidth}px`,
//                     height: `${logoWidth}px`,
//                     transform: `translateX(${logoOffsets[i]}px)`,
//                     transition: "transform 0.05s linear",
//                   }}
//                 />
//               </div>

             
//               <h2 className="mt-4 text-center text-orange-400 text-xl font-semibold relative z-10">
//                 {client.name}
//               </h2>

           
//               <p className="mt-2 text-center text-white text-sm relative z-10">
//                 Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa fugit
//                 praesentium in repellat est deserunt iste enim tenetur.
//               </p>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default ClientsPage;
