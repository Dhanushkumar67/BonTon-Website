import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";

import ScrollToTop from "./Components/ScrollToTop";
import Navbar from "./Components/Navbar";

import WelcomePage from "./Pages/WelcomePage";
import Home from "./Pages/Home";
import SolutionsPage from "./Pages/SolutionsPage";
import SmartCardPage from "./Pages/Solutions/SmartCardPage";
import EnterpriseSolutionsPage from "./Pages/Solutions/EnterpriseSolutionsPage";
import DigitalMarketingPage from "./Pages/Solutions/DigitalMarketingPage";
import VRARPage from "./Pages/Solutions/VRARPage";
import WebMobilePage from "./Pages/Solutions/WebMobilePage";
import AboutUsPage from "./Pages/AboutUsPage";
import ContactPage from "./Pages/ContactPage";

import ProductsPage from "./Pages/ProductsPage";
import Police from "./Pages/Projects/Police";
import SmartCity from "./Pages/Projects/SmartCity";
import TNCSC from "./Pages/Projects/TNCSC";
import TransportPage from "./Pages/Projects/TransportPage";
import TANGEDCOPage from "./Pages/Projects/TANGEDCOPage";
import ManufacturingPage from "./Pages/Projects/ManufacturingPage";
import CooperativePage from "./Pages/Projects/CooperativePage";
import EducationPage from "./Pages/Projects/EducationPage";
import CROPManagementPage from "./Pages/Projects/CROPManagementPage";
import BlogsPage from "./Pages/BlogsPage";

import BackgroundImg from "./assets/HomePage/ground.png";
import SmartCardSolutionsPage from "./Pages/Products/SmartCardSolutionsPage";
import SmartCitySafeCityPage from "./Pages/Products/SmartCitySafeCity";
import VideoSurveillancePage from "./Pages/Products/VideoSurveillancePage";
import VRARProductPage from "./Pages/Products/VRARProductPage";
import AIMLPage from "./Pages/Products/AIMLPage";
import IOTPage from "./Pages/Products/IOTPage";
import CloudServicePage from "./Pages/Products/CloudServicePage";
import ManagedITPage from "./Pages/Products/ManagedITPage";

import GovtPage from "./Pages/WhatWeDoPage/GovtPage";
import SurveillancePage from "./Pages/WhatWeDoPage/SurveillancePage";
import TeamPage from "./Pages/WhatWeDoPage/TeamPage";
import IoTPage from "./Pages/WhatWeDoPage/IoTPage";
import ERPSCMPage from "./Pages/WhatWeDoPage/ERPSCMPage";
import GoverancePage from "./Pages/WhatWeDoPage/GoverancePage";
import WebPage from "./Pages/WhatWeDoPage/WebPage";

import SCRBPage from "./Pages/Our Clients/SCRBPage";
import ELCOTPage from "./Pages/Our Clients/ELCOTPage";
import IRTPage from "./Pages/Our Clients/IRTPage";
import TANCEMPage from "./Pages/Our Clients/TANCEMPage";
import TASMACPage from "./Pages/Our Clients/TASMACPage";
import TNEGAPage from "./Pages/Our Clients/TNEGAPage";
import TWADPage from "./Pages/Our Clients/TWADPage";

import PrivacyPolicyPage from "./Pages/PrivacyPolicyPage";
import TermsPage from "./Pages/TermsPage";

/* =======================
   404 PAGE
======================= */
const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center bg-black">
      <h1 className="text-6xl font-bold mb-4 text-white">404</h1>
      <p className="text-3xl mb-6 text-orange-500">Oops! Page not found.</p>
      <button
        className="px-6 py-2 border border-white text-white hover:bg-orange-500 hover:scale-110 rounded transition"
        onClick={() => navigate("/")}
      >
        Go Home
      </button>
    </div>
  );
};

