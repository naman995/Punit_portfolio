import { Mail, Phone } from "lucide-react";
import { FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-8 mt-20">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center sm:items-start gap-8">
        {/* Left Side */}
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
          <h1 className="text-white text-xl font-bold">Punit Bhadana</h1>
          <p className="text-sm mt-2">
            © 2025 Punit Bhadana. All rights reserved.
          </p>
        </div>

        {/* Right Side */}
        <div className="flex flex-col items-center sm:items-end text-center sm:text-right space-y-2">
          <div className="flex space-x-4 text-xl">
            <div className="flex space-x-4 text-xl">
              <div className="flex space-x-4 text-xl">
                <a
                  href="https://www.linkedin.com/in/arpit-bansal-516681183"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedinIn className="hover:text-white cursor-pointer" />
                </a>
                <a
                  href="https://www.instagram.com/Punit Bhadana/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaInstagram className="hover:text-white cursor-pointer" />
                </a>
                <a
                  href="https://www.youtube.com/channel/yourchannelid"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaYoutube className="hover:text-white cursor-pointer" />
                </a>
              </div>
            </div>
          </div>
          <p className="text-sm">contact: arpit.bansal8167@gmail.com</p>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span> +91 98110 45564</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
