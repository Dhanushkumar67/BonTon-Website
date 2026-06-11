import React from "react";
import BackVideo from "../assets/HomePage/WelcomeVideo11.mp4";
import { useNavigate } from "react-router-dom";

interface Breadcrumb {
  label: string;
  path: string;
}

interface PageHeaderProps {
  title: string;
  breadcrumbs: Breadcrumb[];
  activeIndex: number;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, breadcrumbs, activeIndex }) => {
  const navigate = useNavigate();

  return (
    <div className="relative text-white w-full h-[170px] flex flex-col justify-center items-center overflow-hidden mt-10">

      
      <video
        src={BackVideo}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      />

      
      <div className="absolute inset-0 bg-black/30" />

        <div className="absolute bottom-0 left-0 w-full h-24 
                bg-gradient-to-t from-black/100 to-transparent 
                pointer-events-none z-20">
            </div>
      
      <div className="relative z-10 text-center pb-8">
  <h1 className="text-2xl font-bold mb-2">{title}</h1>

  <div className="flex items-center justify-center text-md space-x-4 ">
    {breadcrumbs.map((item, index) => (
      <div key={index} className="flex items-center">
        <button
          onClick={() => navigate(item.path)}
          className={`
            transition-all duration-300 cursor-pointer
            ${
              index === activeIndex
                ? "text-[rgb(255,143,5)] scale-110 font-semibold"
                : "text-white hover:text-[rgb(255,143,5)]"
            }
          `}
        >
          {item.label}
        </button>

        {index < breadcrumbs.length - 1 && (
          <span className="ml-2 text-white">/</span>
        )}
      </div>
    ))}
  </div>
</div>

    </div>
  );
};

export default PageHeader;
