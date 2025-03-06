import { Link, useLocation, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import sidebarLinks from "../../constents/get-publisher-sidebar-links";
import { useDispatch, useSelector } from "react-redux";
import { setPageTitle } from "../../features/publisher/commonSlice";

const Sidebar = (props) => {
  const { isSidebarSmall, isMobileSidebar } = useSelector((store) => store.publisherCommon);
  const dispatch = useDispatch();

  // -----------------------------------------------------
  const {handleSidebar} = props


  const location = useLocation();
  const navigate = useNavigate();
  const [activeLink, setActiveLink] = useState("");
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    setActiveLink(location.pathname);
  }, [location]);

  const toggleDropdown = (id) => {
    setOpenDropdown(openDropdown === id ? null : id);
  };

  const handleReportLink = (tab) => {
    localStorage.setItem('report-tab', tab);
    dispatch(setPageTitle('Reports'));
    navigate('/reports');
  };

  return (
    <div
      className={`bg-white box-shadow-[0px_0px_60px_0px_#EEEEEE80] p-2 min-h-screen fixed w-[300px] top-0 left-0 transition-all ${
        isSidebarSmall ? "w-[80px]" : "w-[300px]"
      } max-lg:fixed max-lg:top-0 max-lg:z-10 ${
        isMobileSidebar ? "max-lg:left-0" : "max-lg:left-[-300px]"
      } max-h-full overflow-y-scroll`}
    >
      <div
        className={`flex items-center justify-center pt-2 pb-4 ${
          isSidebarSmall ? "border-b-2 border-[#000000] border-opacity-20" : ""
        } relative`}
      >
        <span
          className={`px-4 border border-gray-200 hover:bg-gray-200 h-8 w-8 items-center justify-center rounded-full absolute right-0 top-0 shadow-sm lg:hidden flex`}
          onClick={() => {
            isMobileSidebar && handleSidebar();
          }}
        >
          X
        </span>
        <img
          src="/publisher/sidebar-logo.png"
          alt="publisher_sidebar_logo"
          className="min-h-10"
        />
      </div>

      <div
        className={`flex flex-col py-4 gap-2 ${
          isSidebarSmall ? "items-center" : ""
        }`}
      >
        {sidebarLinks.map((item) => {
          const isActive = activeLink === item.route;
          const iconColor = isActive ? "#FF5300" : "#aeaeae";

          return item.isMenu ? (
            <div key={item.id + "-" + item.title} className="relative">
              <button
                type="button"
                className={`flex gap-4 items-center outline-0 border-0 text-[16px] font-medium ${
                  isSidebarSmall
                    ? "w-[35px] justify-center h-[35px]"
                    : "w-full p-[10px_10px_10px_20px] h-[45px] justify-between"
                } ${isActive ? "bg-[#FFEAE0] rounded-md text-[#FF5300]" : ""}`}
                onClick={() => toggleDropdown(item.id)} // Toggle dropdown on click
              >
                <div className={`flex items-center gap-4`}>
                  {React.cloneElement(item.icon, { color: iconColor })}
                  {!isSidebarSmall && <span>{item.title}</span>}
                </div>
                {
                  !isSidebarSmall && <svg
                    className={`w-6 h-6 transition-transform ${
                      openDropdown === item.id ? "rotate-180" : ""
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                }
              </button>
              {/* Conditionally render the dropdown with animation */}
              <ul
                className={`overflow-hidden transition-all duration-300 ${
                  openDropdown === item.id
                    ? "max-h-screen opacity-100"
                    : "max-h-0 opacity-0 w-0"
                } ${
                  isSidebarSmall
                    ? "absolute left-0 top-full w-[200px] hidden bg-white border border-gray-200 rounded-lg shadow-lg"
                    : ""
                }`}
              >
                {
                  item.subMenuLinks.map((subLink) => (
                    <li key={`reports-${subLink.tab}`} onClick={() => handleReportLink(subLink.tab)} className="cursor-pointer">
                      <p
                        className="flex items-center w-full p-2 text-[14px] font-normal text-gray-900 transition duration-75 rounded-lg group hover:bg-[#FFEAE0] hover:text-[#FF5300] pl-11"
                      >
                        {subLink.title} Reports
                      </p>
                    </li>
                  ))
                }
              </ul>
            </div>
          ) : (
            <Link
              key={item.id + "-" + item.title}
              to={item.route}
              className={`flex gap-4 items-center text-[16px] font-medium ${
                isSidebarSmall
                  ? "w-[35px] justify-center h-[35px]"
                  : "w-full p-[10px_10px_10px_20px] h-[45px]"
              } ${isActive ? "bg-[#FFEAE0] rounded-md text-[#FF5300]" : ""}`}
              onClick={() => {
                if (isMobileSidebar) handleSidebar();
                dispatch(setPageTitle(item.title));
              }}
            >
              {React.cloneElement(item.icon, { color: iconColor })}
              {!isSidebarSmall && <span>{item.title}</span>}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
