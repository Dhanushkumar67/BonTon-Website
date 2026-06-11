import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { IoIosArrowDown } from "react-icons/io";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";
import LogoImg from "../assets/HomePage/logo.png";

interface NavbarProps {
  active: string;
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const Navbar: React.FC<NavbarProps> = ({ active, setActive }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const menuItems = [
    "Home",
    "Solutions",
    "About us",
    "Projects",
    "Products",
    "Blogs",
    "Contact us",
  ];

  const subSolutions = [
    { name: "Smart Card Solutions", path: "/smart-card" },
    { name: "VR / AR", path: "/vr-ar" },
    { name: "Enterprise Solutions", path: "/enterprise-solutions" },
    { name: "Marketing Solutions", path: "/digital-marketing" },
    { name: "Web / Mobile App", path: "/web-mobile-application" },
  ];

  const subProjects = [
    { name: "Police", path: "/police" },
    { name: "Smart City & Safe City", path: "/smartcity-safecity" },
    { name: "TNCSC CCTV & GPS", path: "/tncsc-cctv-gps" },
    { name: "Transport", path: "/transport" },
    { name: "TANGEDCO", path: "/tangedco" },
    { name: "Manufacturing", path: "/manufacturing" },
    { name: "Co-operative Society", path: "/co-operative-society" },
    { name: "Education", path: "/education" },
    { name: "CROP Management System", path: "/crop-management-system" },
  ];

  const subProducts = [
    { name: "Smart Card solutions", path: "/products/smart-card-solutions" },
    { name: "Smartcity & Safecity", path: "/products/smart-city-safe-city" },
    { name: "Video Surveillance System", path: "/products/video-surveillance" },
    { name: "VR/AR", path: "/products/vr-ar" },
    { name: "AI/ML", path: "/products/ai-ml" },
    { name: "Internet of Things", path: "/products/iot" },
    { name: "Cloud Services", path: "/products/cloud-service" },
    { name: "Managed IT Outsourcing", path: "/products/managed-it-outsourcing" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const routeToMenuItem: Record<string, string> = {
    "/": "Home",
    "/solutions": "Solutions",
    "/about": "About us",
    "/projects": "Projects",
    "/product": "Products",
    "/blogs": "Blogs",
    "/contact": "Contact us",
  };

  const blockNavActive =
    location.pathname === "/privacy-policy" ||
    location.pathname === "/terms-and-conditions";

  useEffect(() => {
    const path = location.pathname;
    if (blockNavActive) {
      setActive("");
      return;
    }
    if (routeToMenuItem[path]) {
      setActive(routeToMenuItem[path]);
      return;
    }
    [...subSolutions, ...subProjects, ...subProducts].forEach((item) => {
      if (item.path === path) setActive(item.name);
    });
  }, [location.pathname]);

  const isParentActive = (item: string) => {
    if (blockNavActive) return false;
    if (active === item) return true;
    if (item === "Solutions")
      return subSolutions.some((s) => s.name === active);
    if (item === "Projects")
      return subProjects.some((p) => p.name === active);
    if (item === "Products")
      return subProducts.some((p) => p.name === active);
    return false;
  };

  const handleNavigate = (item: string) => {
    setActive(item);
    setMobileOpen(false);
    const routes: Record<string, string> = {
      Home: "/",
      Solutions: "/solutions",
      "About us": "/about",
      Projects: "/police",
      Products: "/product",
      Blogs: "/blogs",
      "Contact us": "/contact",
    };
    navigate(routes[item] || "/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className={`fixed top-0 w-full h-[65px] flex items-center justify-between px-4 md:px-1 xl:px-7 z-[1001] transition-all duration-300 ${
        isScrolled ? "bg-black/90" : "bg-black"
      }`}
    >
      <img
        src={LogoImg}
        className="h-10 sm:h-12 cursor-pointer"
        onClick={() => handleNavigate("Home")}
      />

      {/* DESKTOP NAV */}
      <div className="hidden lg:flex items-center lg:space-x-4 xl:space-x-8 text-white">
        {menuItems.map((item) => {
          const hasDropdown =
            item === "Solutions" ||
            item === "Projects" ||
            item === "Products";
          const activeState = isParentActive(item);

          return (
            <div key={item} className="relative group">
              <button
                onClick={() => handleNavigate(item)}
                className={`flex items-center gap-1 text-md transition-all ${
                  activeState
                    ? "text-orange-400 scale-110 font-semibold"
                    : "hover:text-orange-400"
                }`}
              >
                {item}
                {hasDropdown && (
                  <IoIosArrowDown className="group-hover:rotate-180 transition-transform" />
                )}
              </button>

              {hasDropdown && (
                <div className="absolute left-0 mt-5 w-[260px] bg-orange-50 shadow-lg rounded text-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <ul
                    className="max-h-[240px] overflow-y-auto p-1 "
                    style={{
                      scrollbarWidth: "none",
                      msOverflowStyle: "none",
                    }}
                  >
                    {(item === "Solutions"
                      ? subSolutions
                      : item === "Projects"
                      ? subProjects
                      : subProducts
                    ).map((sub) => (
                      <li key={sub.name}>
                        <button
                          onClick={() => {
                            setActive(sub.name);
                            navigate(sub.path);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className={`block w-full text-left px-5 py-2 border-b border-gray-300 last:border-none ${
                            active === sub.name
                              ? "bg-orange-500 text-white rounded-lg"
                              : "hover:bg-orange-200 hover:text-orange-600 rounded-lg"
                          }`}
                        >
                          {sub.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* MOBILE BUTTON */}
      <button
        className="lg:hidden text-white text-3xl"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <IoMdClose /> : <RxHamburgerMenu />}
      </button>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="absolute top-[65px] left-0 w-full bg-black text-white py-4 z-[998] lg:hidden overflow-y-auto max-h-[85vh]">
          {menuItems.map((item) => {
            const hasDropdown =
              item === "Solutions" ||
              item === "Projects" ||
              item === "Products";

            return (
              <div key={item}>
                <button
                  onClick={() =>
                    hasDropdown
                      ? setMobileDropdown(
                          mobileDropdown === item ? null : item
                        )
                      : handleNavigate(item)
                  }
                  className={`flex justify-between items-center w-full px-5 py-3 text-lg border-b border-gray-700 ${
                    isParentActive(item)
                      ? "text-orange-400 font-semibold"
                      : ""
                  }`}
                >
                  {item}
                  {hasDropdown && (
                    <IoIosArrowDown
                      className={`transition-transform ${
                        mobileDropdown === item ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>

                {mobileDropdown === item && (
                  <div
                    className="bg-gray-900 max-h-[260px] overflow-y-auto"
                    style={{
                      scrollbarWidth: "none",
                      msOverflowStyle: "none",
                    }}
                  >
                    <ul>
                      {(item === "Solutions"
                        ? subSolutions
                        : item === "Projects"
                        ? subProjects
                        : subProducts
                      ).map((sub) => (
                        <li key={sub.name}>
                          <button
                            onClick={() => {
                              setActive(sub.name);
                              navigate(sub.path);
                              setMobileOpen(false);
                              setMobileDropdown(null);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className={`block w-full text-left px-8 py-2 border-b border-gray-700 ${
                              active === sub.name
                                ? "bg-orange-600 text-white"
                                : "hover:bg-gray-800"
                            }`}
                          >
                            {sub.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Navbar;
