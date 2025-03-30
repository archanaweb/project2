import { useEffect, useRef } from "react";
import { useGetPlacementsQuery } from "../../services/publisher/placement";
import { setIsAppDropdownOpen, setSelectedApp } from "../../features/publisher/app-changer";
import { useDispatch, useSelector } from "react-redux";

const AppChanger = () => {
  const {data: placements, isLoading: isAppsLoading }= useGetPlacementsQuery();
  const {isAppDropdownOpen, selectedApp} = useSelector((store) => store.publisherAppChanger);

  const appDropdownRef = useRef(null);
  const dispatch = useDispatch();

  const handleAppChange = (appDetails) => {
    dispatch(setIsAppDropdownOpen(false));
    dispatch(setSelectedApp(appDetails));
  }

  const handleClickOutside = (event) => {
    if (appDropdownRef.current && !appDropdownRef.current.contains(event.target)) {
      dispatch(setIsAppDropdownOpen(false));
    }
  };

  useEffect(() => {
    if (isAppDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isAppDropdownOpen]);

  return (
    <div className="bg-white rounded-lg w-full p-3 flex items-center justify-end">
        <div className="relative">
          <div
            className="flex items-center gap-2 cursor-pointer max-sm:order-last relative"
            aria-controls="mobile-menu"
            aria-expanded="false"
            onClick={() => dispatch(setIsAppDropdownOpen(true))}
          >
            <p className="text-[#1F384C] text-sm font-normal mb-0">
              {selectedApp === null ? 'Global App' : selectedApp?.app_name}
            </p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className=""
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
            ref={appDropdownRef}
            className={`absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none transform transition-all duration-150 ease-out 
          ${
            isAppDropdownOpen
              ? "scale-100 opacity-100"
              : "scale-95 opacity-0 pointer-events-none"
          }`}
            role="menu"
            aria-orientation="vertical"
            aria-labelledby="user-menu-button"
          >
            <p
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
              role="menuitem"
              onClick={() => handleAppChange(null)}
            >
              Global App
            </p>
            {
              placements?.data.apps.map((item) => {
                return (
                  <p
                    key={item._id}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                    role="menuitem"
                    onClick={() => handleAppChange(item)}
                  >
                    {item.app_name ?? ''}
                  </p>
                )
              })
            }
          </div>
        </div>
      </div>
  )
}

export default AppChanger

