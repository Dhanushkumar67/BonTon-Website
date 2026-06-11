import ShinyText from "./ShinnyText"; 
import { useNavigate } from "react-router-dom";


const Content = () => {

  const navigate=useNavigate()

  const handleNavigate=()=>{
    navigate('/solutions')
  }

  const demoNavigate=()=>{
    navigate('/contact')
  }
  return (
    <div
      className="
        absolute 
        top-[125px]
        left-0 right-0 
        flex flex-col
        items-start
        px-4 sm:px-8 lg:px-20
        text-white
        z-30
        space-y-6
      "
    >
      <div
        className="
          animate-slide-in-left 
          max-w-xl 
          md:max-w-2xl 
          w-full
        "
      >
      <h1 className="text-2xl sm:text-4xl md:text-4xl lg:text-5xl 
           font-bold leading-snug pb-1">
  <ShinyText>Trusted Technology</ShinyText>
</h1>


<h1 className="text-2xl sm:text-4xl md:text-4xl lg:text-5xl font-bold leading-[1.25]">
  <ShinyText>Partner for Government</ShinyText>
</h1>

<h1 className="text-2xl sm:text-4xl md:text-4xl lg:text-5xl font-bold leading-[1.25]">
  <ShinyText>& Enterprise</ShinyText>
</h1>

        <h2 className="text-md sm:text-xl md:text-2xl font-semibold text-[rgb(255,143,5)] mt-4">
          Grow Your Business
        </h2>

        <p className="text-gray-300 mt-3 text-sm sm:text-base md:text-lg max-w-lg">
          Delivering innovative software solutions that drive digital transformation and efficiency.
        </p>

        <div className="flex flex-wrap gap-4 mt-6">
          <button className="bg-[rgb(255,143,5)] text-white px-6 py-2 rounded-md hover:scale-105 transition" onClick={demoNavigate}>
            Request Demo
          </button>

          <button className="border border-gray-300 px-6 py-2 rounded-md hover:bg-orange-500 hover:text-white hover:scale-105 transition" onClick={handleNavigate}>
            Our Solutions
          </button>
        </div>
      </div>
    </div>
  );
};

export default Content;
