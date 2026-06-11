import BackImg from '../../assets/Solutions/back7.jpg';
import WebImg from '../../assets/Solutions/MobileApplication.png';
import Address from "../../Components/Address";
import SolutionComponent from "../../Components/SolutionComponent";
import PageHeader from "../../Components/PageHeader";

interface WebMobilePageProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const WebMobilePage: React.FC<WebMobilePageProps> = () => {
  return (
    <div className="flex flex-col min-h-screen w-full">

      {/* PAGE HEADER */}
      <div className="relative z-30">
        <PageHeader
          title="Solutions"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Solutions", path: "/solutions" },
            { label: "Web / Mobile Applications", path: "/web-mobile-application" }
          ]}
          activeIndex={2}
        />
      </div>

      {/* BACKGROUND IMAGE */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          backgroundImage: `url(${BackImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/60 z-10"></div>

        {/* TOP & BOTTOM GRADIENTS */}
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-black/100 to-transparent z-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/100 to-transparent z-20 pointer-events-none"></div>

        {/* MAIN CONTENT */}
        <main className="relative z-30 max-w-7xl mx-auto px-5 md:px-10 py-14 flex flex-col lg:flex-row gap-12">

          {/* LEFT CONTENT */}
          <div className="flex-1 space-y-6 text-white animate-left">
            <h1 className="font-bold text-2xl lg:text-3xl text-[rgb(255,143,5)]">
              Web / Mobile Applications
            </h1>

            <img
              src={WebImg}
              alt="Web / Mobile App"
              className="rounded-xl shadow-2xl w-full h-[240px] sm:h-[320px] md:h-[400px] lg:h-[430px] object-cover"
            />

            <p className="text-white">
              Web and mobile applications are designed to deliver a seamless digital experience
              across devices, helping businesses engage users efficiently.
            </p>

            <section>
              <h2 className="font-semibold text-lg text-orange-500">What is Web & Mobile App?</h2>
              <p className="text-white mt-2">
                Mobile websites are accessed through browsers and work across all devices, 
                while mobile apps require installation. Apps provide interactive, optimized 
                experiences tailored for users.
              </p>
            </section>

            <section className="mt-3">
              <h2 className="font-semibold text-lg text-orange-500">Why is it important?</h2>
              <p className="text-white mt-2">
                Web and mobile applications are crucial for modern businesses to reach customers 
                on-the-go and provide efficient services.
              </p>
              <p className="text-white mt-2">
                They enhance user engagement, improve productivity, and allow real-time interactions.
              </p>
              <p className="text-white mt-2">
                Mobile apps and responsive websites ensure accessibility across devices without 
                compromising performance.
              </p>
            </section>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full lg:w-[35%] animate-right">
            <SolutionComponent />
          </div>

        </main>
      </div>

      {/* ADDRESS */}
      <Address />
    </div>
  );
};

export default WebMobilePage;
