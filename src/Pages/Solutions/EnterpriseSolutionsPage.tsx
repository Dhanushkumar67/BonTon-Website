import BackImg from '../../assets/Solutions/back7.jpg';
import Address from "../../Components/Address";
import SolutionComponent from "../../Components/SolutionComponent";
import ESP1Img from '../../assets/Solutions/Enterprise.avif';
import PageHeader from "../../Components/PageHeader";

interface EnterpriseSolutionsPageProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const EnterpriseSolutionsPage: React.FC<EnterpriseSolutionsPageProps> = () => {
  return (
    <div className="flex flex-col min-h-screen w-full">

     
      <div className="relative z-30">
        <PageHeader
          title="Solutions"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Solutions", path: "/solutions" },
            { label: "Enterprise Solutions", path: "/enterprise-solutions" }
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
              Enterprise Solutions
            </h1>

            <img
              src={ESP1Img}
              alt="Enterprise Solutions"
              className="rounded-xl shadow-2xl w-full 
              h-[240px] sm:h-[320px] md:h-[380px] lg:h-[430px] 
              object-cover"
            />

            <p>
              An Enterprise Solution is a software application designed to meet
              the multifaceted needs of an organization, ensuring seamless
              operations across departments.
            </p>

            <section>
              <h2 className="font-semibold text-lg text-orange-500">Enterprise Solution - Uses</h2>
              <p className="mt-2">
                Enterprise solutions help track and manage data across the entire organization,
                improving coordination, decision-making, and performance.
              </p>
            </section>

            <section className="mt-3">
              <h2 className="font-semibold text-lg text-orange-500">
                Our Work in Enterprise Solutions
              </h2>

              <p className="mt-2">
                <strong>ERP</strong> – Integrates multiple business processes into one unified system.
              </p>

              <p className="mt-2">
                <strong>SCM</strong> – Manages and optimizes the product supply chain from production to delivery.
              </p>

              <p className="mt-2">
                <strong>HRMS</strong> – Helps manage daily HR operations and organizational objectives.
              </p>

              <p className="mt-2">
                <strong>SmartCity (Video Surveillance)</strong> – Centralized monitoring using IPv6 enabled systems.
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

export default EnterpriseSolutionsPage;
