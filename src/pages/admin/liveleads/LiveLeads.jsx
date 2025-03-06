import Pagination from "../../../components/admin/Pagination";
import TableHeading from "../../../components/admin/TableHeading";
import TableSearch from "../../../components/admin/TableSearch";
import LiveLeadSVG from "../../../components/icons/LiveLeadSVG";
import Button from "../../../components/admin/Button";
import UploadSVG from "../../../components/icons/UploadSVG";
import InnovateSurveySVG from "../../../components/icons/InnovateSurveySVG";
import BitLabSurveySVG from "../../../components/icons/BitLabSurveySVG";
import { useState } from "react";

const filterBy = [
  "Hash Code",
  "All Leads",
  "Country",
  "Campaign ID",
  "IP Address",
  "Date",
  "IP",
  "Username (Affiliate)",
  "SID (Affiliate)",
];
const LiveLeads = () => {
  const [currentSurvey, setCurrentSurvey] = useState("innovate");
  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      <div className="flex justify-between items-center w-full">
        <TableHeading
          icon={<LiveLeadSVG />}
          iconClr="#BE7CEC"
          headingText="Liveleads"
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
          <Button
            type="button"
            text="Upload Excel to Reverse"
            variant="dark"
            icon={<UploadSVG />}
          />
        </div>
      </div>
      <div className="flex items-center w-full mt-6">
        <div className="bg-[#FF2E000D] h-[36px] rounded-full max-w-fit overflow-hidden flex">
          {/* Innovate Survey Tab */}
          <button
            type="button"
            onClick={() => setCurrentSurvey("innovate")}
            className={`text-sm font-medium px-4 h-full flex items-center gap-4 rounded-full transition-all duration-300 ease-in-out ${
              currentSurvey === "innovate"
                ? "bg-[#FF2E00] text-white scale-105"
                : "bg-transparent text-[#000000]"
            }`}
          >
            <InnovateSurveySVG color={currentSurvey === "innovate" ? '#FFFFFF' : '#000000'} />
            <span>Innovate Survey</span>
          </button>

          {/* Bitlab Survey Tab */}
          <button
            type="button"
            onClick={() => setCurrentSurvey("bitlab")}
            className={`text-sm font-medium px-4 h-full flex items-center gap-4 rounded-full transition-all duration-300 ease-in-out ${
              currentSurvey === "bitlab"
                ? "bg-[#FF2E00] text-white scale-105"
                : "bg-transparent text-[#000000] "
            }`}
          >
            <BitLabSurveySVG color={currentSurvey === "bitlab" ? '#FFFFFF' : '#000000'}/>
            <span>Bitlab Survey</span>
          </button>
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
                className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
              >
                ID
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px] whitespace-nowrap`}
              >
                CAMPAIGN ID
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px] whitespace-nowrap`}
              >
                CAMPAIGN NAME
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px] whitespace-nowrap`}
              >
                IP ADDRESS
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
                STATUS
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px] whitespace-nowrap`}
              >
                AFFILIATE ID
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
              >
                AFFILIATE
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
                NETWORK
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
              >
                HASH
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
              >
                COUNTRY
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium whitespace-nowrap">
                <input type="checkbox" name="" id="" />
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                1870221
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                327502
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                377 - Supply Benchmark Survey - US - Dec 26th_Union Street
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                45.50.110.15
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                23 Feb, 2024
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                Reversed
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                618
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                support@qwlsurvey.com
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                $0.90
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium text-center">
                innovativeLiveSurvey
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium text-center">
                4fd0704154039dfdaa5b48519
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium text-center">
                US
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex items-center gap-4">
        <Button type="button" text="Delete Offers" variant="primary" />
        <Pagination />
      </div>
    </div>
  );
};

export default LiveLeads;
