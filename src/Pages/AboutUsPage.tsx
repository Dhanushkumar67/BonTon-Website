
import { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";
import BackImg from '../assets/AboutUs/BackPhoto5.jpg'
import Address from "../Components/Address";
import AboutCompanyImg from "../assets/AboutUs/office.jpg";
import WhatWeDoPage from "../Components/WhatWeDoPage";
import ClientsPage from "../Components/ClientsPage";
import PageHeader from "../Components/PageHeader";

import ExperienceVideo from "../assets/AboutUs/experience.mp4";
import WhyUsVideo from "../assets/AboutUs/Us.mp4";
import ApproachVideo from "../assets/AboutUs/Approach.mp4";

interface AboutUsPageProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const AboutUsPage: React.FC<AboutUsPageProps> = ({  }) => {
 
  const [activeTab, setActiveTab] = useState("experience");

 

 
  useEffect(() => {
    const tabs = ["experience", "whyus", "approach"];
    let index = tabs.indexOf(activeTab);

    const interval = setInterval(() => {
      index = (index + 1) % tabs.length;
      setActiveTab(tabs[index]);
    }, 4000);

    return () => clearInterval(interval);
  }, [activeTab]);


  const ListItem = ({ text }: { text: string }) => (
    <li className="flex items-start space-x-2">
      <CheckCircle className="text-orange-400 w-5 h-5 mt-1 flex-shrink-0" />
      <span>{text}</span>
    </li>
  );

  
  const VideoWithContent = ({ video, children }: any) => (
    <div className="relative w-full h-[250px] rounded-lg overflow-hidden shadow-lg">

   
      <video
        src={video}
        autoPlay
        loop
        muted
        playsInline
        className=" border border-2 border-[rgb(255,143,5)] rounded-lg absolute inset-0 w-full h-full object-cover"
      />

    
      <div className="absolute inset-0 bg-black/40 text-white p-6 overflow-y-auto">
        {children}
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen overflow-hidden">
      
      <PageHeader
        title="About Us"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "About Us", path: "/about" },
        ]}
        activeIndex={1}
      />


        <div
        className="relative w-full overflow-hidden bg-black/60 bg-blend-multiply"
        style={{
          backgroundImage: `url(${BackImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

    
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-black/100 to-transparent z-20"></div>

        
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/100 to-transparent z-20"></div>


       <div className="flex flex-col lg:flex-row max-w-7xl mx-auto mt-10 mb-10 gap-10 px-6">

      
        <div className="flex-1 p-2 ">
          <img
            src={AboutCompanyImg}
            alt="About Company"
            className="rounded-lg w-full h-[480px] object-cover shadow-lg animate-top-to-center"
          />
        </div>

     
        <div className="flex-1 space-y-6 mt-10">

       
          <div>
            <h2 className="font-semibold text-xl text-[rgb(255,143,5)]">
              About Us
            </h2>
            <p className="mt-2 text-white">
              BonTon Softwares is committed to becoming one of India’s fastest
              growing and most diversified business organizations.
            </p>
          </div>

         
          <div className="flex flex-wrap gap-4 mt-4">
            {[
              { id: "experience", label: "Our Experience" },
              { id: "whyus", label: "Why Us?" },
              { id: "approach", label: "Our Approach" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2 rounded-lg border transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-[rgb(255,143,5)] text-white border-orange-500"
                    : "border-gray-400 text-white hover:bg-orange-400"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

         
          <div className="mt-1">

          
            {activeTab === "experience" && (
              <VideoWithContent video={ExperienceVideo}>
                <h3 className="text-xl font-semibold mb-2 text-[rgb(255,143,5)]">Our Experience</h3>
                <p className="text-sm mb-4">
                  BonTon believes in uncompromising excellence...
                </p>

                <ul className="space-y-2 text-sm">
                  <ListItem text="Top-of-the-class in Performance and Talent" />
                  <ListItem text="Most valued ally for partners and customers" />
                  <ListItem text="Latest technology solutions" />
                  <ListItem text="Guaranteed best results" />
                </ul>
              </VideoWithContent>
            )}

           
            {activeTab === "whyus" && (
              <VideoWithContent video={WhyUsVideo}>
                <h3 className="text-xl font-semibold mb-2 text-[rgb(255,143,5)]">Why Choose Us?</h3>
                <p className="text-sm mb-4">
                  We research and innovate to deliver cutting-edge solutions.
                </p>

                <ul className="space-y-2 text-sm">
                  <ListItem text="Latest tech adoption" />
                  <ListItem text="Customer-first mindset" />
                  <ListItem text="Proven excellence" />
                  <ListItem text="Strong R&D team" />
                </ul>
              </VideoWithContent>
            )}

          
            {activeTab === "approach" && (
              <VideoWithContent video={ApproachVideo}>
                <h3 className="text-xl font-semibold mb-2 text-[rgb(255,143,5)]">Our Approach</h3>
                <p className="text-sm mb-4">
                  Our service starts with your goals and ends with your success.
                </p>

                <ul className="space-y-2 text-sm">
                  <ListItem text="Client-centric" />
                  <ListItem text="Agile & transparent" />
                  <ListItem text="Continuous improvement" />
                  <ListItem text="Result-driven execution" />
                </ul>
              </VideoWithContent>
            )}

          </div>
        </div>
        </div>
      </div>

      
      <WhatWeDoPage />
      <ClientsPage />
      <Address />
    </div>
  );
};

export default AboutUsPage;
