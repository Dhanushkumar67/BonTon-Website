
import Address from "../Components/Address";
import PageHeader from "../Components/PageHeader";

const BlogsPage = () => {
 
  return (
    <div className=" min-h-screen flex flex-col">

     
      <PageHeader
          title="Blogs"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Blogs", path: "/blogs" }
          ]}
           activeIndex={1}
        />


   
      <div className="flex-grow px-6 py-10">
    
        <p className="text-center text-white">Blog content will come here...</p>
      </div>

   
      <div className="w-full">
        <Address />
      </div>

    </div>
  );
};

export default BlogsPage;
