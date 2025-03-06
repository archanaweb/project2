import { useState } from "react";
import Pagination from "../../../components/admin/Pagination";
import TableHeading from "../../../components/admin/TableHeading";
import TableSearch from "../../../components/admin/TableSearch";
import DollarBagSVG from "../../../components/icons/DollarBagSVG";
import DetailSVG from "../../../components/icons/DetailSVG";

const filterBy = ["Hash Code"];
const Payments = () => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      <div className="flex justify-between items-center w-full">
        <TableHeading
          icon={<DollarBagSVG color="" />}
          iconClr="#00F890"
          headingText="Payments"
        />

        <div className="flex items-center gap-4">
          <TableSearch />
          <select
            name="fetcher"
            id="fetcher"
            className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] h-[35px] rounded-full pl-4 pr-8"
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
                className={`border-b border-[#ECECEC] text-left py-3 pr-3 font-semibold text-[14px] w-[100px]`}
              >
                ID
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
              >
                PUBLISHER
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
              >
                TOTAL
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
                2
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                khaled khaled
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                15
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium text-center">
                <button
                  type="button"
                  className="min-w-[90px] h-[30px] border border-[#200E32] rounded-2xl inline-flex items-center justify-between px-4 bg-[#200E320D] hover:bg-[#200E32] hover:text-white transition-all gap-2"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  <DetailSVG color={isHovered ? "#FFFFFF" : "#200E32"} />
                  <span>Detail</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <Pagination />
    </div>
  );
};

export default Payments;
