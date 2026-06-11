import WhatsappImg from "../assets/HomePage/whatsapp.png";

const ChatWithUsButton = () => {
  const phoneNumber = ""; 
  const message = "Hello! I’d like to know more about your services.";

  const handleWhatsappClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div
      onClick={handleWhatsappClick}
      className="
        fixed 
        bottom-5 right-5 
        sm:bottom-6 sm:right-6 
        lg:bottom-8 lg:right-3.5 
        cursor-pointer
        z-[999]
      "
    >
      <div className="
        animate-pulse-scale
        hover:scale-110 transition-transform 
        opacity-95
      ">
        <img
          src={WhatsappImg}
          alt="Whatsapp"
          className="h-10 w-10 sm:h-10 sm:w-10"
        />
      </div>
    </div>
  );
};

export default ChatWithUsButton;
