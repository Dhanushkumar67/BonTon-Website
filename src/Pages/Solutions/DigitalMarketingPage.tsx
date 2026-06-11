import BackImg from '../../assets/Solutions/back7.jpg';
import Address from "../../Components/Address";
import SolutionComponent from "../../Components/SolutionComponent";
import DigitalImg from '../../assets/Solutions/Digital.jpg';
import PageHeader from "../../Components/PageHeader";

interface DigitalMarketingPageProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const DigitalMarketingPage: React.FC<DigitalMarketingPageProps> = () => {
  return (
    <div className="flex flex-col min-h-screen w-full">

    
      <div className="relative z-30">
        <PageHeader
          title="Solutions"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Solutions", path: "/solutions" },
            { label: "Digital Marketing Solutions", path: "/digital-marketing" }
          ]}
          activeIndex={2}
        />
      </div>


      <div
        className="relative w-full overflow-hidden"
        style={{
          backgroundImage: `url(${BackImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        
        <div className="absolute inset-0 bg-black/60 z-10"></div>

        
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-black/100 to-transparent z-20"></div>

       
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/100 to-transparent z-20"></div>

        <div className="relative z-30 max-w-7xl mx-auto px-5 md:px-10 py-14 flex flex-col lg:flex-row gap-12">

          
          <div className="flex-1 space-y-6 text-white animate-left">

            <h1 className="font-bold text-2xl lg:text-3xl text-orange-500">
              Digital Marketing Solutions
            </h1>

            <img
              src={DigitalImg}
              alt="Digital Marketing"
              className="rounded-xl shadow-2xl w-full 
              h-[240px] sm:h-[320px] md:h-[380px] lg:h-[430px] 
              object-cover"
            />

            <p className="leading-relaxed">
              Solutions marketing focuses on solving customer challenges rather than promoting
              standalone products. It uses strategic insights to deliver tailored value.
            </p>

            
            <section>
              <h2 className="font-semibold text-lg text-orange-500">
                Marketing Solution - Uses
              </h2>
              <p className="mt-2 leading-relaxed">
                Advanced digital marketing solutions aim to maximize business revenue, enhance
                brand visibility, and deliver exceptional customer satisfaction.
              </p>
            </section>

           
            <section className="mt-3">
              <h2 className="font-semibold text-lg text-orange-500">
                Why Is It Important?
              </h2>

              <p className="mt-2 leading-relaxed">
                Digital marketing combines creativity, strategy, and analysis to scale your business
                effectively across all digital channels.
              </p>

              <p className="mt-2 leading-relaxed">
                Startups and enterprises both benefit from improved visibility and targeted campaigns.
              </p>

              <p className="mt-2 leading-relaxed">
                Data-driven insights allow precise customer targeting and optimization of marketing spend.
              </p>

              <p className="mt-2 leading-relaxed">
                All of this leads to sustainable, long-term business growth.
              </p>
            </section>

          </div>


          <div className="w-full lg:w-[35%] animate-right">
            <SolutionComponent />
          </div>

        </div>
      </div>

     
      <Address />
    </div>
  );
};

export default DigitalMarketingPage;
