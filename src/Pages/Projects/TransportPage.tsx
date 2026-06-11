import BackImg from '../../assets/Project/BackPhoto6.jpg';
import TransportImg1 from "../../assets/Project/Transport1.jpg";
import TransportImg2 from "../../assets/Project/Transport3.jpg";
import TransportImg3 from "../../assets/Project/Transport2.jpg";
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader";

interface TransportPageProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const TransportPage: React.FC<TransportPageProps> = () => {
  return (
    <div className="flex flex-col min-h-screen w-full">

      {/* PAGE HEADER */}
      <div className="relative z-30">
        <PageHeader
          title="Project"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Project", path: "/police" },
            { label: "Transports", path: "/transport" }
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
          <div className="flex-1 space-y-4 animate-left">
            <h1 className="font-bold text-[rgb(255,143,5)] text-xl md:text-2xl tracking-tight">
              Smart Card Based Driving License and Vehicle Registration Document
            </h1>

            <p className="text-white text-sm sm:text-base md:text-base leading-relaxed">
              State-of-the-art security features prevent counterfeiting and fraudulent use. Future-oriented card systems allow driving licenses to be read anywhere in the world using a simple machine-based process. Cardholders benefit from compact size and robustness. Issuing authorities benefit from rapid verification, durability, and anti-forgery protection. Smart cards also include tactile (raised) surfaces, tactile engraved text, changing colors, and complex background designs. Records of traffic violations and convictions are securely stored. Unique ID numbers provide quick access to holder files. The system prevents duplicates and fraud. Full solutions include card personalization software and manpower deployment.
            </p>

            <h1 className="font-bold text-[rgb(255,143,5)] text-xl md:text-2xl tracking-tight mt-6">
              Driving License and Registration Management Solutions
            </h1>

            <p className="text-white text-sm sm:text-base md:text-base leading-relaxed mt-2">
              eDLVR is a web-based, modular solution designed to simplify vehicle registration and driving license issuance.
            </p>
            <p className="text-white text-sm sm:text-base md:text-base leading-relaxed mt-2">
              It empowers traffic police departments with intelligent, secure online registration and enrollment.
            </p>
            <p className="text-white text-sm sm:text-base md:text-base leading-relaxed mt-2">
              The solution is also available as a mobile app under the government’s eService platform.
            </p>
          </div>

          {/* RIGHT IMAGES */}
          <div className="flex flex-col gap-4 w-full sm:w-[350px] md:w-[500px] order-1 lg:order-none animate-right">
            <div className="flex flex-col sm:flex-row gap-3">
              <img src={TransportImg1} alt="Transport 1" className="w-full sm:w-1/2 rounded shadow-md h-[200px] sm:h-[220px] object-cover" />
              <img src={TransportImg2} alt="Transport 2" className="w-full sm:w-1/2 rounded shadow-md h-[200px] sm:h-[220px] object-cover" />
            </div>
            <img src={TransportImg3} alt="Transport 3" className="rounded shadow-md w-full h-[250px] sm:h-[280px] object-cover" />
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

export default TransportPage;
