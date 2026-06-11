import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import LogoImg from "../assets/HomePage/logo.png";

import {
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const Address = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isPrivacy = location.pathname === "/privacy-policy";
  const isTerms = location.pathname === "/terms-and-conditions";

  const handleNavigate = () => {
    if (location.pathname !== "/") navigate("/");
  };

  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === leftRef.current) {
              leftRef.current?.classList.add("slide-left-show");
            }
            if (entry.target === rightRef.current) {
              rightRef.current?.classList.add("slide-right-show");
            }
          }
        });
      },
      { threshold: 0.3 },
    );

    if (leftRef.current) observer.observe(leftRef.current);
    if (rightRef.current) observer.observe(rightRef.current);

    return () => observer.disconnect();
  }, []);

  const services = [
    { name: "Smart Card Solutions", path: "/smart-card" },
    { name: "VR / AR", path: "/vr-ar" },
    { name: "Enterprise Solutions", path: "/enterprise-solutions" },
    { name: "Marketing Solutions", path: "/digital-marketing" },
    { name: "Web / Mobile App", path: "/web-mobile-application" },
  ];

  const navigates = [
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
    { name: "About us", path: "/about" },
    { name: "Projects", path: "/project" },
    { name: "Products", path: "/product" },
    { name: "Blogs", path: "/blogs" },
    { name: "Contact us", path: "/contact" },
  ];

  return (
    <div className="bg-black text-white px-6 sm:px-8 md:px-10">
      <div
        className="
          max-w-7xl mx-auto grid
          grid-cols-1
          landscape:grid-cols-2
          md:portrait:grid-cols-2
          md:landscape:grid-cols-2
          lg:portrait:grid-cols-2
          lg:landscape:grid-cols-4
          gap-10 sm:gap-12
        "
      >
        <div ref={leftRef} className="space-y-4 mt-10 animate-left text-left">
          <img src={LogoImg} alt="Logo" className="h-10 w-auto" />

          <p className="text-gray-300 text-sm leading-relaxed">
            BonTon is all about uncompromising excellence. We believe in success
            through success. Winning our patron's win is our style of business.
          </p>

          <div className="mt-5">
            <h3 className="text-lg font-semibold text-[rgb(255,143,5)] mb-3">
              Follow Us
            </h3>

            <div className="flex gap-4">
              {[
                {
                  icon: FaTwitter,
                  link: "https://x.com/bontonsoftwares?s=11&t=vTrBzVzkGirHnqTASf4CAQ",
                },
                {
                  icon: FaInstagram,
                  link: "https://www.instagram.com/bonton_softwares?igsh=aGxiZ2VsbGp1em9q",
                },
                {
                  icon: FaLinkedin,
                  link: "https://www.linkedin.com/company/bonton-softwares-pvt-ltd---india/",
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <a
                    key={i}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-white p-3 rounded-full hover:bg-orange-500 hover:border-orange-500 transition-all"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="text-left mt-10">
          <h1 className="text-xl font-semibold mb-3 text-[#f78f1e]">
            Solutions
          </h1>
          <div className="border-t border-gray-600 pt-3">
            <ul className="space-y-2 text-gray-300 text-sm">
              {services.map((item, index) => (
                <li
                  key={index}
                  onClick={() => navigate(item.path)}
                  className="flex items-center cursor-pointer"
                >
                  <span className="w-2 h-2 bg-[rgb(255,143,5)] mr-3"></span>
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-left mt-10">
          <h1 className="text-xl font-semibold mb-3 text-[rgb(255,143,5)]">
            Quick Links
          </h1>
          <div className="border-t border-gray-600 pt-3">
            <ul className="space-y-2 text-gray-300 text-sm">
              {navigates.map((item, index) => (
                <li
                  key={index}
                  onClick={() => navigate(item.path)}
                  className="flex items-center cursor-pointer"
                >
                  <span className="w-2 h-2 bg-[rgb(255,143,5)] mr-3"></span>
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div ref={rightRef} className="mt-10 animate-right text-left">
          <h1 className="text-xl font-semibold mb-3 text-[rgb(255,143,5)]">
            Contact Us
          </h1>

          <div className="border-t border-gray-600 pt-4 space-y-6 text-gray-300 text-sm">
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-[rgb(255,143,5)] text-2xl" />
              <a
                href="https://maps.app.goo.gl/3j6jRMMqTA6pj1WCA"
                target="_blank"
                rel="noopener noreferrer"
              >
                Plot No: 143, 1st Floor, IIFL Towers,
                <br />
                Perungudi, Chennai - 600096
              </a>
            </div>

            <div className="flex items-start gap-4 break-all">
              <FaEnvelope className="text-[rgb(255,143,5)] text-2xl" />
              <a
                href="https://mail.google.com/mail/u/0/?ogbl#inbox?compose=CllgCHrhVNjSmSwzHcdCVKctgnsrkhpRqjSqQHsZrzwqlRFlrDWRfVzPqcRxWsffwGJMftvMmkL"
                target="_blank"
                rel="noopener noreferrer"
                className=""
              >
                info@bontonsoftwares.com
              </a>
            </div>

            <div className="flex items-start gap-4">
              <FaPhoneAlt className="text-[rgb(255,143,5)] text-2xl" />
              <a href="tel:+914424612769">044 24612769</a>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center mt-10 gap-4 border-t border-gray-600 py-4">
        <div className="flex gap-2">
          © Developed by
          <button onClick={handleNavigate} className="text-[rgb(255,143,5)]">
            BonTon Softwares
          </button>
        </div>

        <div className="flex gap-5">
          <button
            onClick={() => navigate("/privacy-policy")}
            className={isPrivacy ? "text-orange-400 underline" : ""}
          >
            Privacy Policy
          </button>
          <button
            onClick={() => navigate("/terms-and-conditions")}
            className={isTerms ? "text-orange-400 underline" : ""}
          >
            Terms & Conditions
          </button>
        </div>
      </div>
    </div>
  );
};

export default Address;
