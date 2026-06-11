
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader"; 

interface IoTProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const IoTPage: React.FC<IoTProps> = ({  }) => {


  return (
    <div className="w-full">
   
      
        <PageHeader
              title="What We Do"
              breadcrumbs={[
                { label: "Home", path: "/" },
                { label: "Advanced IoT and Telematics System", path: "/iot-telematics" },
              ]}
               activeIndex={1}
        />

    

                <div className="w-full flex justify-center my-10 px-5 text-white">
            <h1>IoT Project Contents coming soon...</h1>
        </div>


      <Address />
    </div>
  );
};

export default IoTPage;
