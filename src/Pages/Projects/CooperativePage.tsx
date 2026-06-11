import BackImg from '../../assets/Project/BackPhoto6.jpg';
import CooperativeImg from "../../assets/Project/Cooperative2.jpg";
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader";

const CooperativePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen w-full">

      {/* HEADER */}
      <div className="relative z-30">
        <PageHeader
          title="Project"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Project", path: "/police" },
            { label: "Co-operative Society", path: "/cooperative-society" }
          ]}
          activeIndex={2}
        />
      </div>

      {/* BACKGROUND + CONTENT */}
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

        {/* Top & Bottom Shadows */}
        <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-b from-black/100 to-transparent z-10"></div>
        <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-black/100 to-transparent z-10"></div>

        {/* CONTENT */}
        <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-14 md:py-20
                        flex flex-col lg:flex-row gap-10 lg:gap-16 items-center lg:items-start">

          {/* TEXT SECTION */}
          <div className="flex-1 space-y-4  lg:text-left animate-bottom-to-top">
            <h1 className="font-bold text-[rgb(255,143,5)] text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight">
              Co-operative
            </h1>

            <p className="text-white text-sm sm:text-base md:text-lg leading-relaxed">
              In software development process, cooperation needs coordination processes to harmonize tasks among development team members. 
              Coordination requires communication mechanisms to exchange information among teammates.
            </p>

            <p className="text-white text-sm sm:text-base md:text-lg leading-relaxed">
              Cooperatives are people-centred enterprises owned, controlled, and run by their members to meet shared economic, social,
              and cultural aspirations.
            </p>
          </div>

          {/* IMAGE SECTION */}
          <div className="animate-top-to-bottom w-full max-w-sm lg:max-w-md order-1 lg:order-none">
            <img
              src={CooperativeImg}
              alt="Co-operative Project"
              className="rounded shadow-md w-full h-auto object-cover"
            />
          </div>

        </div>
      </div>

      {/* ADDRESS FOOTER */}
      <div className="mt-auto">
        <Address />
      </div>

    </div>
  );
};

export default CooperativePage;
