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

const filterBy = ["Name", "Campaign ID", "Network", "Country", "Category"];

const Offers = () => {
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
  const [show, setShow] = useState(false);
  const [range, setRange] = useState({
    startDate: new Date("2024-10-01"),
    endDate: new Date("2024-10-30"),
    key: "selection",
  });

  const handleSelect = (ranges) => {
    const selectedRange = ranges.selection;
    setRange(selectedRange);

    if (
      moment(selectedRange.startDate).format("MM/DD/YYYY") !==
      moment(selectedRange.endDate).format("MM/DD/YYYY")
    ) {
      setShow(false);
    }
  };
  return (
    <div className="w-full">
      <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
        <div className="flex justify-between items-center w-full">
          <TableHeading
            icon={""}
            iconClr="#00F890"
            headingText="Offer Fetchers"
          />
        </div>

        <div className="flex items-center justify-between mt-4 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <select
              name="fetcher"
              id="fetcher"
              className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] md:w-[430px] w-full h-[35px] rounded-full px-4"
            >
              {fetcherList.map((fetcher) => {
                return (
                  <option key={fetcher.id} value={fetcher.id}>
                    {fetcher.title}
                  </option>
                );
              })}
            </select>
            <Button type="button" text="Fetch" />
          </div>
          <div className="flex items-center gap-4">
            <Button type="button" text="Remove All Offers" variant="danger" />
            <Button
              type="button"
              text="Networks"
              variant="blue"
              icon={<NetworkSVG color="#FFFFFF" />}
            />
            <Button
              type="button"
              text="Add New Offer"
              variant="dark"
              icon={<PlusBoxSVG color="#FFFFFF" />}
            />
          </div>
        </div>
      </div>

      <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
        <div className="flex justify-between items-center w-full">
          <TableHeading
            icon={<OfferSVG />}
            iconClr="#BE7CEC"
            headingText="Offers"
          />

          <div className="flex items-center gap-4">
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

            <TableSearch />

            <div className="flex">
              <div className="bg-[#FF5300] sm:w-[296px] w-full h-[35px] rounded-[56px] flex items-center justify-between px-[18px] rounded-tr-none rounded-br-none border-r border-[#fff] relative">
                <p
                  className="bg-transparent border-none outline-none sm:text-[14px] text-[11px] font-medium leading-[17.07px] text-left text-[#FFFFFF] w-full"
                  onClick={() => setShow(!show)}
                >
                  {`${moment(range.startDate).format("MM/DD/YYYY")} - ${moment(
                    range.endDate
                  ).format("MM/DD/YYYY")}`}
                </p>
                {show && (
                  <div className="absolute top-full right-0 bg-white shadow-xl overflow-hidden rounded-md z-50">
                    <DateRangePicker
                      ranges={[range]}
                      onChange={handleSelect}
                      showDateDisplay={false}
                      color="#fe5300"
                      rangeColors={["#fe5300"]}
                      moveRangeOnFirstSelection={false}
                      editableDateInputs={true}
                      months={1}
                      direction="vertical"
                      // maxDate={maxDate} // Set the maximum selectable date
                      // minDate={minDate} // Set the minimum selectable date
                    />
                  </div>
                )}
                <img
                  src="https://opinionuniverse.com/templates/opinion/opinion_images/calendar-icon.svg"
                  alt="calendar-icon"
                />
              </div>
              <button
                type="submit"
                className="bg-[#ff5300] border-none outline-none text-[14px] font-medium leading-[17.07px] text-left text-[#FFFFFF] w-[100px] flex items-center justify-center rounded-tr-[22px] rounded-br-[22px]"
              >
                Search
              </button>
            </div>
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
                  CampId
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  Name
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  Payout
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  Clicks
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  Leads
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  EPC
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  Network
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  Status
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  Category
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  Country
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  U-A
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  Tagline
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  Datetime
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
                  $0.00
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                  12
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                  12
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                  12
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                  Adgatemedia
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                  Status
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                  <div className="flex items-center gap-2">
                    {/* {item.browsers === "iPhone" ? ( */}
                    <DeviceIcon icon={"ios"} />
                    {/* ) : item.browsers === "Android" ? (
            <DeviceIcon icon={"android"} />
          ) : item.browsers === "All" ? (
            <DeviceIcon icon={"windows"} />
          ) : (
            <>
              <DeviceIcon icon={"ios"} />
              <DeviceIcon icon={"android"} />
              <DeviceIcon icon={"windows"} />
            </>
          )} */}
                  </div>
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium min-w-[140px]">
                  <div className="flex items-center gap-2">
                    {/* {countriesArray.slice(0, 2).map((countryItem) => {
                      return ( */}
                        <img
                          // key={item._id + "_" + countryItem}
                          src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/US.svg`}
                          alt=""
                          style={{ height: "15px" }}
                        />
                        <img
                          // key={item._id + "_" + countryItem}
                          src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/PK.svg`}
                          alt=""
                          style={{ height: "15px" }}
                        />
                      {/* );
                    })}
                    {countriesArray.length > 2 && ( */}
                      <span className="w-[32px] h-[20px] flex items-center justify-center rounded-2xl border-[1px] border-[#BE7CEC] bg-[#BE7CEC0D] text-[14px] font-semibold text-[#BE7CEC]">
                        {/* + {countriesArray.length} */}
                        + 3
                      </span>
                    {/* )} */}
                  </div>
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                <div className="flex items-center gap-2">
                    {/* {item.browsers === "iPhone" ? ( */}
                    <DeviceIcon icon={"ios"} />
                    {/* ) : item.browsers === "Android" ? (
            <DeviceIcon icon={"android"} />
          ) : item.browsers === "All" ? (
            <DeviceIcon icon={"windows"} />
          ) : (
            <>
              <DeviceIcon icon={"ios"} />
              <DeviceIcon icon={"android"} />
              <DeviceIcon icon={"windows"} />
            </>
          )} */}
                  </div>
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                Newly Added
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                November 27, 2024, 6:00 pm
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
                            <EditSVG />
                            <span>Edit</span>
                          </button>
                          <button
                            className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                            role="menuitem"
                          >
                            <BlockSVG />
                            <span>Block</span>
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
    </div>
  );
};

export default Offers;
