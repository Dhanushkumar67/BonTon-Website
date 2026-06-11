
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader"; 

interface TeamProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const TeamPage: React.FC<TeamProps> = ({  }) => {


  return (
    <div className="w-full">
   
      
        <PageHeader
              title="What We Do"
              breadcrumbs={[
                { label: "Home", path: "/" },
                 { label: "500+ Strong Tech Team", path: "/tech-team" },
              ]}
               activeIndex={1}
        />

    

                <div className="w-full flex justify-center my-10 px-5 text-white">
            <h1>Team Project Contents coming soon...</h1>
        </div>


      <Address />
    </div>
  );
};

export default TeamPage;
