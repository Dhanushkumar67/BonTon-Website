import CompanyImg from "../assets/HomePage/Back4.png";
import ManImg from "../assets/HomePage/humanVR.png";

const Logo = () => {
  return (
    <div className="relative w-full h-[500px] md:h-[600px] lg:h-[650px] overflow-hidden animate-slideUp">

      {/* Background */}
      <img
        src={CompanyImg}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-60 mt-[65px]"
      />

      {/* Responsive VR Man */}
      <img
        src={ManImg}
        alt="VR Man"
        className="
          absolute 
          bottom-0 
          xl:top-1
          sm:left-[180px]
          sm:top-[60px]
          xl:left-[700px]
          right-1/1 
          translate-x-1/2
          md:left-[380px] md:translate-x-0
          lg:right-1
          lg:left-[550px]
          md:top-10   
          w-[260px] 
          sm:w-[340px]
          mb-[100px] 
          md:w-[420px] 
          lg:w-[520px]
          xl:w-[600px]
          object-contain
          z-10
        "
      />

      {/* Bottom Blur Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-gray-950/100 to-blue-400/0 pointer-events-none"></div>

    </div>
  );
};

export default Logo;





// import CompanyImg from '../assets/Back4.png';
// import ManImg from '../assets/humanVR.png';

// const Logo = () => {
//   return (
//     <div className="animate-slideUp relative w-full h-[570px] overflow-hidden">

      
//       <img
//         src={CompanyImg}
//         alt="Back1"
//         className="absolute inset-0 w-full h-full object-cover z-0 opacity-50 mt-[60px]"
//       />

      
//       <img
//         src={ManImg}
//         alt="Man VR"
//         className="absolute left-[700px]  h-[600px]  w-auto "
//       />

    
//       <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-gray-950/100 to-blue-400/0 pointer-events-none"></div>

    
//       {/* <div className="relative z-20 w-[1520px] h-[760px] mt-[70px] mx-auto">

        
//         <div className="absolute bottom-[270px] left-0 h-10 w-[1040px] bg-[rgb(255,143,5)] border-4 border-white animate-border-color" />

       
//         <div className="absolute bottom-[450px] left-[1000px] h-[40px] w-[265px] bg-[rgb(255,143,5)] border-4 border-white animate-border-color" />

       
//         <div className="absolute bottom-[306px] left-[1000px] h-[148px] w-[40px] bg-[rgb(255,143,5)] border-l-4 border-r-4 border-white animate-border-color" />

       
//         <div className="absolute bottom-[486px] left-[1225px] h-[275px] w-[40px] bg-[rgb(255,143,5)] border-l-4 border-r-4 border-t-4 border-white animate-border-color" />
//       </div> */}

//     </div>
//   );
// };

// export default Logo;
