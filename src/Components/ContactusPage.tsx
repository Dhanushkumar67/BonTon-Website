import ManImg from "../assets/HomePage/Women.jpg";
import logoImg from "../assets/HomePage/logo.png";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import { useState } from "react";
import Map from "./Map";

const ContactusPage = () => {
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

    const body =
      `𝐍𝐚𝐦𝐞: ${name}\n` +
      `𝐄𝐦𝐚𝐢𝐥: ${email}\n` +
      `𝐏𝐡𝐨𝐧𝐞: ${phone}\n` +
      `𝐌𝐞𝐬𝐬𝐚𝐠𝐞: ${message}`;

    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=1971@selvamtech.edu.in&su=${encodeURIComponent(
      name
    )}&body=${encodeURIComponent(body)}`;

    const mailWindow = window.open(gmailLink, "_blank");

    if (!mailWindow) {
      alert("Popup blocked! Please allow pop-ups for this site.");
      return;
    }

    const timer = setInterval(() => {
      if (mailWindow.closed) {
        clearInterval(timer);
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
    <div className="relative w-full flex flex-col items-center">
      {/* Background Image */}
      <div className="relative w-full min-h-[1100px] overflow-hidden">
        <img
          src={ManImg}
          alt="Contact Us"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-b from-black to-transparent z-20 pointer-events-none" />

        {/* Content */}
        <div className="relative z-30 flex flex-col items-center text-white px-4 pt-10">
          {/* Header */}
          <div className="flex items-center gap-3 mb-10 flex-col sm:flex-row">
            <span className="text-orange-400 text-4xl">
              <FaPhoneAlt />
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-orange-400 text-center sm:text-left">
              Contact Us
            </h2>
          </div>

          {/* Form & Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl">
            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="bg-white/10 p-6 sm:p-8 rounded-lg shadow-lg flex flex-col gap-4"
            >
              {["name", "email", "phone"].map((field, idx) => (
                <div key={idx} className="flex flex-col">
                  <label className="block text-white font-semibold mb-2 capitalize">
                    {field}
                  </label>
                  <input
                    type={field === "email" ? "email" : "text"}
                    name={field}
                    placeholder={`Enter ${
                      field.charAt(0).toUpperCase() + field.slice(1)
                    }`}
                    className="w-full h-[45px] border border-gray-300 rounded-md p-3 text-black focus:ring-2 focus:ring-orange-500"
                    value={formData[field as keyof typeof formData]}
                    onChange={handleChange}
                    required
                  />
                </div>
              ))}

              <div className="flex flex-col">
                <label className="block text-white font-semibold mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Enter Message"
                  className="w-full rounded-md p-3 text-black resize-none"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full h-[50px] bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-md transition"
              >
                Request a Quote
              </button>
            </form>

            {/* Contact Info */}
            <div className="bg-white/10 p-6 sm:p-8 rounded-lg shadow-lg flex flex-col gap-6">
              {/* Logo */}
              <div className="flex justify-center mb-4">
                <img
                  src={logoImg}
                  alt="Logo"
                  className="w-full object-contain"
                />
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <span className="text-orange-400 text-3xl">
                  <FaMapMarkerAlt />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-orange-400">
                    Address
                  </h3>
                  <p className="leading-relaxed">
                    <a
                      href="https://maps.app.goo.gl/3j6jRMMqTA6pj1WCA"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[rgb(255,143,5)]"
                    >
                      Plot No: 143, 1st Floor, IIFL Towers,
                      <br />
                      Perungudi, Chennai - 600096
                    </a>
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <span className="text-orange-400 text-3xl">
                  <FaPhoneAlt />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-orange-400">
                    Phone
                  </h3>
                  <p className="mt-1">
                    <a
                      href="tel:+914424612769"
                      className="hover:text-[rgb(255,143,5)]"
                    >
                      044 24612769
                    </a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <span className="text-orange-400 text-3xl">
                  <FaEnvelope />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-orange-400">
                    Email
                  </h3>
                  <p className="mt-1">
                    <a
                      href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=DmwnWrRqgrrwNfKXBMjWpgpDrmjFRzknrsvNjPcRmZFvNdQptrswnwXVkCNqlKJJRTpGbWdgLZxg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[rgb(255,143,5)]"
                    >
                      info@bontonsoftwares.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-lg font-semibold text-orange-400 mb-3">
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  {[
                    {
                      icon: FaTwitter,
                      link: "https://x.com/bontonsoftwares?s=11&t=vTrBzVzkGirHnqTASf4CAQ",
                    },
                    {
                      icon: FaInstagram,
                      link: "https://www.instagram.com/bonton_softwares?igsh=aGxiZ2VsbGp1em9q",
                    },
                    {
                      icon: FaLinkedin,
                      link: "https://www.linkedin.com/company/bonton-softwares-pvt-ltd---india/",
                    },
                  ].map((item, i) => {
                    const IconComponent = item.icon;
                    return (
                      <a
                        key={i}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-white text-white p-3 rounded-full hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 transform hover:scale-110"
                      >
                        <IconComponent className="text-lg" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="relative w-full max-w-full mt-10 ">
            <Map />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactusPage;
