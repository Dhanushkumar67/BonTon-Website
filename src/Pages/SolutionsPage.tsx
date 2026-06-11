import React from "react";
import BackImg from '../assets/Solutions/back7.jpg';
import SolutionsImg from '../assets/Solutions/Solutions.jpg';
import Address from "../Components/Address";
import CommitmentImg from '../assets/Solutions/Commits.webp';
import StrategyImg from '../assets/Solutions/Strategy.jpg';
import DeployImg from '../assets/Solutions/Deploy.jpg';
import PageHeader from '../Components/PageHeader';

interface SolutionsPageProps {
  setActive?: React.Dispatch<React.SetStateAction<string>>;
}

const solutionsData = [
  {
    title: "Commitment",
    description:
      "Your success is a reflection of your decisions, attitude and thinking. To grow your business, you have to grow yourself.",
    image: CommitmentImg,
  },
  {
    title: "Strategy",
    description:
      "The strategic plan gives us a place to record our mission, vision, and values, as well as your long-term goals and the action plans you'll use to reach them.",
    image: StrategyImg,
  },
  {
    title: "Deploy",
    description:
      "We have multiple ways to deploy a new version of an application depending on the needs and budget, ensuring smooth release cycles.",
    image: DeployImg,
  },
];

const SolutionsPage: React.FC<SolutionsPageProps> = () => {
  const slideDuration = 0.7;
  const stagger = 0.25;

  return (
    <div className="flex flex-col min-h-screen w-full relative">

           <div className="relative z-30">
      <PageHeader
        title="Solutions"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Solutions", path: "/solutions" }
        ]}
        activeIndex={1}
      />
      </div>

     
      <div
        className="w-full bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: `url(${BackImg})` }}
      >
       
        <div className="absolute inset-0 bg-black/55"></div>

        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-black/100 to-transparent pointer-events-none z-20" />
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/100 to-transparent pointer-events-none z-20" />


        
        <div className="relative z-10 flex flex-col md:flex-row gap-10 max-w-7xl mx-auto px-5 md:px-10 pt-16 pb-16">

          
          <div className="flex-1 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[rgb(255,143,5)]">
              All-In One Tech Solution
            </h2>

            <p className="text-white max-w-full sm:max-w-2xl text-sm sm:text-base">
              BonTon Softwares is transforming E-governance solutions, Technology Consulting, 
              IT infrastructure, Cloud Services, System Integration, Supply Chain Management, 
              Networking, Video Surveillance, Command Control Centers, Smart Data Centers, 
              Smart Card solutions, and 3G/4G Wireless connectivity.
            </p>

           
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-3 gap-6">
              {solutionsData.map((solution, index) => {
                const containerDelay = index * stagger;
                const contentDelay = containerDelay + slideDuration + 0.06;

                return (
                  <div
                    key={index}
                    className="relative text-white rounded-xl shadow-2xl p-6 cursor-pointer 
                      transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl
                      animate-card"
                    style={{
                      backgroundImage: `url(${solution.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      animationDelay: `${containerDelay}s`,
                    }}
                  >
                    <div className="absolute inset-0 bg-black/60 rounded-xl"></div>
                    <div
                      className="relative z-10 card-content"
                      style={{ animationDelay: `${contentDelay}s` }}
                    >
                      <h3 className="text-xl font-bold text-[rgb(255,143,5)] mb-2">
                        {solution.title}
                      </h3>
                      <p>{solution.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

       
          <div className="flex-1 flex justify-center items-center">
            <img
              src={SolutionsImg}
              alt="Solutions"
              className="rounded-xl shadow-2xl w-full max-w-[600px] h-[350px] sm:h-[400px] md:h-[500px] object-cover opacity-100 animate-right-image"
            />
          </div>
        </div>
      </div>

      
      <div className="mt-auto z-10">
        <Address />
      </div>

    </div>
  );
};

export default SolutionsPage;
