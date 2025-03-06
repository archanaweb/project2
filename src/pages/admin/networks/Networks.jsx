import Pagination from '../../../components/admin/Pagination';
import TableHeading from '../../../components/admin/TableHeading';
import SettingSVG from '../../../components/icons/SettingSVG';
import TableSearch from "../../../components/admin/TableSearch";
import NetworkSVG from "../../../components/icons/NetworkSVG";
import EyeSVG from "../../../components/icons/EyeSVG";
import { useEffect, useRef, useState } from 'react';
import EditSVG from '../../../components/icons/EditSVG';
import Button from '../../../components/admin/Button';
import PlusBoxSVG from '../../../components/icons/PlusBoxSVG';

const Networks = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const toggleDropdown = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
        <div className="flex justify-between items-center w-full">
          <TableHeading
            icon={<NetworkSVG />}
            iconClr="#1F384C"
            headingText="Networks Layout"
          />

          <div className="flex items-center gap-4">
            <TableSearch />

            <Button
              type="button"
              text="Offer Feed Settings"
              variant="blue"
              icon={<SettingSVG color="#FFFFFF" />}
            />
            <Button
              type="button"
              text="Add a Network"
              variant="dark"
              icon={<PlusBoxSVG color="#FFFFFF" />}
            />
          </div>
        </div>

        <div className="overflow-x-scroll mt-4">
          <table className="min-w-[550px] w-full">
            <thead>
              <tr>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left py-3 pr-3 font-semibold text-[14px] w-[100px]`}
                >
                  ID
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  NAME
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  OFFERS
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  LEADS
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  STATUS
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  HASH VARIABLES
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] p-3 font-semibold text-[14px] w-[220px]`}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium whitespace-nowrap">
                  1140647
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                  Animals and Coins
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                  12
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                  12
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                  Status
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                  SID
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium text-center">
                  <div
                    className="relative inline-block text-left"
                    ref={dropdownRef}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={toggleDropdown}
                        className="inline-flex justify-center h-8 w-8 items-center text-sm font-medium text-[#FF5300] bg-[#FFE4D7] rounded-full outline-none border-none"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="w-6 h-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                          />
                        </svg>
                      </button>
                    </div>
                    {isOpen && (
                      <div
                        className="absolute right-0 z-10 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none transition ease-out duration-100 transform opacity-100 scale-100"
                        role="menu"
                        aria-orientation="vertical"
                      >
                        <div className="py-1">
                          <button
                            className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                            role="menuitem"
                          >
                            <EyeSVG />
                            <span>View</span>
                          </button>
                          <button
                            className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                            role="menuitem"
                          >
                            <EditSVG />
                            <span>Edit</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <Pagination />
      </div>
  )
}

export default Networks