import BackImg from '../../assets/Solutions/back7.jpg';
import SmartCardImg from '../../assets/Solutions/SmartCard.jpg';
import Address from '../../Components/Address';
import SolutionComponent from '../../Components/SolutionComponent';
import PageHeader from "../../Components/PageHeader";

const SmartCardPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen w-full">

      {/* PAGE HEADER */}
      <div className="relative z-30">
        <PageHeader
          title="Solutions"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Solutions", path: "/solutions" },
            { label: "Smart Card Solutions", path: "/smart-card" }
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
        
        <div className="absolute inset-0 bg-black/55 z-10"></div>

        
        <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-b from-black/100 to-transparent z-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-black/100 to-transparent z-20 pointer-events-none"></div>

        {/* MAIN CONTENT */}
        <main className="relative z-30 max-w-7xl mx-auto px-5 md:px-10 py-16 flex flex-col lg:flex-row gap-12">

          {/* LEFT CONTENT */}
          <div className="flex-1 space-y-6 text-white animate-left">
            <h1 className="text-2xl sm:text-3xl font-bold text-[rgb(255,143,5)]">
              Smart Card Based Driving Licence & Registration Certificate – Tamil Nadu STA
            </h1>

            <img
              src={SmartCardImg}
              alt="Smart Card"
              className="rounded-xl shadow-2xl w-full h-[240px] sm:h-[300px] md:h-[380px] lg:h-[420px] object-cover"
            />

            <h2 className="text-xl font-semibold text-[rgb(255,143,5)]">
              Issuance of Smart Card Based Driving License & Registration Certificate
            </h2>

            {/* BULLET POINTS */}
            <ul className="space-y-3">
              {[
                "Issuing nearly 25,000 smart cards daily across 145 RTOs.",
                "Project under BOOT Model, operational since 2018.",
                "Built full IT infrastructure across all RTOs.",
                "Asset & Ticket Management Software for 5000+ assets.",
                "Inventory Management Software to track all issued cards."
              ].map((point, idx) => (
                <li key={idx} className="flex space-x-3">
                  <span className="text-[rgb(255,143,5)] text-lg font-bold">➤</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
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

export default SmartCardPage;
