import { useEffect, useRef, useState } from "react";
import logoImage from "../../assets/images/opinionuniverse_logo.png";
import { useNavigate, Link as RouteLink, useLocation } from "react-router-dom";
import useMediaQuery from "../../hooks/use-media-query";
import { Link } from "react-scroll";
import ChevronDownSVG from "../../components/icons/ChevronDownSVG";

const Header = ({ isHomePage }) => {
  const [isMobile, setIsMobile] = useState(false);
  const query = useMediaQuery("(max-width: 1200px)");
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const dropdownMobileRef = useRef(null);
  const buttonMobileRef = useRef(null);

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };
  const toggleDropdownMobile = () => {
    setIsMobileDropdownOpen((prev) => !prev);
  };

   useEffect(() => {
      const handleClickOutside = (event) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target) &&
          buttonRef.current &&
          !buttonRef.current.contains(event.target)
        ) {
          setIsOpen(false);
        }
        if (
          dropdownMobileRef.current &&
          !dropdownMobileRef.current.contains(event.target) &&
          buttonMobileRef.current &&
          !buttonMobileRef.current.contains(event.target)
        ) {
          setIsOpen(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, []);

  return (
    <div className="border-0 sticky top-0 z-[9999] bg-white">
      <div className="w-[250px] h-[240px] rounded-full bg-gradient-to-r from-[#FF5300] to-[#FFB84D] blur-[90px] fixed -left-[115px] -top-[90px]"></div>
      {/* Main Div */}
      {/* <div
        className="backdrop-blur-[48px] absolute inset-0 z-10"
        style={{ backgroundColor: "#FFFFFF40" }}
      ></div>
      <div
        className="absolute h-[70px] w-[70px] border border-transparent rounded-full -left-[20px] -top-[40px]"
        style={{ backgroundColor: "#ff530060" }}
      ></div> */}

      <div className="flex items-center justify-between max-w-[100%] mx-auto py-[2rem] px-[5rem] max-md:px-4">
        <div className="z-10">
          <img src={logoImage} className="h-14 min-w-[200px]" alt="Logo" />
        </div>

        {query ? (
          <button
            className="z-10 w-full flex justify-end"
            onClick={() => setIsMobile(!isMobile)}
          >
            {isMobile ? (
              <svg
                className="block h-8 w-8"
                xmlns="http://www.w3.org/2000/svg"
                fill="#000"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#000"
                strokeWidth="2"
                className="block h-8 w-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            )}
          </button>
        ) : (
          <div className="flex z-10 gap-6 items-center">
            <div className="flex gap-6">
              <RouteLink
                to="/"
                className={`navItem cursor-pointer relative ${
                  location.pathname === "/"
                    ? "after:content-[''] after:h-1 after:w-5 after:bg-[#FF5300] after:block"
                    : ""
                }`}
              >
                Home
              </RouteLink>
              <RouteLink
                to="/advertisers"
                className={`navItem cursor-pointer relative ${
                  location.pathname === "/advertisers"
                    ? "after:content-[''] after:h-1 after:w-5 after:bg-[#FF5300] after:block"
                    : ""
                }`}
              >
                Advertisers
              </RouteLink>

              <div className="relative inline-block text-left">
                <div>
                  <button
                    ref={buttonRef}
                    type="button"
                    onClick={toggleDropdown}
                    className="navItem cursor-pointer flex items-center gap-1"
                  >
                    <span>Monitize</span>
                    <ChevronDownSVG classes="size-4 stroke-[#FF641A]" />
                  </button>
                </div>
                {isOpen && (
                  <div
                    ref={dropdownRef}
                    className="fixed z-10 w-fit rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none transition ease-out duration-100 transform opacity-100 scale-100"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    <div className="py-1">
                      <button
                        className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                        role="menuitem"
                      >
                        <span>Offerwall</span>
                      </button>
                      <button
                        className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                        role="menuitem"
                      >
                        <span>SDK</span>
                      </button>
                      <button
                        className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                        role="menuitem"
                      >
                        <span>API</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <RouteLink
                to="/faq"
                className={`navItem cursor-pointer relative ${
                  location.pathname === "/faq"
                    ? "after:content-[''] after:h-1 after:w-5 after:bg-[#FF5300] after:block"
                    : ""
                }`}
              >
                FAQ
              </RouteLink>

              <RouteLink
                to="/faq"
                className={`navItem cursor-pointer relative ${
                  location.pathname === "/faq"
                    ? "after:content-[''] after:h-1 after:w-5 after:bg-[#FF5300] after:block"
                    : ""
                }`}
              >
                Get Docs
              </RouteLink>

            </div>

            <div className="btnNavDiv">
              <RouteLink to="/login" className="btn login">
                Login
              </RouteLink>
              <RouteLink to="/signup" className="btn reg">
                Signup
              </RouteLink>
            </div>
          </div>
        )}

        {isMobile && (
          <div className="flex flex-col h-max top-[120px] w-full fixed right-0 bg-white z-[9999]">
            <div className="flex flex-col gap-4 w-full py-4 px-8 bg-[#FFF3EC]">
              <RouteLink
                to="/"
                className="text-base font-medium text-[#1E1E1E] font-montserrat"
              >
                Home
              </RouteLink>
              <RouteLink
                to="/"
                className="text-base font-medium text-[#1E1E1E] font-montserrat"
              >
                Advertisers
              </RouteLink>
              <div className="relative inline-block text-left">
                <div>
                  <button
                    ref={buttonMobileRef}
                    type="button"
                    onClick={toggleDropdownMobile}
                    className="navItem cursor-pointer flex items-center gap-1"
                  >
                    <span>Monitize</span>
                    <ChevronDownSVG classes="size-4 stroke-[#FF641A]" />
                  </button>
                </div>
                {isMobileDropdownOpen && (
                  <div
                    ref={dropdownMobileRef}
                    className="w-fit rounded-md bg-transparent transition ease-out duration-100 transform opacity-100 scale-100"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    <div className="py-1">
                      <button
                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-800 w-full text-left"
                        role="menuitem"
                      >
                        <span>Offerwall</span>
                      </button>
                      <button
                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-800 w-full text-left"
                        role="menuitem"
                      >
                        <span>SDK</span>
                      </button>
                      <button
                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-800 w-full text-left"
                        role="menuitem"
                      >
                        <span>API</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <RouteLink
                to="/"
                className="text-base font-medium text-[#1E1E1E] font-montserrat"
              >
                FAQ
              </RouteLink>
              <RouteLink
                to="/"
                className="text-base font-medium text-[#1E1E1E] font-montserrat"
              >
                Get Docs
              </RouteLink>
              
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="w-full flex items-center justify-center h-[45px] text-[#FF5300] border-[#FF5300] border-2 rounded-full capitalize"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => navigate("/signup")}
                className="w-full flex items-center justify-center h-[45px] text-[#FFF] border-[#FF5300] border-2 rounded-full capitalize bg-[#FF5300]"
              >
                Signup
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
