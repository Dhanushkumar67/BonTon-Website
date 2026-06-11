import BackImg from '../../assets/Project/BackPhoto6.jpg';
import SmartCityImg1 from "../../assets/Project/CCTV.avif";
import SmartCityImg2 from "../../assets/Project/GPS.jpg";
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader";

interface TNCSCProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const TNCSC: React.FC<TNCSCProps> = () => {
  return (
    <div className="flex flex-col min-h-screen w-full">

      {/* PAGE HEADER */}
      <div className="relative z-30">
        <PageHeader
          title="Project"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Project", path: "/police" },
            { label: "TNCSC CCTV and GPS", path: "/tncsc-cctv-gps" }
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

          {/* LEFT IMAGE */}
          <div className="flex flex-col w-full sm:w-[350px] md:w-[400px] animate-top-to-bottom gap-4 order-1 lg:order-none">
            <img
              src={SmartCityImg1}
              alt="TNCSC CCTV"
              className="rounded shadow-md w-full h-[270px] object-cover"
            />
          </div>

          {/* RIGHT TEXT */}
          <div className="flex-1 space-y-4 animate-bottom-to-top">
            <h1 className="font-bold text-[rgb(255,143,5)] text-xl md:text-2xl tracking-tight">
              TNCSC CCTV
            </h1>

            <p className="text-white text-sm sm:text-base md:text-base leading-relaxed">
              An Internet Protocol camera, or IP camera, is a type of digital video camera that receives control data and sends image data via the Internet. They are commonly used for surveillance. Unlike analog closed-circuit television (CCTV) cameras, they require no local recording device, but only a local area network. Most IP cameras are webcams, but the term IP camera or netcam usually applies only to those used for surveillance that can be directly accessed over a network connection.
            </p>

            <p className="text-[rgb(255,143,5)] text-sm sm:text-base md:text-base leading-relaxed">
              “The main functions of Corporation are to procure essential commodities like rice, sugar, wheat, etc., storage and movement of such stocks for its distribution from the Taluk operational godowns to various public distribution system outlets through the Co-operative Societies and other agencies. The Corporation also undertakes procurement of paddy, hulling, and utilization of rice under decentralized procurement system.”
            </p>
          </div>

        </div>

        {/* SECOND SECTION */}
        <div className="relative z-20 max-w-7xl mx-auto px-5 md:px-10 py-16 flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">

          {/* LEFT TEXT */}
          <div className="flex-1 space-y-4 animate-bottom-to-top order-1 lg:order-none">
            <h1 className="font-bold text-[rgb(255,143,5)] text-xl md:text-2xl tracking-tight">
              TNCSC GPS
            </h1>

            <p className="text-white text-sm sm:text-base md:text-base leading-relaxed">
              VTS allows you to view your entire fleet in single window real time. You can track your asset’s movement live, set Geo-fencing for alerts, check for over speed in case of fragile cargo movement, unscheduled overstays, fuel reports etc. It helps you in setting up customized dashboard for your entire fleet showing you the numbers you need- assets on active movement, idle assets, number of assets having planned movement for the day/week, amount of pilferage asset wise as per their movement etc.
            </p>

            <p className="text-[rgb(255,143,5)] text-sm sm:text-base md:text-base leading-relaxed">
              “BonTon is a leader in GPS and mobile tracking system by enabling APP-to-APP and APP-TO-WEB Mobility solutions and platform to power the Internet of Things (IoT).”
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex flex-col w-full sm:w-[350px] md:w-[400px] gap-4 animate-top-to-bottom order-1 lg:order-none">
            <img
              src={SmartCityImg2}
              alt="TNCSC GPS"
              className="rounded shadow-md w-full h-[270px] object-cover"
            />
          </div>

        </div>
      </div>

      {/* ADDRESS */}
      <div className="mt-auto">
        <Address />
      </div>
    </div>
  );
};

export default TNCSC;
