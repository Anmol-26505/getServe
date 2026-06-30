import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">

        
        <div className="grid md:grid-cols-3 gap-10">

         
          <div>
            <h2 className="text-3xl font-bold text-white">
              get<span className="text-cyan-400">Serve</span>
            </h2>

            <p className="mt-4 text-gray-400 leading-7">
              Connecting you with trusted professionals for home and healthcare
              services in just 10 minutes.
            </p>
          </div>

          
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-cyan-400 duration-300">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-cyan-400 duration-300">
                  Services
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-cyan-400 duration-300">
                  About
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-cyan-400 duration-300">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Connect With Us
            </h3>

            <div className="flex gap-5 text-2xl">

              <a href="#">
                <FaGithub className="hover:text-cyan-400 duration-300" />
              </a>

              <a href="#">
                <FaLinkedin className="hover:text-cyan-400 duration-300" />
              </a>

              <a href="#">
                <FaInstagram className="hover:text-cyan-400 duration-300" />
              </a>

              <a href="#">
                <FaEnvelope className="hover:text-cyan-400 duration-300" />
              </a>

            </div>
          </div>

        </div>

       
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} getServe. All rights reserved.
          </p>

          <p className="text-sm text-gray-500 mt-3 md:mt-0">
            Built with ❤️
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;