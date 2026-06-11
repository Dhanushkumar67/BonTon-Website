import React, { useEffect, useState } from "react";
import BackgroundVideo from "../assets/HomePage/WelcomeVideo6.mp4";
import BontonImg from "../assets/HomePage/logo.png";
import "../index.css"; // make sure animations are here

interface WelcomePageProps {
  onFinish: () => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onFinish }) => {
  const [showText, setShowText] = useState(false);
  const [hideText, setHideText] = useState(false);
  const [pageExit, setPageExit] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowText(true), 800);
    const t2 = setTimeout(() => setHideText(true), 2500);

    const t3 = setTimeout(() => {
      setPageExit(true);
      setTimeout(onFinish, 800);
    }, 2500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onFinish]);

  return (
    <div
      className={`
        welcome-page-container fixed inset-0 z-[999] w-full min-h-screen bg-black
        transition-all duration-700
        ${pageExit ? "animate-pageZoomForwardFadeOut" : ""}
        flex items-center justify-center
      `}
    >
      {/* Video Background */}
      <video
        src={BackgroundVideo}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Center Content */}
      <div className="relative z-20 flex flex-col items-center justify-center px-4 sm:px-10">
        <div
          className={`
            text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-4 opacity-0
            ${showText && !hideText ? "animate-zoomInFade" : ""}
            ${hideText ? "animate-zoomOutFade" : ""}
            text-center
          `}
        >
          WELCOME TO
        </div>

        <img
          src={BontonImg}
          alt="Logo"
          className={`
            h-16 sm:h-20 md:h-24 w-auto opacity-0
            ${showText && !hideText ? "animate-zoomInFade" : ""}
            ${hideText ? "animate-zoomOutFade" : ""}
          `}
        />
      </div>
    </div>
  );
};

export default WelcomePage;
