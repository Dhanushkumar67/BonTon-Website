import BackImg from '../../assets/Project/BackPhoto6.jpg'
import ManufacturingImg1 from "../../assets/Project/Manufacturing.png";
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader";

interface ManufacturingPageProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const ManufacturingPage: React.FC<ManufacturingPageProps> = () => {
  return (
    <div className="flex flex-col min-h-screen w-full">

      {/* PAGE HEADER */}
      <div className="relative z-30">
        <PageHeader
          title="Project"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Project", path: "/police" },
            { label: "Manufacturing", path: "/manufacturing" }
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
        <div className="relative z-20 max-w-7xl mx-auto px-5 md:px-10 py-16 flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">

          {/* LEFT TEXT */}
          <div className="flex-1 space-y-6 animate-top-to-bottom">
            <h1 className="font-bold text-[rgb(255,143,5)] text-xl md:text-2xl lg:text-2xl tracking-tight">
              Temperature Check and Facial Recognition
            </h1>
            <p className="text-white text-sm sm:text-base md:text-base leading-relaxed">
              (...........) is a 100% subsidiary of YMC and functions as the regional headquarters and corporate control body of India business operations for YMC. (..........) is responsible for Corporate Planning & Strategy, Business Planning & Business Expansion and Quality & Compliance Assurance of Yamaha India Business.
            </p>

            <h1 className="font-bold text-[rgb(255,143,5)] text-xl md:text-2xl lg:text-2xl tracking-tight">
              Asset Monitoring Mobile App
            </h1>
            <p className="text-white text-sm sm:text-base md:text-base leading-relaxed">
              Vehicles Pvt. Ltd. is a subsidiary of the German Truck AG. The company designs, manufactures, and sells commercial vehicles that cater to the demands of Indian customers. The production plant at Oragadam near Chennai, spreads over 400 acres and was inaugurated on 18 April 2012. The plant hosts a full production facility including body shop, paint and assembly as well as all logistics needed.
            </p>

            <h1 className="font-bold text-[rgb(255,143,5)] text-xl md:text-2xl lg:text-2xl tracking-tight">
              Project Tracking Web App
            </h1>
            <p className="text-white text-sm sm:text-base md:text-base leading-relaxed">
              Chennai Metropolitan Water Supply and Sewerage Board, known shortly as CMWSSB, is a statutory board of Government of Tamil Nadu which provides water supply and sewage treatment to the city of Chennai and areas around it. As of 2012, Chennai Metrowater supplies about 830 million litres of water every day to residents and commercial establishments.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="animate-bottom-to-top flex flex-col w-full sm:w-[400px] lg:w-[450px] order-1 lg:order-none mt-6 lg:mt-0">
            <img 
              src={ManufacturingImg1} 
              alt="Manufacturing Project" 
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

export default ManufacturingPage;
