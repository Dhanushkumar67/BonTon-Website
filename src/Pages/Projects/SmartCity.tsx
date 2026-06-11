import BackImg from "../../assets/Project/BackPhoto6.jpg";
import SmartCityImg from "../../assets/Project/SafeCity2.jpg";
import SmartCityImg2 from "../../assets/Project/SafeCity.jpg";
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader";

interface SmartCityProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const SmartCity: React.FC<SmartCityProps> = ({ }) => {
  return (
    <div className="flex flex-col min-h-screen w-full">
     
      <div className="relative z-30">
        <PageHeader
          title="Project"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Project", path: "/police" },
            { label: "Smart City & Safe City", path: "/smart-city" }
          ]}
          activeIndex={2}
        />
      </div>

    
      <div
        className="relative w-full flex-1 overflow-hidden flex flex-col"
        style={{
          backgroundImage: `url(${BackImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
       
        <div className="absolute inset-0 bg-black/55 z-0"></div>

        
        <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-b from-black/100 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-black/100 to-transparent z-10 pointer-events-none"></div>

       
        <div className="relative z-20 max-w-7xl mx-auto px-5 md:px-10 py-16 flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">

          
          <div className="flex-1 space-y-6 animate-top-to-bottom">
            <h1 className="font-bold text-[rgb(255,143,5)] text-2xl md:text-3xl lg:text-3xl tracking-tight">
              Smart City and Safe City
            </h1>

            <p className="text-white text-base sm:text-lg md:text-lg lg:text-lg leading-relaxed">
              BonTon Softwares Framework enables Cities to Build a City Level Digital Platform that can integrate City Data from various connected systems from across different departments and functions of the city and integrating all the information and actionable items onto a single City Operations Platform. Our platform provides rich visualisation, user-friendly controls, graphical user interface, and geospatial representation.
            </p>

            <h2 className="font-bold text-[rgb(255,143,5)] text-2xl md:text-3xl lg:text-3xl tracking-tight mt-6">
              Smart City Initiative
            </h2>

            <p className="text-white text-base sm:text-lg md:text-lg lg:text-lg leading-relaxed mt-2">
              Smart city initiative is a revolutionary project initiated by the Government of India to transform the country’s urban landscape. We had the opportunity to provide our services to the smart cities initiative in Coimbatore and Vellore through the mission directorate for the implementation of smart cities in the state of Tamil Nadu under TUFIDCO (Tamil Nadu Urban Finance and Infrastructure Development Corporation Ltd).
            </p>
          </div>

          <div className="flex flex-col gap-4 w-full lg:w-[500px] order-1 lg:order-none animate-bottom-to-top">
            <img
              src={SmartCityImg2}
              alt="Smart City Project"
              className="rounded-lg shadow-lg w-full max-h-[250px] md:max-h-[300px] lg:max-h-[350px] object-cover"
            />
            <img
              src={SmartCityImg}
              alt="Smart City Project"
              className="rounded-lg shadow-lg w-full max-h-[250px] md:max-h-[300px] lg:max-h-[350px] object-cover"
            />
          </div>

        </div>
      </div>

   
      <div className="mt-auto">
        <Address />
      </div>
    </div>
  );
};

export default SmartCity;
