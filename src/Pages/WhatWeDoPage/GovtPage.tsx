
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader"; 

interface GovtProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const GovtPage: React.FC<GovtProps> = ({  }) => {


  return (
    <div className="w-full">
   
      
        <PageHeader
              title="What We Do"
              breadcrumbs={[
                { label: "Home", path: "/" },
                { label: "200+ Government Project Modules", path: "/govt-projects" },
              ]}
               activeIndex={1}
        />

    

                <div className="w-full flex justify-center my-10 px-5 text-white">
            <h1>Goverment Project Contents coming soon...</h1>
        </div>


      <Address />
    </div>
  );
};

export default GovtPage;
