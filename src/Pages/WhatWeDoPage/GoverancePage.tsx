
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader"; 

interface GovranceProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const GoverancePage: React.FC<GovranceProps> = ({  }) => {


  return (
    <div className="w-full">
   
      
        <PageHeader
              title="What We Do"
              breadcrumbs={[
                { label: "Home", path: "/" },
                { label: "E-Governance Solutions", path: "/e-governance" },
              ]}
               activeIndex={1}
        />

    

                <div className="w-full flex justify-center my-10 px-5 text-white">
            <h1>Goverance Project Contents coming soon...</h1>
        </div>


      <Address />
    </div>
  );
};

export default GoverancePage;
