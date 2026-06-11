
import Address from "../../Components/Address";
import PageHeader from "../../Components/PageHeader"; 

interface WebProps {
  setActive: React.Dispatch<React.SetStateAction<string>>;
}

const WebPage: React.FC<WebProps> = ({  }) => {


  return (
    <div className="w-full">
   
      
        <PageHeader
              title="What We Do"
              breadcrumbs={[
                { label: "Home", path: "/" },
                { label: "Web and Mobile Applications", path: "/web-mobile" },
              ]}
               activeIndex={1}
        />

    

                <div className="w-full flex justify-center my-10 px-5 text-white">
            <h1>Web / Mobile Application Project Contents coming soon...</h1>
        </div>


      <Address />
    </div>
  );
};

export default WebPage;
