import { Link as RouteLink } from "react-router-dom";
import logoImage from "../../assets/images/opinionuniverse_logo.png";
import { Link } from "react-scroll";

const Footer = (props) => {
  const { isHomePage } = props;
  return (
    <div className="w-full flex justify-center items-start min-h-[320px] bg-transparent">
      <div className="w-[95%] max-w-[1440px] mx-auto min-h-[270px] max-h-max bg-[#001665] border-2 border-[#001665] rounded-2xl p-8 flex flex-col gap-12 items-center">
        <div className="flex items-center gap-4 flex-wrap justify-between w-full py-8 px-2">
          <div className="flex flex-col lg:w-[60%] max-lg:w-full gap-8">
            {isHomePage ? (
              <Link
                to="home"
                smooth={true}
                offset={-100}
                duration={500}
                className="text-white text-[1rem] max-lg:text-center cursor-pointer"
              >
                <img
                  src={logoImage}
                  alt="Opinion Universe"
                  className="w-auto h-14"
                />
              </Link>
            ) : (
              <RouteLink
                to="/"
                className="text-white text-[1rem] max-lg:text-center cursor-pointer"
              >
                <img
                  src={logoImage}
                  alt="Opinion Universe"
                  className="w-auto h-14"
                />
              </RouteLink>
            )}
            <p className="text-white text-[13px] max-lg:text-center">
              Opinion Universe is the Perfect and Most Rewarding way to Monetize
              your User Base. We are constantly enhancing our solutions to
              provide the best experience and opportunities to earn more revenue
              for our publishers. We offer various advertising verticals such as
              CPA, CPL, CPI, CPS, CPC, APPS, Surveys, etc.
            </p>
          </div>

          <div className="flex max-lg:flex-wrap gap-4 lg:w-[35%] max-lg:w-full justify-between">
            <div className="flex flex-col gap-4 lg:w-full max-lg:w-full">
              {isHomePage ? (
                <Link
                  to="home"
                  smooth={true}
                  offset={-100}
                  duration={500}
                  className="text-white text-[1rem] max-lg:text-center cursor-pointer"
                >
                  Home
                </Link>
              ) : (
                <RouteLink
                  to="/"
                  className="text-white text-[1rem] max-lg:text-center cursor-pointer"
                >
                  Home
                </RouteLink>
              )}
              <RouteLink
                className="text-white text-[1rem] max-lg:text-center cursor-pointer"
                to="/contact-us"
              >
                Contact Us
              </RouteLink>
              <RouteLink
                className="text-white text-[1rem] max-lg:text-center cursor-pointer"
                to="/developer-docs"
              >
                Get Docs
              </RouteLink>
            </div>
            <div className="flex flex-col gap-4 lg:w-full max-lg:w-full">
              {isHomePage ? (
                <Link
                  to="advertisers"
                  smooth={true}
                  offset={50}
                  duration={500}
                  className="text-white text-[1rem] max-lg:text-center cursor-pointer"
                >
                  Advertisers
                </Link>
              ) : (
                <RouteLink
                  to="/"
                  className="text-white text-[1rem] max-lg:text-center cursor-pointer"
                >
                  Advertisers
                </RouteLink>
              )}
              <RouteLink
                className="text-white text-[1rem] max-lg:text-center cursor-pointer"
                to="/privacy"
              >
                Privacy Policy
              </RouteLink>
              <RouteLink
                className="text-white text-[1rem] max-lg:text-center cursor-pointer"
                to="/terms"
              >
                Term &amp; Condition
              </RouteLink>
              <RouteLink
                className="text-white text-[1rem] max-lg:text-center cursor-pointer"
                to="/offerwall"
              >
                Offerwall
              </RouteLink>
              <RouteLink
                className="text-white text-[1rem] max-lg:text-center cursor-pointer"
                to="/admin"
              >
                Admin
              </RouteLink>
            </div>
          </div>
        </div>

        <p className="text-white text-[1rem] text-center">
          Copyright © 2023 OTMR Survey (OPC) PVT LTD. All Rights Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
