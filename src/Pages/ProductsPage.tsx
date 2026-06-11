import { useNavigate } from "react-router-dom";
import Address from "../Components/Address";
import PageHeader from "../Components/PageHeader";
import BackImg from '../assets/Products/BackPhoto8.jpg';
import SmartCardImg from "../assets/Products/Smart.webp";
import SmartCityImg from "../assets/Products/SmartCity.jpg";
import SurveilanceImg from "../assets/Products/Camera.avif";
import VRARImg from "../assets/Solutions/VR.jpg";
import AIMLImg from "../assets/Products/AIML.jpg";
import IOTImg from "../assets/WhatWeDo/IoT.jpg";
import CloudImg from "../assets/Products/AIML.jpg";
import ITSourcesImg from "../assets/Products/AIML.jpg";

const ProductsPage = () => {
  const navigate = useNavigate();

  const images = [
    SmartCardImg,
    SmartCityImg,
    SurveilanceImg,
    VRARImg,
    AIMLImg,
    IOTImg,
    CloudImg,
    ITSourcesImg,
  ];

  const names = [
    "Smart Card Solutions",
    "Smart City & Safe City",
    "Video Surveillance System",
    "VR / AR",
    "AI / ML",
    "Internet of Things (IoT)",
    "Cloud Services",
    "Managed IT Outsourcing",
  ];

  const paths = [
    "/products/smart-card-solutions",
    "/products/smart-city-safe-city",
    "/products/video-surveillance",
    "/products/vr-ar",
    "/products/ai-ml",
    "/products/iot",
    "/products/cloud-service",
    "/products/managed-it-outsourcing",
  ];

  return (
    <div className="flex flex-col min-h-screen w-full">

      {/* Page Header */}
      <div className="relative z-30">
        <PageHeader
          title="Products"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Products", path: "/products" },
          ]}
          activeIndex={1}
        />
      </div>

      {/* Background Section */}
      <div
        className="relative w-full flex-1 overflow-hidden"
        style={{
          backgroundImage: `url(${BackImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55 z-10"></div>

        {/* Top & Bottom Gradients */}
        <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-b from-black/100 to-transparent z-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-black/100 to-transparent z-20 pointer-events-none"></div>

        {/* Main Content */}
        <main className="relative z-30 max-w-7xl mx-auto px-5 sm:px-8 md:px-10 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {images.map((img, index) => (
              <div
                key={index}
                className="group rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition-shadow duration-300"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <img
                  src={img}
                  alt={names[index]}
                  className="w-full h-52 sm:h-56 md:h-64 object-cover rounded-t-xl"
                />
                <div className="p-4 text-center bg-gradient-to-b from-gray-50 to-white">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2 sm:mb-4">
                    {names[index]}
                  </h3>
                  <button
                    onClick={() => navigate(paths[index])}
                    className="text-blue-600 font-semibold hover:underline"
                  >
                    Read More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Footer */}
      <div className="w-full mt-auto">
        <Address />
      </div>
    </div>
  );
};

export default ProductsPage;
