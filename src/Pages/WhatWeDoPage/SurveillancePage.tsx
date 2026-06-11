
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader"; 

interface SurveillanceProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const SurveillancePage: React.FC<SurveillanceProps> = ({  }) => {


  return (
    <div className="w-full">
   
      
        <PageHeader
              title="What We Do"
              breadcrumbs={[
                { label: "Home", path: "/" },
                { label: "Video Surveillance System", path: "/surveillance" },
              ]}
               activeIndex={1}
        />

    

                <div className="w-full flex justify-center my-10 px-5 text-white">
            <h1>Surveillance Project Contents coming soon...</h1>
        </div>


      <Address />
    </div>
  );
};

export default SurveillancePage;
