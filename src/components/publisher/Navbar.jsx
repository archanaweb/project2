import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../features/publisher/user-detail";

const Navbar = (props) => {
  const { pageTitle } = useSelector((store) => store.publisherCommon);
  const { userData } = useSelector((store) => store.publisherUserData);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // -----------------------------------------------------
  const { handleSidebar } = props;
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  }

  const handleLogout = () => {
    dispatch(logout());

    navigate('/login');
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

  return (
    <div className="relative flex items-center justify-between p-[15px_0] max-lg:bg-white max-lg:px-4 max-sm:justify-end max-sm:p-[10px_0]">
      <button
        type="button"
        className="absolute left-[-30px] max-lg:left-[12px] top-[20px] bg-[#FFEAE0] w-[25px] h-[25px] rounded-full flex items-center justify-center border-0 outline-0"
        onClick={() => handleSidebar()}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="7"
          height="11"
          viewBox="0 0 7 11"
          fill="none"
        >
          <path
            d="M1.00032 1.33252L5.16699 5.49919L1.00032 9.66585"
            stroke="#FF5300"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div className="sm:hidden block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <img src="./publisher/logo-small.png" alt="" />
      </div>

      <h3 className="text-[24px] font-medium text-[#1E1E1E] max-lg:pl-8 max-sm:hidden">
        {pageTitle}
      </h3>

      <div className="flex gap-6 max-md:gap-3 items-center">
        <div className="relative">
          <div
            className="flex items-center gap-2 cursor-pointer max-sm:order-last relative"
            aria-controls="mobile-menu"
            aria-expanded="false"
            onClick={toggleMenu}
          >
            <div className="h-[40px] w-[40px] bg-[#213a4e] flex items-center justify-center rounded-full overflow-hidden relative max-sm:w-[35px] max-sm:h-[35px]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="32"
                viewBox="0 0 30 32"
                fill="none"
                className="absolute -bottom-1"
              >
                <circle cx="15" cy="6" r="6" fill="#FF5300" />
                <circle cx="15" cy="29" r="15" fill="#FF5300" />
              </svg>
            </div>
            <p className="text-[#1F384C] text-sm font-normal mb-0 max-sm:hidden">
              {userData.user?.firstname + " " + userData.user?.lastname}
            </p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="ml-4 max-sm:hidden"
              width="10"
              height="8"
              viewBox="0 0 10 8"
              fill="none"
            >
              <path
                d="M5.00003 7.09424L10.0084 2.08591L8.83086 0.906738L5.00003 4.74007L1.17003 0.906738L-0.00830078 2.08507L5.00003 7.09424Z"
                fill="#1F384C"
              />
            </svg>
          </div>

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
            <Link 
              to={'/account'}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              role="menuitem"
            >
              Profile
            </Link>
            <p
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              role="menuitem"
              onClick={handleLogout}
            >
              Sign out
            </p>
          </div>
        </div>

        <div className="relative cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="21"
            height="26"
            viewBox="0 0 21 26"
            fill="none"
            className="max-sm:h-[17px] max-sm:w-[20px]"
          >
            <path
              d="M10.0571 25.5716C8.66932 25.5648 7.54401 24.4451 7.53028 23.0573H12.5589C12.5615 23.3934 12.4974 23.7267 12.3703 24.0379C12.0405 24.7946 11.3668 25.3466 10.56 25.5213H10.5537H10.5349H10.5122H10.5009C10.3549 25.5517 10.2063 25.5685 10.0571 25.5716ZM20.1143 21.8001H0V19.2859L2.51429 18.0287V11.1144C2.44806 9.34074 2.8486 7.58075 3.67589 6.01043C4.49936 4.55404 5.90693 3.51987 7.54286 3.16928V0.428711H12.5714V3.16928C15.8136 3.94117 17.6 6.7622 17.6 11.1144V18.0287L20.1143 19.2859V21.8001Z"
              fill="#B0C3CC"
            />
          </svg>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="absolute -top-[4px] -right-[4px]"
            width="13"
            height="13"
            viewBox="0 0 13 13"
            fill="none"
          >
            <circle
              cx="6.28557"
              cy="6.143"
              r="5.31429"
              fill="#FF5300"
              stroke="#F9FAFB"
              strokeWidth="1.2"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
