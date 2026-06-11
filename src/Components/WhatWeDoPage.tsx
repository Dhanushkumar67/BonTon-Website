import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import ProjectImg from "../assets/WhatWeDo/GovtProject.jpg";
import IoTImg from "../assets/WhatWeDo/IoT.jpg";
import TeamImg from "../assets/WhatWeDo/Team.webp";
import ERPImg from "../assets/WhatWeDo/ERP.webp";
import GoveranceImg from "../assets/WhatWeDo/Goverance.jpg";
import SurvilenceImg from "../assets/WhatWeDo/Survilence.webp";
import WebImg from "../assets/WhatWeDo/Web.png";
import backgroundVideo from "../assets/WhatWeDo/backvideo1.mp4";

const WhatWeDoPage = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  // Two separate visible states:
  // - desktopVisible toggles on mouse enter / leave
  // - mobileVisible toggles by IntersectionObserver (once)
  const [desktopVisible, setDesktopVisible] = useState(false);
  const [mobileVisible, setMobileVisible] = useState(false);

  // Detect whether device supports hover (desktop-like)
  const [supportsHover, setSupportsHover] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia?.("(hover: hover) and (pointer: fine)").matches
      : false
  );

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const handler = () => setSupportsHover(mq.matches);
    // listen for changes (e.g., when rotating device or connecting a mouse)
    if (mq.addEventListener) {
      mq.addEventListener("change", handler);
    } else {
      // fallback for older browsers
      // @ts-ignore
      mq.addListener(handler);
    }
    return () => {
      if (mq.removeEventListener) {
        mq.removeEventListener("change", handler);
      } else {
        // @ts-ignore
        mq.removeListener(handler);
      }
    };
  }, []);

  // IntersectionObserver for mobile/tablet (only when hover not supported)
  useEffect(() => {
    if (supportsHover) return; // don't use scroll-based trigger on hover-capable devices

    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setMobileVisible(true);
          obs.disconnect(); // one-shot; remove this line if you want toggle on scroll out/in
        }
      },
      { threshold: 0.25 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [supportsHover]);

  const clients = [
    { name: "200+ Government Project Modules", Img: ProjectImg, path: "/govt-projects" },
    { name: "Video Surveillance System", Img: SurvilenceImg, path: "/surveillance" },
    { name: "500+ Strong Tech Team", Img: TeamImg, path: "/tech-team" },
    { name: "Advanced IoT and Telematics System", Img: IoTImg, path: "/iot-telematics" },
    { name: "Tailored ERP and SCM Solutions", Img: ERPImg, path: "/erp-solutions" },
    { name: "E-Governance Solutions", Img: GoveranceImg, path: "/e-governance" },
    { name: "Web and Mobile Application", Img: WebImg, path: "/web-mobile" },
  ];

  // decide which visible state to use for rendering
  const shouldAnimate = supportsHover ? desktopVisible : mobileVisible;

  return (
    <div
      ref={containerRef}
      className="w-full relative py-16 h-full"
      // Attach hover handlers only when device supports hover to avoid accidental triggers on touch
      onMouseEnter={supportsHover ? () => setDesktopVisible(true) : undefined}
      onMouseLeave={supportsHover ? () => setDesktopVisible(false) : undefined}
    >
      {/* Background Video */}
      <div className="absolute inset-0 -z-10">
        <video
          src={backgroundVideo}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full  object-cover opacity-50"
        />
      </div>

              <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-gray-950/100 to-transparent pointer-events-none z-20" />
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/100 to-transparent pointer-events-none z-20" />

      {/* Heading */}
      <div className="flex items-center justify-center mb-10 relative z-30">
        <h1 className="text-4xl font-bold text-[rgb(255,143,5)] drop-shadow-xl mt-10">
          What We Do ?
        </h1>
      </div>

      {/* Cards Grid */}
      <div className="w-full px-6 md:px-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 place-items-center relative z-30">
        {clients.map((client, index) => {
          const isLeftSide = index < 4; // first row slide from left, others from right

          // stagger the delay neatly
          const delayMs = index * 100;

          return (
            <div
              key={index}
              onClick={() => navigate(client.path)}
              className="w-full max-w-[260px] sm:max-w-[300px] border-2 border-white/90 rounded-xl cursor-pointer 
                         transition-transform duration-700 ease-out will-change-transform"
              style={{
                transform: shouldAnimate
                  ? "translate3d(0,0,0)"
                  : isLeftSide
                  ? "translate3d(-448%,0,0)"
                  : "translate3d(448%,0,0)",
                transitionDelay: shouldAnimate ? `${delayMs}ms` : "0ms",
              }}
            >
              <div
                className="relative h-[240px] sm:h-[260px] w-full rounded-xl shadow-lg overflow-hidden"
                style={{
                  backgroundImage: `url(${client.Img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  transform: "translateZ(0)",
                }}
              >
                <div className="absolute inset-0 bg-black/40 flex items-end justify-center p-4">
                  <h2 className="text-white text-center text-md sm:text-lg font-semibold drop-shadow-lg">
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

export default WhatWeDoPage;
