import React, { useEffect, useRef } from "react";

import AwardWinningImg from "../assets/HomePage/Awards.png";
import TANGEDCOImg from "../assets/OurClients/TANGEDCO.png";
import TWADImg from "../assets/OurClients/TWAD.png";
import SCRBImg from "../assets/OurClients/Police.png";

import backgroundImage from "../assets/HomePage/back13.jpg";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const AwardDetailsPage: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number;

    const animate = () => {
      if (!sectionRef.current || !leftRef.current || !rightRef.current) {
        rafId = requestAnimationFrame(animate);
        return;
      }

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;

      // Real scroll-based progress
      const scrollProgress = clamp(
        (vh - rect.top) / (rect.height - vh),
        0,
        1
      );

      // Left → center
      const leftX = lerp(-300, 0, scrollProgress);
      const leftOpacity = lerp(0, 1, scrollProgress);

      // Right → center
      const rightX = lerp(300, 0, scrollProgress);
      const rightOpacity = lerp(0, 1, scrollProgress);

      leftRef.current.style.transform = `translateX(${leftX}px)`;
      leftRef.current.style.opacity = `${leftOpacity}`;

      rightRef.current.style.transform = `translateX(${rightX}px)`;
      rightRef.current.style.opacity = `${rightOpacity}`;

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(rafId);
  }, []);

  const logos = [TANGEDCOImg, TWADImg, SCRBImg];

  return (
    /* SCROLL SPACE */
    <section ref={sectionRef} className="relative h-[200vh] ">
      
      {/* VIEWPORT */}
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">

        {/* BACKGROUND */}
        <img
          src={backgroundImage}
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover opacity-40 z-0"
        />

        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-black to-transparent z-10" />
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black to-transparent z-10" />

        {/* CONTENT */}
        <div className="relative z-20 max-w-[1200px] w-full px-6 md:px-12">
          <h1 className="text-3xl md:text-4xl font-bold text-orange-400 text-center mb-12">
            Award Winning Applications
          </h1>

          <div className="flex flex-col md:flex-row items-center gap-12">
            
            {/* LEFT */}
            <div
              ref={leftRef}
              style={{ transform: "translateX(-300px)", opacity: 0 }}
            >
              <img
                src={AwardWinningImg}
                alt="Award Winning"
                className="h-[260px] md:h-[300px] object-contain drop-shadow-2xl"
              />
            </div>

            {/* RIGHT */}
            <div
              ref={rightRef}
              className="max-w-[700px] text-center md:text-left"
              style={{ transform: "translateX(300px)", opacity: 0 }}
            >
              <p className="font-semibold text-2xl text-orange-400 mb-4">
                TANCEM
              </p>

              <p className="text-white text-lg leading-relaxed">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Ducimus suscipit nemo vero recusandae mollitia sapiente.
              </p>

              <div className="mt-10 flex flex-wrap gap-5 justify-center md:justify-start">
                {logos.map((logo, i) => (
                  <img
                    key={i}
                    src={logo}
                    alt="Client"
                    className="h-[90px] w-[90px] rounded-full shadow-md"
                  />
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardDetailsPage;
