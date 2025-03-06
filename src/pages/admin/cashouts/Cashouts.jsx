import { DateRangePicker } from "react-date-range";
import Button from "../../../components/admin/Button";
import TableHeading from "../../../components/admin/TableHeading";
import TableSearch from "../../../components/admin/TableSearch";
import NetworkSVG from "../../../components/icons/NetworkSVG";
import OfferSVG from "../../../components/icons/OfferSVG";
import PlusBoxSVG from "../../../components/icons/PlusBoxSVG";
import moment from "moment";
import { useState } from "react";
import Pagination from "../../../components/admin/Pagination";
import { useRef } from "react";
import { useEffect } from "react";
import EditSVG from "../../../components/icons/EditSVG";
import BlockSVG from "../../../components/icons/BlockSVG";
import DeviceIcon from "../../publisher/offers/DeviceIcon";
import DollarCirlceSVG from "../../../components/icons/DollarCirlceSVG";
import EyeSVG from "../../../components/icons/EyeSVG";
import DeleteSVG from "../../../components/icons/DeleteSVG";

const fetcherList = [
  {
    id: 1,
    title: "Fetch Offers From Ayet Studios",
  },
  {
    id: 2,
    title: "Fetch Offers From Adsgatemedia",
  },
  {
    id: 3,
    title: "Fetch Offers From Adscendmedia",
  },
  {
    id: 4,
    title: "Fetch Offers From Adworkmedia",
  },
  {
    id: 5,
    title: "Fetch Offers From CPALead",
  },
  {
    id: 6,
    title: "Fetch Offers From CPAGrip",
  },
];

const filterBy = ["All", "Pending", "Complete", "Locked", "Denied"];

const Cashouts = () => {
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
    <div className="w-full">
      <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
        <div className="flex justify-between items-center w-full">
          <TableHeading
            icon={""}
            iconClr="#00F890"
            headingText="Pay Users By Paypal MassPay Now"
          />
        </div>

        <div className="flex items-center justify-between mt-4 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4 ">
              <input
                type="radio"
                name="payment_cycle"
                id="weekly"
                className="rounded-[50%]"
              />
              <label
                htmlFor="weekly"
                className="text-sm text-[#000000] font-medium"
              >
                Weekly
              </label>
            </div>
            <div className="flex items-center gap-4 ">
              <input
                type="radio"
                name="payment_cycle"
                id="net15"
                className="rounded-[50%]"
              />
              <label
                htmlFor="net15"
                className="text-sm text-[#000000] font-medium"
              >
                Net15
              </label>
            </div>
            <div className="flex items-center gap-4 ">
              <input
                type="radio"
                name="payment_cycle"
                id="net30"
                className="rounded-[50%]"
              />
              <label
                htmlFor="net30"
                className="text-sm text-[#000000] font-medium"
              >
                Net30
              </label>
            </div>
            <div className="flex items-center gap-4 ">
              <input
                type="radio"
                name="payment_cycle"
                id="net45"
                className="rounded-[50%]"
              />
              <label
                htmlFor="net45"
                className="text-sm text-[#000000] font-medium"
              >
                Net45
              </label>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button type="button" text="Process PayPal Masspay payments" />
          </div>
        </div>
      </div>

      <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
        <div className="flex justify-between items-center w-full">
          <TableHeading
            icon={<DollarCirlceSVG />}
            iconClr="#6BCDFE"
            headingText="Cashouts"
          />

          <div className="flex items-center gap-4">
            <TableSearch />

            <select
              name="fetcher"
              id="fetcher"
              className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] h-[35px] rounded-full px-4"
            >
              {filterBy.map((item) => {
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
                  className={`border-b border-[#ECECEC] text-left py-3 pr-3 font-semibold text-[14px] w-[100px] `}
                >
                  <input type="checkbox" name="" id="" />
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px] w-[100px]`}
                >
                  ID
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  DATE
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  USER
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  AMOUNT
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  METHOD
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
                  PIRORITY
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
                  <input type="checkbox" name="" id="" />
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                255
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                01 Dec, 2024	
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                anandsmart368@gmail.com
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                511.07
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                PayPal
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                Pending
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                weekly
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
                            <EyeSVG classes={'size-5'} />
                            <span>View</span>
                          </button>
                          <button
                            className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                            role="menuitem"
                          >
                            {/* <BlockSVG /> */}
                            <span>Download PDF</span>
                          </button>
                          <button
                            className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                            role="menuitem"
                          >
                            <DeleteSVG />
                            <span>Delete</span>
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
        <div className="flex items-center gap-4">
            <Button type="button" variant="danger" text="Delete" />
            <Button type="button" variant="primary" text="Complete Cashouts" />
        </div>
      </div>
    </div>
  );
};

export default Cashouts;
