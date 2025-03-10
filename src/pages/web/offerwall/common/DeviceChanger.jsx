import AppleSVG from "../../../../components/icons/AppleSVG";
import AndroidSVG from "../../../../components/icons/AndroidSVG";
import useMediaQuery from "../../../../hooks/use-media-query";
import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setOS } from "../../../../features/web/offerwallSlice";
import ChromeSVG from "../../../../components/icons/ChromeSVG";
import useDeviceType from "../../../../hooks/use-device-type";

const DeviceChanger = ({setPage}) => {
  const media900px = useMediaQuery("(max-width: 900px)");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const dispatch = useDispatch();
  const {os} = useSelector((store) => store.offerwall);

  const userDevice = useDeviceType();

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // Close dropdown on outside click
  useEffect(() => {
    if(userDevice){
      if(userDevice === 'iPad' || userDevice === 'iPhone' || userDevice === 'Mac'){
        handleDeviceChange('IOS');
      } else if (userDevice === 'Android'){
        handleDeviceChange('Android');
      } else {
        handleDeviceChange(userDevice);
      }
    }
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    window.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, [userDevice]);

  const handleDeviceChange = (type) => {
    console.log('type: ', type);
    setPage(1);
    setIsOpen(false);
    dispatch(setOS(type));
  }

  return media900px ? (
    <div className="flex justify-end mb-4">
      <div className="flex items-center gap-4">
        <span className="rounded-lg bg-white text-[#FF641A] p-2 shadow-md" onClick={() => handleDeviceChange('All')}>
          <ChromeSVG />
        </span>
        <span className="rounded-lg bg-white text-[#FF641A] p-2 shadow-md" onClick={() => handleDeviceChange('IOS')}>
          <AppleSVG />
        </span>
        <span className="rounded-lg bg-white text-[#FF641A] p-2 shadow-md" onClick={() => handleDeviceChange('Android')}>
          <AndroidSVG />
        </span>
      </div>
    </div>
  ) : (
    <div className="absolute right-4 top-4" ref={dropdownRef}>
      <div className="relative inline-block text-left">
        <div>
          <button
            type="button"
            className="inline-flex w-full min-w-[110px] justify-between gap-x-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-[0px_4px_9px_0px_#0000000F]"
            id="menu-button"
            aria-expanded={isOpen}
            aria-haspopup="true"
            onClick={toggleDropdown}
          >
            {os == 'IOS' ? 'Apple' : os}
            <svg
              className="-mr-1 h-5 w-5 text-gray-400"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>

        {isOpen && (
          <div
            className={`absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none transition ease-out duration-100 transform ${
              isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
            role="menu"
            aria-orientation="vertical"
            aria-labelledby="menu-button"
            tabIndex="-1"
          >
            <div className="py-1" role="none">
              <p
                className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 cursor-pointer"
                role="menuitem"
                tabIndex="-1"
                id="menu-item-0"
                onClick={() => handleDeviceChange('All')}
              >
                <ChromeSVG />
                <span>All</span>
              </p>
              <p
                className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 cursor-pointer"
                role="menuitem"
                tabIndex="-1"
                id="menu-item-0"
                onClick={() => handleDeviceChange('IOS')}
              >
                <AppleSVG />
                <span>Apple</span>
              </p>
              <p
                className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 cursor-pointer"
                role="menuitem"
                tabIndex="-1"
                id="menu-item-1"
                onClick={() => handleDeviceChange('Android')}
              >
                <AndroidSVG />
                <span>Android</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeviceChanger;
