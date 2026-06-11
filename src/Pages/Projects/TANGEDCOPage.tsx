import TANGEDCOImg1 from "../../assets/Project/Tangedco1.jpg";
import BackImg from '../../assets/Project/BackPhoto6.jpg'
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader";

interface TANGEDCOPageProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const TANGEDCOPage: React.FC<TANGEDCOPageProps> = () => {
  return (
    <div className="flex flex-col min-h-screen w-full">

      {/* PAGE HEADER */}
      <div className="relative z-30">
        <PageHeader
          title="Project"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Project", path: "/police" },
            { label: "TANGEDCO", path: "/tangedco" }
          ]}
          activeIndex={2}
        />
      </div>

      {/* BACKGROUND IMAGE SECTION */}
      <div
        className="relative w-full flex-1 overflow-hidden flex flex-col"
        style={{
          backgroundImage: `url(${BackImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/55 z-0"></div>

        {/* Top & Bottom Gradients */}
        <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-b from-black/100 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-black/100 to-transparent z-10 pointer-events-none"></div>

        {/* CONTENT */}
        <div className="relative z-20 max-w-7xl mx-auto px-5 md:px-10 py-16 flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">

          {/* LEFT TEXT */}
          <div className="flex-1 space-y-4 animate-right">
            <h1 className="font-bold text-[rgb(255,143,5)] text-xl md:text-2xl tracking-tight">
              TANGEDCO
            </h1>

            <p className="text-white text-sm sm:text-base md:text-base leading-relaxed">
              Tamil Nadu Generation and Distribution Corporation Limited (TANGEDCO) is a vertically integrated utility responsible for power generation and distribution. The electricity network has been extended to all villages and towns throughout the State. TANGEDCO requires million tonnes of coal per annum (MTPA) for its thermal power stations.
            </p>

            <p className="text-white text-sm sm:text-base md:text-base leading-relaxed mt-2">
              Coal requirements are met by indigenous and imported coal. Indian coal companies have executed Fuel Supply Agreements (FSA) with all state power utilities. Indigenous coal is moved from coal fields to load ports such as Haldia, Paradip, and Vizag via rail, then shipped to discharge ports Ennore and Tuticorin. Our end-to-end application automates the entire coal shipping process management for TANGEDCO.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex flex-col animate-left w-full sm:w-[400px] lg:w-[450px] order-1 lg:order-none">
            <img 
              src={TANGEDCOImg1} 
              alt="TANGEDCO Project" 
              className="w-full h-auto sm:h-[300px] md:h-[350px] lg:h-[400px] rounded shadow-md object-cover"
            />
          </div>

        </div>
      </div>

      {/* ADDRESS COMPONENT */}
      <div className="mt-auto">
        <Address />
      </div>
    </div>
  );
};

export default TANGEDCOPage;
