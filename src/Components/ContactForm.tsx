import { useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import ManImg from "../assets/Women.jpg";

const ContactusForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });



  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  const { name, email, phone, message } = formData;

  // Bold styled text (Unicode bold)
  const body =
    `𝐍𝐚𝐦𝐞: ${name}\n` +
    `𝐄𝐦𝐚𝐢𝐥: ${email}\n` +
    `𝐏𝐡𝐨𝐧𝐞: ${phone}\n` +
    `𝐌𝐞𝐬𝐬𝐚𝐠𝐞: ${message}`;

  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=1971@selvamtech.edu.in&su=${encodeURIComponent(
    name
  )}&body=${encodeURIComponent(body)}`;

  // Open Gmail compose window
  const mailWindow = window.open(gmailLink, "_blank");

  // TS-safe null check
  if (!mailWindow) {
    alert("Popup blocked! Please allow pop-ups for this site.");
    return;
  }

  // Detect when Gmail tab is closed
  const timer = setInterval(() => {
    if (mailWindow.closed) {  // Safe because mailWindow is not null
      clearInterval(timer);

    

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    }
  }, 500);
};



  return (
    <div className="w-full">
      <div className="relative w-full h-[700px] sm:h-[700px] md:h-[750px] lg:h-[850px] xl:h-[900px] overflow-hidden">
        <img
          src={ManImg}
          alt="Contact Us"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-black/100 to-transparent z-20"></div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/90 to-transparent pointer-events-none z-20"></div>

        <div className="absolute inset-0 bg-black/30 text-white px-4 sm:px-10 md:px-20 flex items-center justify-center">
          <div className="w-full max-w-lg">
            <div className="text-center mb-5 mt-[10px] flex items-center justify-center gap-4 sm:gap-5">
              <span className="text-orange-400 text-4xl sm:text-4xl inline-block mb-2 sm:mb-0">
                <FaPhoneAlt />
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-4xl font-bold text-[rgb(255,143,5)]">
                Contact Us
              </h2>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-[60px] mb-10 bg-white/10 p-6 sm:p-8 rounded-lg shadow-lg"
            >
              <div className="mb-4 sm:mb-5">
                <label className="block text-white font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  className="w-full h-[35px] sm:h-[35px] border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-black"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4 sm:mb-5">
                <label className="block text-white font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email"
                  className="w-full h-[35px] sm:h-[35px] border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-black"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4 sm:mb-5">
                <label className="block text-white font-semibold mb-2">
                  Phone
                </label>
                <input
                  type="text"
                  name="phone"
                  placeholder="Enter Phone"
                  className="w-full h-[35px] sm:h-[35px] border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-black"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4 sm:mb-5">
                <label className="block text-white font-semibold mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Enter Message"
                  className="w-full rounded-md p-3 text-black h-[50px] sm:h-[50px]"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full h-[45px] sm:h-[45px] bg-[rgb(255,143,5)] hover:bg-orange-500 text-white font-semibold rounded-md transition duration-300 mt-3"
              >
                Request a Quote
              </button>
            </form>
          </div>
        </div>
      </div>

   
      
    </div>
  );
};

export default ContactusForm;
