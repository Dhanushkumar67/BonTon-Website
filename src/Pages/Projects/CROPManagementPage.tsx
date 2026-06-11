import BackImg from '../../assets/Project/BackPhoto6.jpg'
import CropImg from "../../assets/Project/crop2.png";
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader";

interface CROPManagementPageProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const CROPManagementPage: React.FC<CROPManagementPageProps> = ({ }) => {
  return (
    <div className="flex flex-col min-h-screen w-full">

      {/* Page Header */}
      <div className="relative z-30">
        <PageHeader
          title="Project"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Project", path: "/police" },
            { label: "CROP-Management System", path: "/crop-management-system" }
          ]}
          activeIndex={2}
        />
      </div>

      {/* Main Section with Background */}
      <div
        className="relative w-full flex-1 flex flex-col overflow-hidden"
        style={{
          backgroundImage: `url(${BackImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55 z-0"></div>

        {/* Top & Bottom Gradients */}
        <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-b from-black/100 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-black/100 to-transparent z-10 pointer-events-none"></div>

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 md:px-10 py-12 lg:py-16 flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">

          {/* Text Section */}
          <div className="flex-1 space-y-4 animate-right">
            <h1 className="font-bold text-[rgb(255,143,5)] text-2xl sm:text-3xl lg:text-4xl tracking-tight">
              CROP Management System
            </h1>

            <p className="text-white text-sm sm:text-base md:text-lg">
              Tamil Nadu Government wants to have a clear picture of the crops sown and the type of irrigation across all farm lands in the state. The vision of the project is to create a single, verified source of truth for Farmer and Crop data in the state that can be utilized by multiple departments and other agents in the ecosystem...
            </p>

            <p className="text-white text-sm sm:text-base md:text-lg mt-2">
              The overall crop survey application will have web and mobile components. The web components (including the APIs to be developed) shall be in the scope of TNeGA. The mobile application for data capture and geofenced validation shall be in the scope of vendors selected for outsourcing process.
            </p>
          </div>

          {/* Image Section */}
          <div className="animate-left mt-5 flex flex-col gap-4 w-full max-w-md lg:max-w-[400px] order-1 lg:order-none">
            <img src={CropImg} alt="Crop Project" className="rounded shadow-md w-full object-cover" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto">
        <Address />
      </div>
    </div>
  );
};

export default CROPManagementPage;
