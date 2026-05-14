import { Link } from "react-router-dom";
import logo from "@/assets/constems-logo-navbar.png";

const Footer = () => {
  return (
    <footer className="mt-16 bg-[#f5f6f8] text-gray-700 sm:mt-20">
      
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-12 lg:gap-16">

          <div className="max-w-md">
            <img src={logo} alt="Constems AI" className="mb-4 h-8 w-auto sm:h-10" />

            <h4 className="mb-2 text-sm font-semibold sm:text-base">Head Office</h4>
            <p className="mb-4 text-xs leading-6 text-gray-500 sm:leading-7">
              Tesla House, Plot No# B-1, Sector-62,<br />
              Institutional Area, Noida (NCR),<br />
              UP - 201307, India.
            </p>

            <h4 className="mb-2 text-sm font-semibold sm:text-base">Liaison Office</h4>
            <p className="mb-4 text-xs leading-6 text-gray-500 sm:leading-7">
              Liaison Office Bangkok, 10110
            </p>

            <p className="text-sm font-medium sm:text-base">info@constems-ai.com</p>
          </div>

          <div className="border-t border-gray-300 pt-6 md:border-l md:border-t-0 md:pt-0 md:pl-12">
            <h3 className="mb-4 text-sm font-semibold sm:text-base">Useful Links</h3>
            <ul className="space-y-2 text-xs text-gray-500">
              <li>
                <a href="https://constems-ai.com/" className="hover:text-blue-700">
                  Home
                </a>
              </li>
              <li>
                <Link to="/csv-dashboard" className="hover:text-blue-700">
                  CSV Dashboard
                </Link>
              </li>
            </ul>
          </div>

        </div>
      </div>

      <div className="border-t border-gray-300">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-4 text-center text-xs text-gray-500 sm:px-6 md:grid md:grid-cols-3 md:items-center md:text-left lg:px-8">

          <p>© 2026 Constems.AI. All rights reserved.</p>

          <p className="mt-2 text-center md:mt-0 md:justify-self-center">
            Privacy Policy&nbsp;&nbsp;|&nbsp;&nbsp;Terms of Use
          </p>

          <div className="hidden md:block" />

        </div>
      </div>
    </footer>
  );
};

export default Footer;
