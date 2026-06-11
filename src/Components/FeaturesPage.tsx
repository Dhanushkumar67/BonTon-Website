import TANGEDCOImg from "../assets/OurClients/TANGEDCO.png";
import SCRBImg from "../assets/OurClients/Police.png";
import TANCEMImg from "../assets/OurClients/TANCEM.png";
import backgroundImg from "../assets/HomePage/BackPhoto1.jpg";

const FeaturesPage = () => {
  const clients = [
    { name: "SCRB", img: SCRBImg },
    { name: "TANCEM", img: TANCEMImg },
      { name: "TANGEDCO", img: TANGEDCOImg },
  ];

  return (
    <div className="w-full relative">

     
      <div className="relative w-full min-h-screen py-16">

        <img
          src={backgroundImg}
          alt="background"
          className="
            absolute inset-0
            w-full h-full
            object-cover
            object-center
            -z-10
            opacity-40
          "
        />

        {/* Top Gradient */}
        <div className="absolute top-0 left-0 w-full h-24 
          bg-gradient-to-b from-black/100 to-transparent z-20"></div>

        {/* Bottom Gradient */}
        <div className="absolute bottom-0 left-0 w-full h-36 
          bg-gradient-to-t from-black/90 to-transparent z-20"></div>

        {/* Heading */}
        <div className="flex items-center justify-center mb-10 mt-4">
          <h1 className="
            text-2xl sm:text-3xl md:text-4xl 
            font-bold 
            text-[rgb(255,143,5)] 
            drop-shadow-xl 
          ">
            Our Featured Tech Solutions
          </h1>
        </div>

        {/* Grid Section */}
        <div
          className="
            grid
            grid-cols-1       /* Portrait mode: 1 column */
            sm:grid-cols-1    /* Small tablets portrait: 1 column */
            md:grid-cols-2    /* Medium devices / landscape tablets: 2 columns */
            lg:grid-cols-2 
            xl:grid-cols-3   /* Large devices: 3 columns */
            gap-10 
            px-4 sm:px-6 md:px-10 lg:px-14
            justify-items-center 
          "
        >
          {clients.map((client, index) => (
            <div
              key={index}
              className="
                flex flex-col items-center text-center
                transition-transform duration-300 
                hover:scale-105 mt-5
              "
            >
              <div
                className="
                  h-[160px] w-[160px]
                  sm:h-[180px] sm:w-[180px]
                  md:h-[220px] md:w-[220px]
                  lg:h-[260px] lg:w-[260px]
                  xl:h-[280px] xl:w-[280px]
                  bg-white/20 
                  rounded-xl 
                  shadow-lg
                 
                  overflow-hidden
                  flex items-center justify-center
                "
              >
                <img
                  src={client.img}
                  alt={client.name}
                  className="h-[70%] w-[70%] object-contain"
                />
              </div>

              <h1 className="font-bold text-lg sm:text-xl text-white mt-4 drop-shadow-md">
                {client.name}
              </h1>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default FeaturesPage;
