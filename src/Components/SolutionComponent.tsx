import { useNavigate } from 'react-router-dom';
import BontonImg from '../assets/BonTon.png';

const SolutionComponent = () => {
 const navigate=useNavigate();

 const handleNavigate = () => {
  navigate("/contact");
};

  const subSolutions = [
    { name: "Smart Card Solutions", path: "/smart-card" },
   
    { name: "VR / AR", path: "/vr-ar" },
    { name: "Enterprise Solutions", path: "/enterprise-solutions" },
    { name: "Marketing Solutions", path: "/digital-marketing" },
    { name: "Web / Mobile App", path: "/web-mobile-application" },
  ];
  return (
    <div className="space-y-5 w-full mt-[60px]">
      
      <div
              className="grid relative inset-0 bg-cover bg-center "
              style={{
                backgroundImage: `url(${BontonImg})`,
              }}
            >
            <div className="grid">
            {subSolutions.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => navigate(item.path)}
                    className="group relative w-full h-[85px] flex items-center justify-between px-6 
                              border border-gray-200 font-medium overflow-hidden shadow-sm 
                              hover:shadow-lg transition-all duration-300 bg-black/30"
                  >
                  
                    <div className="absolute inset-0 bg-blue-600 opacity-50 group-hover:opacity-80 transition-opacity duration-300"></div>

              
                    <span
                      className="relative z-10 text-white transition-all duration-300 
                                font-semibold group-hover:scale-110"
                    >
                      {item.name}
                    </span>

                    <span
                      className="relative font-bold z-10 text-orange-500 group-hover:text-white text-xl 
                                transition-transform duration-300 group-hover:translate-x-1"
                    >
                      ➜
                    </span>
                  </button>
                ))}
            </div>
          </div>

      
        <div className="h-[50px] w-full bg-black flex items-center justify-center rounded-md shadow-inner">
          <h1 className="text-white text-center font-semibold">Company Profile PDF</h1>
        </div>

      
      <div className="bg-[rgb(255,143,5)] text-white w-full h-[120px] flex flex-col justify-center items-center space-y-3 rounded-lg p-4 text-center shadow-lg">
        <p className="font-semibold text-lg">Contact us to start your new project</p>
        <button className="bg-white text-[rgb(255,143,5)] px-5 py-2 rounded-lg font-medium hover:bg-gray-200 
                           transition-all duration-300 shadow-md hover:shadow-lg" onClick={handleNavigate}>
          Contact Us
        </button>
    
      </div>
    </div>
  );
};

export default SolutionComponent;
