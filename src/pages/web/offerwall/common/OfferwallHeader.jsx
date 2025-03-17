import { useEffect, useRef, useState } from "react";
import CloseSVG from "../../../../components/icons/CloseSVG";
import { useDispatch } from "react-redux";
import { handleDemographyModal } from "../../../../features/web/offerwallSlice";
import offerwallLinks from "../../../../constents/offerwall-links";
import { Link, useSearchParams } from "react-router-dom";
import { useGetOfferwallStatsMutation } from "../../../../services/web/offerwall";
import { toast } from "react-toastify";

const OfferwallHeader = () => {
  const [getOfferwallStats, {isLoading: isOfferwallStatLoading}] = useGetOfferwallStatsMutation();
  const dispatch = useDispatch();
  // ------------------------------------

  const [searchParams] = useSearchParams();

  const pubId = searchParams.get("pubId");
  const appId = searchParams.get("appId");
  const sid = searchParams.get("SID");

  const [offerwallStats, setOfferwallStats] = useState({});
  const [isSidebar, setIsSidebar] = useState(false);
  const handleSidebar = () => {
    setIsSidebar(!isSidebar);
  };

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  }

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const fetchOfferwallStats = async() => {
    try {
      const response = await getOfferwallStats({
        uid : pubId ?? '',
        sid : sid ?? ''
    }).unwrap(); 

    console.log('response: ', response);
    setOfferwallStats(response);
    } catch (error) {
      console.log('Error: ', error.message);
      toast.error(error.message);
    }
  }

  useEffect(() => {
    fetchOfferwallStats();
  }, [])


  return (
    <div className="bg-[#FFF3EC]">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between py-3 px-4 relative">
        <button type="button" onClick={handleSidebar}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 22"
            fill="none"
            className="size-6"
          >
            <path
              d="M0 1.56357C0 0.699286 0.700857 0 1.56357 0H14.1507C14.5654 1.23586e-08 14.9631 0.164733 15.2563 0.457959C15.5496 0.751186 15.7143 1.14889 15.7143 1.56357C15.7143 1.97826 15.5496 2.37596 15.2563 2.66918C14.9631 2.96241 14.5654 3.12714 14.1507 3.12714H1.56357C1.14889 3.12714 0.751186 2.96241 0.45796 2.66918C0.164733 2.37596 0 1.97826 0 1.56357ZM0 11C0 10.1357 0.700857 9.43643 1.56357 9.43643H29.865C30.2797 9.43643 30.6774 9.60116 30.9706 9.89439C31.2638 10.1876 31.4286 10.5853 31.4286 11C31.4286 11.4147 31.2638 11.8124 30.9706 12.1056C30.6774 12.3988 30.2797 12.5636 29.865 12.5636H1.56357C1.14889 12.5636 0.751186 12.3988 0.45796 12.1056C0.164733 11.8124 0 11.4147 0 11ZM1.56357 18.8729C1.14889 18.8729 0.751186 19.0376 0.45796 19.3308C0.164733 19.624 0 20.0217 0 20.4364C0 20.8511 0.164733 21.2488 0.45796 21.542C0.751186 21.8353 1.14889 22 1.56357 22H20.4364C20.8511 22 21.2488 21.8353 21.542 21.542C21.8353 21.2488 22 20.8511 22 20.4364C22 20.0217 21.8353 19.624 21.542 19.3308C21.2488 19.0376 20.8511 18.8729 20.4364 18.8729H1.56357Z"
              fill="#FF5300"
            />
          </svg>
        </button>

        <div className="md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
          <img
            src="/opinionuniverse.png"
            alt=""
            className="max-w-[200px] max-sm:max-w-[170px]"
          />
        </div>

        <div className="flex items-center gap-8">
          <button
            type="button"
            className="bg-[#FF641A] h-[45px] rounded-full min-w-[154px] text-white  text-[15px] font-medium border-0 outline-0 offerwall_btn_shadow max-md:hidden"
            onClick={() => dispatch(handleDemographyModal())}
          >
            Demography
          </button>

          <div className="relative">
            <button
              type="button"
              className="flex items-center gap-4 max-md:gap-1"
              onClick={toggleMenu}
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="bg-[#FF641A] h-[45px] w-[45px] max-sm:w-[35px] max-sm:h-[35px] rounded-full flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="20"
                  viewBox="0 0 16 20"
                  fill="none"
                >
                  <path
                    d="M8 13.1739C12.3386 13.1739 16 13.8789 16 16.599C16 19.32 12.3146 20 8 20C3.66237 20 0 19.295 0 16.575C0 13.8539 3.68538 13.1739 8 13.1739ZM8 0C10.9391 0 13.294 2.35402 13.294 5.29105C13.294 8.22808 10.9391 10.5831 8 10.5831C5.0619 10.5831 2.70601 8.22808 2.70601 5.29105C2.70601 2.35402 5.0619 0 8 0Z"
                    fill="white"
                  />
                </svg>
              </span>
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="11"
                  height="7"
                  viewBox="0 0 11 7"
                  fill="none"
                >
                  <path
                    d="M10 1L5.5 5.5L1 1"
                    stroke="#FF641A"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>

            <div
              ref={dropdownRef}
              className={`absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none transform transition-all duration-150 ease-out 
            ${
              isOpen
                ? "scale-100 opacity-100"
                : "scale-95 opacity-0 pointer-events-none"
            }`}
              role="menu"
              aria-orientation="vertical"
              aria-labelledby="user-menu-button"
            >
              <p
                className="block px-4 py-2 text-sm text-gray-700 "
                role="menuitem"
              >
                Completed Leads: {offerwallStats.data[0]?.Completed_leads ?? 0}
              </p>
              <p
                className="block px-4 py-2 text-sm text-gray-700 "
                role="menuitem"
              >
                Reversed Leads: {offerwallStats.data[0]?.Reversed_leads ?? 0}
              </p>
              <p
                className="block px-4 py-2 text-sm text-gray-700 "
                role="menuitem"
              >
                Total Score: {offerwallStats.data[0]?.Total_score ?? 0}%
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* sidebar */}

      <div
        className={`w-[300px] bg-white fixed ${
          isSidebar ? "left-0 shadow-lg" : "-left-[350px]"
        } top-0 transition-all h-full z-10 overflow-y-scroll duration-[500ms]`}
      >
        <div className={`${isSidebar ? '' : 'hidden'} fixed top-0 left-0 w-full h-full backdrop-sepia-0 bg-white/50 backdrop-blur -z-10`} onClick={handleSidebar}></div>
        <div className="flex justify-end p-4">
          <button
            type="button"
            className="flex items-center justify-center text-black h-10 w-10 rounded-full hover:bg-gray-100"
            onClick={handleSidebar}
          >
            <CloseSVG />
          </button>
        </div>
        <div className="p-[1rem_2rem] offerwall_siderbar">
          {
            offerwallLinks.map((item) => {
              return (
                <Link to={item.link} key={item.title} className={`p-[20px_0] m-[10px_0] text-[15px] font-semibold flex items-center border-b`} onClick={handleSidebar}>
                  <span>
                    {item.icon}
                  </span>
                  <span className="ml-[20px]">{item.title != 'Score' ? item.title : sid }</span>
                </Link>
              )
            })
          }
          <div className={`p-[20px_0] m-[10px_0] text-[15px] font-semibold flex items-center`} onClick={handleSidebar}>
            <button
              type="button"
              className="bg-[#FF641A] h-[45px] rounded-full min-w-[154px] text-white  text-[15px] font-medium border-0 outline-0 offerwall_btn_shadow md:hidden"
              onClick={() => dispatch(handleDemographyModal())}
            >
              Demography
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferwallHeader;
