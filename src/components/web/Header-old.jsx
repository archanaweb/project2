import { useState } from "react";
import logoImage from "../../assets/images/opinionuniverse_logo.png";
import { useNavigate, Link as RouteLink } from "react-router-dom";
import useMediaQuery from "../../hooks/use-media-query";
import { Link } from "react-scroll";

const Header = (props) => {
  const { isHomePage } = props;
  const [isMobile, setIsMobile] = useState(false);
  const query = useMediaQuery("(max-width: 1200px)");
  const navigate = useNavigate();

  return (
    <div className="border-0 sticky top-0 z-[9999] bg-transparent">
      {/* Main Div */}
      <div
        className="backdrop-blur-[48px] absolute inset-0 z-10"
        style={{ backgroundColor: "#FFFFFF40" }}
      ></div>
      <div
        className="absolute h-[70px] w-[70px] border border-transparent rounded-full -left-[20px] -top-[40px]"
        style={{ backgroundColor: "#ff530060" }}
      ></div>
      <div className="flex items-center justify-between max-w-[100%] mx-auto py-[2rem] px-[5rem] max-md:px-4">
        <div className="z-10">
          <img src={logoImage} className="h-14 min-w-[200px]" />
        </div>

        {query ? (
          <button
            className="z-10 w-full flex justify-end"
            onClick={() => setIsMobile(!isMobile)}
          >
            {isMobile ? (
              <svg
                className={`block h-8 w-8`}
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
                className={`block h-8 w-8`}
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
          <div className={`flex z-10 gap-[1rem] items-center`}>
            <div className="flex gap-[1rem]">
              {isHomePage ? (
                <Link
                  to="home"
                  smooth={true}
                  offset={-100}
                  duration={500}
                  className={`navItem cursor-pointer relative ${
                    location.pathname === "/"
                      ? "after:content-[' '] after:h-1 after:w-5 after:bg-[#FF5300] after:block"
                      : ""
                  }`}
                >
                  Home
                </Link>
              ) : (
                <RouteLink to="/" className={`navItem cursor-pointer relative ${
                    location.pathname === "/"
                      ? "after:content-[' '] after:h-1 after:w-5 after:bg-[#FF5300] after:block"
                      : ""
                  }`}>
                  Home
                </RouteLink>
              )}
              {isHomePage ? (
                <Link
                  to="advertisers"
                  smooth={true}
                  offset={50}
                  duration={500}
                  className={`navItem cursor-pointer relative ${
                    location.pathname === "/advertiser"
                      ? "after:content-[' '] after:h-1 after:w-5 after:bg-[#FF5300] after:block"
                      : ""
                  }`}
                >
                  Advertisers
                </Link>
              ) : (
                <RouteLink to="/" className={`navItem cursor-pointer relative ${
                    location.pathname === "/advertiser"
                      ? "after:content-[' '] after:h-1 after:w-5 after:bg-[#FF5300] after:block"
                      : ""
                  }`}>
                  Advertisers
                </RouteLink>
              )}
              {isHomePage ? (
                <Link
                  to="publishers"
                  smooth={true}
                  offset={50}
                  duration={500}
                  className={`navItem cursor-pointer relative ${
                    location.pathname === "/publisher"
                      ? "after:content-[' '] after:h-1 after:w-5 after:bg-[#FF5300] after:block"
                      : ""
                  }`}
                >
                  Publishers
                </Link>
              ) : (
                <RouteLink to="/" className={`navItem cursor-pointer relative ${
                    location.pathname === "/publisher"
                      ? "after:content-[' '] after:h-1 after:w-5 after:bg-[#FF5300] after:block"
                      : ""
                  }`}>
                  Publishers
                </RouteLink>
              )}
              {isHomePage ? (
                <Link
                  to="about-us"
                  smooth={true}
                  offset={50}
                  duration={500}
                  className={`navItem cursor-pointer relative ${
                    location.pathname === "/about-us"
                      ? "after:content-[' '] after:h-1 after:w-5 after:bg-[#FF5300] after:block"
                      : ""
                  }`}
                >
                  About Us
                </Link>
              ) : (
                <RouteLink to={"/"} className={`navItem cursor-pointer relative ${
                    location.pathname === "/about-us"
                      ? "after:content-[' '] after:h-1 after:w-5 after:bg-[#FF5300] after:block"
                      : ""
                  }`}>
                  About Us
                </RouteLink>
              )}
              <RouteLink className="navItem" to="/contact-us">
                Contact Us
              </RouteLink>
              <RouteLink className="navItem" to="/developer-docs">
                Get Docs
              </RouteLink>
            </div>
            <div className="btnNavDiv">
              <RouteLink to={"/login"} className="btn login">
                Login
              </RouteLink>
              <RouteLink to={"/signup"} className="btn reg">
                Signup
              </RouteLink>
            </div>
          </div>
        )}

        {isMobile ? (
          <div className="flex flex-col h-max top-[120px] w-full fixed right-0 bg-white z-[9999]">
            <div className="flex flex-col gap-4 w-full py-4 px-8 bg-[#FFF3EC]">
              <RouteLink
                to="/"
                smooth={true}
                offset={-100}
                duration={500}
                className="text-base font-medium text-[#1E1E1E] font-montserrat"
              >
                Home
              </RouteLink>
              <RouteLink
                to="advertisers"
                smooth={true}
                offset={-100}
                duration={500}
                className="text-base font-medium text-[#1E1E1E] font-montserrat"
              >
                Advertiser
              </RouteLink>
              <RouteLink
                to="publishers"
                smooth={true}
                offset={-100}
                duration={500}
                className="text-base font-medium text-[#1E1E1E] font-montserrat"
              >
                Publisher
              </RouteLink>
              <RouteLink
                to="aboutus"
                smooth={true}
                offset={-100}
                duration={500}
                className="text-base font-medium text-[#1E1E1E] font-montserrat"
              >
                About Us
              </RouteLink>
              <RouteLink
                to={"/contact-us"}
                className="text-base font-medium text-[#1E1E1E] font-montserrat"
              >
                Contact Us
              </RouteLink>
              <RouteLink
                to={"/developer-docs"}
                className="text-base font-medium text-[#1E1E1E] font-montserrat"
              >
                Get Docs
              </RouteLink>
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="w-full flex items-center justify-center h-[45px] text-[#FF5300] border-[#FF5300] border-2 rounded-full capitalize"
              >
                login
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
        ) : null}
      </div>
    </div>
  );
};

export default Header;
