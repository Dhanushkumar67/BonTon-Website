import BackImg from '../../assets/Project/BackPhoto6.jpg'
import EducationImg1 from "../../assets/Project/Education1.jpg";
import EducationImg2 from "../../assets/Project/Education2.jpg";
import EducationImg3 from "../../assets/Project/Education3.png";
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader";

interface EducationPageProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const EducationPage: React.FC<EducationPageProps> = ({ }) => {
  return (
    <div className="flex flex-col min-h-screen w-full">

      {/* Page Header */}
      <div className="relative z-30">
        <PageHeader
          title="Project"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Project", path: "/police" },
            { label: "Education", path: "/education" }
          ]}
          activeIndex={2}
        />
      </div>

      {/* Main Content with Background */}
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
          <div className="flex-1 space-y-4 animate-left">
            <h1 className="font-bold text-[rgb(255,143,5)] text-2xl sm:text-3xl lg:text-4xl tracking-tight">
              Education
            </h1>

            <p className="text-white text-sm sm:text-base md:text-lg">
              Now a day’s education plays a great role in development of any country. Many education organizations try to increase education quality. One of the aspects of this improvement is managing school resources...
            </p>

            <p className="text-white text-sm sm:text-base md:text-lg mt-2">
              Education Management System (EMS) is such a service which provides all services for an educational institute to make your life easier and faster by assuring its performance...
            </p>

            <p className="text-white text-sm sm:text-base md:text-lg mt-2">
              The information is made using the latest technologies and helps to make decision making faster, effective and easier than ever before...
            </p>

            <p className="text-white text-sm sm:text-base md:text-lg mt-2">
              Web-based School Management Systems are designed to manage and store project information...
            </p>

            <p className="text-white text-sm sm:text-base md:text-lg mt-2">
              This package is basically developed for the authorities of the school/institute to make their task easier...
            </p>
          </div>

          {/* Images Section */}
          <div className="animate-right flex flex-col gap-4 w-full max-w-md lg:max-w-[400px] mt-5 lg:mt-0">
            <img src={EducationImg1} alt="Education Project 1" className="rounded shadow-md w-full object-cover" />
            <img src={EducationImg2} alt="Education Project 2" className="rounded shadow-md w-full object-cover" />
            <img src={EducationImg3} alt="Education Project 3" className="rounded shadow-md w-full object-cover" />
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

export default EducationPage;
