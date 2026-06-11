import BackImg from '../../assets/Project/Transport3.jpg';
import Address from "../../Components/Address";
import SolutionComponent from "../../Components/SolutionComponent";
import VRARImg from '../../assets/Solutions/VR.jpg';
import PageHeader from "../../Components/PageHeader";

interface VRARPageProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const VRARPage: React.FC<VRARPageProps> = () => {
  return (
    <div className="flex flex-col min-h-screen w-full">

    
      <div className="relative z-30">
        <PageHeader
          title="Solutions"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Solutions", path: "/solutions" },
            { label: "VR / AR", path: "/vr-ar" }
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

        
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-black/100 to-transparent z-20 pointer-events-none"></div>

       
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/100 to-transparent z-20 pointer-events-none"></div>

       
        <main className="relative z-30 max-w-7xl mx-auto px-5 md:px-10 py-14 flex flex-col lg:flex-row gap-12">

        
          <div className="flex-1 space-y-6 text-white animate-left">

            <h1 className="font-bold text-2xl lg:text-3xl text-[rgb(255,143,5)]">
              VR / AR
            </h1>

            <img
              src={VRARImg}
              alt="VR AR"
              className="rounded-xl shadow-2xl w-full h-[240px] sm:h-[320px] md:h-[400px] lg:h-[430px] object-cover"
            />

            <p className="text-white">
              Virtual Reality (VR) is a simulated experience using 3D displays and motion sensors,
              offering immersive interaction in a digital environment.
            </p>

            <section>
              <h2 className="font-semibold text-lg text-orange-500">How it works?</h2>
              <p className="text-white mt-2">
                Virtual tours can be accessed using VR headsets, which create a realistic 3D
                environment allowing users to navigate naturally.
              </p>
            </section>

            <section className="mt-3">
              <h2 className="font-semibold text-lg text-orange-500">Why is it important?</h2>
              <p className="text-white mt-2">
                VR is essential for metaverse development, immersive learning, business simulations,
                and next-gen entertainment.
              </p>
              <p className="text-white mt-2">
                VR provides interactive environments for education, gaming, and training.
              </p>
              <p className="text-white mt-2">
                It uses advanced software and visualization technology to simulate real-world
                environments.
              </p>
            </section>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full lg:w-[35%] animate-right flex justify-center">
            <SolutionComponent />
          </div>
        </main>
      </div>

      <Address />
    </div>
  );
};

export default VRARPage;
