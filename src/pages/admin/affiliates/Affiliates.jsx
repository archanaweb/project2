import { useEffect, useRef, useState } from "react";
import Pagination from "../../../components/admin/Pagination";
import EditSVG from "../../../components/icons/EditSVG";
import TableHeading from "../../../components/admin/TableHeading";
import DeletedOffersSVG from "../../../components/icons/DeletedOffersSVG";
import TableSearch from "../../../components/admin/TableSearch";
import Button from "../../../components/admin/Button";
import AffiliatesSVG from "../../../components/icons/AffiliatesSVG";
import EyeSVG from "../../../components/icons/EyeSVG";
import DeleteSVG from "../../../components/icons/DeleteSVG";
import BlockSVG from "../../../components/icons/BlockSVG";
import UserSVG from "../../../components/icons/UserSVG";
import RankSVG from "../../../components/icons/RankSVG";

const statuses = ["All", "Active", "Inactive", "Banned"];

const Affiliates = () => {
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
          icon={<AffiliatesSVG />}
          iconClr="#BE7CEC"
          headingText="Affiliates"
        />

        <div className="flex items-center gap-4">
          <TableSearch />
          <select
              name="status"
              id="status"
              className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-[120px] h-[35px] rounded-full px-4"
            >
              {statuses.map((item) => {
                return (
                  <option key={item} value={item}>
                    {item}
                  </option>
                );
              })}
            </select>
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
                <input type="checkbox" />
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px] w-[100px]`}
              >
                UID
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
              >
                EMAIL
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
                DATE JOINED
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] p-3 font-semibold text-[14px] w-[220px]`}
              >
                ACTIONS
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium whitespace-nowrap">
                <input type="checkbox" name="" id="" />
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
              1797
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
              candy960909@gmail.com (unverified)
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
              Inactive
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
              01-Dec-2024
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
                          <EyeSVG classes='size-5 text-[#aeaeae] ' />
                          <span>View</span>
                        </button>
                        <button
                          className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                          role="menuitem"
                        >
                          <DeleteSVG />
                          <span>Delete</span>
                        </button>
                        <button
                          className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                          role="menuitem"
                        >
                          {/* <DeleteSVG /> */}
                          <span>Transactions</span>
                        </button>
                        <button
                          className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                          role="menuitem"
                        >
                          {/* <DeleteSVG /> */}
                          <span>Publisher Credit</span>
                        </button>
                        <button
                          className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                          role="menuitem"
                        >
                          <BlockSVG />
                          <span>Ban</span>
                        </button>
                        <button
                          className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                          role="menuitem"
                        >
                          <UserSVG />
                          <span>Access Account</span>
                        </button>
                        <button
                          className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                          role="menuitem"
                        >
                          <RankSVG color="#aeaeae" />
                          <span>Clicks/Leads</span>
                        </button>
                        <button
                          className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                          role="menuitem"
                        >
                          {/* <RankSVG /> */}
                          <span>Download</span>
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

      <div className="flex items-center gap-4">
        <Button type="button" text="Delete" variant="danger" />
        <Pagination />
      </div>
    </div>
  );
};

export default Affiliates;
