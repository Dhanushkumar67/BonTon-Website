import ContactusPage from "../Components/ContactusPage";
import Address from "../Components/Address";
import PageHeader from "../Components/PageHeader";

const ContactPage = () => {
  return (
    <div className="relative flex flex-col min-h-screen w-full">
      <PageHeader
        title="Contact Us"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Contact Us", path: "/contactus" },
        ]}
        activeIndex={1}
      />

      <ContactusPage />
      <Address />
    </div>
  );
};

export default ContactPage;
