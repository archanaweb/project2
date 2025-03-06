import { DateRangePicker } from "react-date-range";
import Button from "../../../components/admin/Button";
import TableHeading from "../../../components/admin/TableHeading";
import TableSearch from "../../../components/admin/TableSearch";
import moment from "moment";
import { useState } from "react";
import Pagination from "../../../components/admin/Pagination";
import DeviceIcon from "../../publisher/offers/DeviceIcon";
import { getCountries } from "countrycitystatejson";
import RankSVG from "../../../components/icons/RankSVG";
import PlusOutlineBoxSVG from "../../../components/icons/PlusOutlineBoxSVG";

const categories = [
    "Category",
    "Android",
    "IOS",
    "CPE",
    "Credit Card",
    "Apps"
];

const devices = ["Android", "IOS", "Mac-OS", "Window"];

const DownloadExcelOffers = () => {
  const countries = getCountries();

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
            headingText="Search Filters"
          />
        </div>

        <div className="flex items-center justify-between mt-4 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <select
              name="category"
              id="category"
              className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
            >
              {categories.map((item) => {
                return (
                  <option key={item} value={item}>
                    {item}
                  </option>
                );
              })}
            </select>
            <select
              name="country"
              id="country"
              className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
            >
              {countries.map((item) => {
                return (
                  <option key={item.shortName} value={item.shortName}>
                    {item.name}
                  </option>
                );
              })}
            </select>
            <select
              name="device"
              id="device"
              className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
            >
              {devices.map((item) => {
                return (
                  <option key={item} value={item}>
                    {item}
                  </option>
                );
              })}
            </select>
            <Button type="button" text="Fetch" />
          </div>
          <div className="flex items-center gap-4">
            <Button
              type="button"
              text="Top Performing Offers"
              variant="blue"
              icon={<RankSVG color="#FFFFFF" />}
            />
            <Button
              type="button"
              text="Newly Added"
              variant="dark"
              icon={<PlusOutlineBoxSVG classes="size-4 text-white" />}
            />
          </div>
        </div>
      </div>

      <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
        <div className="flex justify-between items-center w-full">
          <TableHeading
            icon={""}
            iconClr="#BE7CEC"
            headingText="Download Excel Offers"
          />

          <div className="flex items-center gap-4">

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
                  <input type="checkbox" />
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px] w-[100px]`}
                >
                  CAMPID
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
                  PAYOUT
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  CLICKS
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
                  EPC
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  NETWORK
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
                  CATEGORY
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  COUNTRY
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
                  TAGLINE
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  DATETIME
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium whitespace-nowrap">
                  <input type="checkbox" name="" id="" />
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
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
                      {/* + {countriesArray.length} */}+ 3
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
              </tr>
            </tbody>
          </table>
        </div>

        <Pagination />
      </div>
    </div>
  );
};

export default DownloadExcelOffers;
