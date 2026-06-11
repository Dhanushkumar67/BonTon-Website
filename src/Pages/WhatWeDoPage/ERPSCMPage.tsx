
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader"; 

interface ERPSCMProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const ERPSCMPage: React.FC<ERPSCMProps> = ({  }) => {


  return (
    <div className="w-full">
   
      
        <PageHeader
              title="What We Do"
              breadcrumbs={[
                { label: "Home", path: "/" },
                { label: "Tailored ERP and SCM Solutions", path: "/erp-solutions" },
              ]}
               activeIndex={1}
        />

    

                <div className="w-full flex justify-center my-10 px-5 text-white">
            <h1>ERP and SCM Project Contents coming soon...</h1>
        </div>


      <Address />
    </div>
  );
};

export default ERPSCMPage;
