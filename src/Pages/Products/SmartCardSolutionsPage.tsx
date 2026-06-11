
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader"; 

interface PoliceProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const SmartCardSolutionsPage: React.FC<PoliceProps> = ({  }) => {


  return (
    <div className="w-full">
   
      
        <PageHeader
              title="Products"
              breadcrumbs={[
                { label: "Home", path: "/" },
                { label: "Product", path: "/product" },
                { label: "Smart Card solutions", path: "/products/smart-card-solutions" }
              ]}
               activeIndex={2}
        />

    

      <div className="w-full flex justify-center my-10 px-5 text-white">
  <h1>Smart Card Solutions Contents coming soon...</h1>
</div>


      <Address />
    </div>
  );
};

export default SmartCardSolutionsPage;