/* =======================
   ROUTER CONTENT
======================= */
const AppContent: React.FC<{
  active: string;
  setActive: React.Dispatch<React.SetStateAction<string>>;
  showWelcome: boolean;
}> = ({ active, setActive, showWelcome }) => {
  const location = useLocation();

  const hideNavbar = location.pathname === "*";

  return (
    <div className="relative h-screen overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <img
          src={BackgroundImg}
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>

      {!showWelcome && !hideNavbar && (
        <Navbar active={active} setActive={setActive} />
      )}

      <div className="h-full scroll-container">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/solutions" element={<SolutionsPage setActive={setActive} />} />
          <Route path="/smart-card" element={<SmartCardPage />} />
          <Route path="/vr-ar" element={<VRARPage setActive={setActive} />} />
          <Route path="/enterprise-solutions" element={<EnterpriseSolutionsPage setActive={setActive} />} />
          <Route path="/digital-marketing" element={<DigitalMarketingPage setActive={setActive} />} />
          <Route path="/web-mobile-application" element={<WebMobilePage setActive={setActive} />} />
          <Route path="/about" element={<AboutUsPage setActive={setActive} />} />

          <Route path="/product" element={<ProductsPage />} />
          <Route path="/products/smart-card-solutions" element={<SmartCardSolutionsPage setActive={setActive} />} />
          <Route path="/products/smart-city-safe-city" element={<SmartCitySafeCityPage setActive={setActive} />} />
          <Route path="/products/video-surveillance" element={<VideoSurveillancePage setActive={setActive} />} />
          <Route path="/products/vr-ar" element={<VRARProductPage setActive={setActive} />} />
          <Route path="/products/ai-ml" element={<AIMLPage setActive={setActive} />} />
          <Route path="/products/iot" element={<IOTPage setActive={setActive} />} />
          <Route path="/products/cloud-service" element={<CloudServicePage setActive={setActive} />} />
          <Route path="/products/managed-it-outsourcing" element={<ManagedITPage setActive={setActive} />} />

          <Route path="/police" element={<Police setActive={setActive} />} />
          <Route path="/smartcity-safecity" element={<SmartCity setActive={setActive} />} />
          <Route path="/tncsc-cctv-gps" element={<TNCSC setActive={setActive} />} />
          <Route path="/transport" element={<TransportPage setActive={setActive} />} />
          <Route path="/tangedco" element={<TANGEDCOPage setActive={setActive} />} />
          <Route path="/manufacturing" element={<ManufacturingPage setActive={setActive} />} />
          <Route path="/co-operative-society" element={<CooperativePage />} />
          <Route path="/education" element={<EducationPage setActive={setActive} />} />
          <Route path="/crop-management-system" element={<CROPManagementPage setActive={setActive} />} />

          <Route path="/govt-projects" element={<GovtPage setActive={setActive} />} />
          <Route path="/surveillance" element={<SurveillancePage setActive={setActive} />} />
          <Route path="/tech-team" element={<TeamPage setActive={setActive} />} />
          <Route path="/iot-telematics" element={<IoTPage setActive={setActive} />} />
          <Route path="/erp-solutions" element={<ERPSCMPage setActive={setActive} />} />
          <Route path="/e-governance" element={<GoverancePage setActive={setActive} />} />
          <Route path="/web-mobile" element={<WebPage setActive={setActive} />} />

          <Route path="/elcot" element={<ELCOTPage setActive={setActive} />} />
          <Route path="/irt" element={<IRTPage setActive={setActive} />} />
          <Route path="/scrb" element={<SCRBPage setActive={setActive} />} />
          <Route path="/tancem" element={<TANCEMPage setActive={setActive} />} />
          <Route path="/tasmac" element={<TASMACPage setActive={setActive} />} />
          <Route path="/tnega" element={<TNEGAPage setActive={setActive} />} />
          <Route path="/twad" element={<TWADPage setActive={setActive} />} />

          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage setActive={setActive} />} />
          <Route path="/terms-and-conditions" element={<TermsPage setActive={setActive} />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </div>
  );
};

/* =======================
   APP ROOT
======================= */
const App: React.FC = () => {
  const [active, setActive] = useState<string>("Home");
  const [showWelcome, setShowWelcome] = useState<boolean>(false);

  useEffect(() => {
    const hasSeenWelcome = sessionStorage.getItem("welcome_shown");
    if (!hasSeenWelcome) {
      setShowWelcome(true);
      sessionStorage.setItem("welcome_shown", "true");
    }
  }, []);

  return (
    <>
      <BrowserRouter>
        {showWelcome && (
          <div className="fixed inset-0 z-50">
            <WelcomePage onFinish={() => setTimeout(() => setShowWelcome(false), 500)} />
          </div>
        )}
        <AppContent active={active} setActive={setActive} showWelcome={showWelcome} />
      </BrowserRouter>
    </>
  );
};

export default App;
