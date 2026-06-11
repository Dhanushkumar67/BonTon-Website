import { useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";

import Logo from "../Components/Logo";
import Content from "../Components/Content";
import ClientsPage from "../Components/ClientsPage";
import AwardsDetailsPage from "../Components/AwardDetailsPage";
import WhatWeDoPage from "../Components/WhatWeDoPage";
import FeaturesPage from "../Components/FeaturesPage";
import StackPage from "../Components/StackPage";
import Address from "../Components/Address";
import ChatWithUsButton from "../Components/ChatWithUsButton";
import BackgroundImg from '../assets/HomePage/ground.png'
import ContactusPage from "../Components/ContactusPage";

type SectionKeys = "whatWeDo" | "clients" | "awards" | "features" | "stack" | "contact";

interface LocationState {
  fromSection?: SectionKeys;
}

const Home = () => {
  const sectionRefs = useRef<HTMLDivElement[]>([]);
  const location = useLocation();

  const addRef = (el: HTMLDivElement | null) => {
    if (el && !sectionRefs.current.includes(el)) sectionRefs.current.push(el);
  };

  useEffect(() => {
    const state = location.state as LocationState | null;
    const fromSection = state?.fromSection;

    if (fromSection) {
      const sectionMap: Record<SectionKeys, number> = {
        clients: 0,
        awards: 1,
        whatWeDo: 2,
        features: 3,
        stack: 4,
        contact: 5,
      };

      const sectionIndex = sectionMap[fromSection];
      const section = sectionRefs.current[sectionIndex];
      section?.scrollIntoView({ behavior: "smooth" });

      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  return (
    <div className="relative w-full min-h-screen">
      <div className="fixed inset-0 -z-10">
        <img 
          src={BackgroundImg} 
          alt="Background" 
          className="w-full h-full object-cover"
        />
      </div>

      <Logo />
      <Content />

      <div ref={addRef}>
        <ClientsPage />
      </div>

      <div ref={addRef}>
        <AwardsDetailsPage />
      </div>

      <div ref={addRef}>
        <WhatWeDoPage />
      </div>

      <div ref={addRef}>
        <FeaturesPage />
      </div>

      <div ref={addRef}>
        <StackPage />
      </div>

      <ChatWithUsButton />

      <div ref={addRef} className="section-hidden">
        <ContactusPage />
      </div>

      <div>
        <Address />
      </div>
    </div>
  );
};

export default Home;
