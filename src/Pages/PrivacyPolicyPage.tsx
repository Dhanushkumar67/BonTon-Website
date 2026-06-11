
import Address from "../Components/Address";
import PageHeader from "../Components/PageHeader"; 

interface PrivacyPolicyProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const PrivacyPolicyPage: React.FC<PrivacyPolicyProps> = ({  }) => {


  return (
    <div className="w-full">
   
      
        <PageHeader
              title="Privacy Policy"
              breadcrumbs={[
                { label: "Home", path: "/" },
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

export default PrivacyPolicyPage;
