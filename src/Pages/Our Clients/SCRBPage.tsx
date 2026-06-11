
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader"; 

interface SCRBProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const SCRBPage: React.FC<SCRBProps> = ({  }) => {


  return (
    <div className="w-full">
   
      
        <PageHeader
              title="Our Clients"
              breadcrumbs={[
                { label: "Home", path: "/" },
                { label: "SCRB", path: "/scrb" },
              ]}
               activeIndex={1}
        />

    

                <div className="w-full flex justify-center my-10 px-5 text-white">
            <h1>Contents coming soon...</h1>
        </div>


      <Address />
    </div>
  );
};

export default SCRBPage;
