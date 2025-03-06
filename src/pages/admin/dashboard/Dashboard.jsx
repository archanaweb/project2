import Pagination from "../../../components/admin/Pagination";
import StatBox from "../../../components/admin/StatBox";
import TableHeading from "../../../components/admin/TableHeading";
import TableSearch from "../../../components/admin/TableSearch";
import PointerSVG from "../../../components/icons/PointerSVG";
import useMediaQuery from "../../../hooks/use-media-query";
import BoxHeading from "./common/BoxHeading";
import LeadSVG from '../../../components/icons/LeadSVG';
import DollarConversionSVG from '../../../components/icons/DollarConversionSVG';
import TotalCRSVG from "../../../components/icons/TotalCRSVG";
import TotalEPCSVG from "../../../components/icons/TotalEPCSVG";
import TotalCPASVG from "../../../components/icons/TotalCPASVG";
import StatsSVG from "../../../components/icons/StatsSVG";
import PieChartBox from "./common/PieChartBox";
import StatisticsChart from "./StatisticsChart";

const Dashboard = () => {
  const media1200px = useMediaQuery("(max-width: 1200px)");
  const media400px = useMediaQuery("(max-width: 400px)");
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex gap-6">
        <div
          className={`bg-white w-full rounded-lg py-6 md:flex-[1_1_60%]`}
        >
          <div className="flex items-center">
            <StatBox
              svg={<PointerSVG classes="size-6 fill-current text-[#6BCDFE]" />}
              svgCardBg={"bg-[#E5F5FF]"}
              value={0.0}
              percentage={"0"}
              label={"Conversions Today"}
              borderRight={media400px ? false : true}
              isLoading={false}
            />
            <StatBox
              svg={<LeadSVG color="#FF5300" />}
              svgCardBg={"bg-[#FFEEE5]"}
              value={0.0}
              percentage={"0"}
              label={"Conversions Today"}
              borderRight={media400px ? false : true}
              isLoading={false}
            />
            <StatBox
              svg={<DollarConversionSVG color="#BE7CEC" />}
              svgCardBg={"bg-[#F2E7FD]"}
              value={0.0}
              percentage={"0"}
              label={"Conversions Today"}
              borderRight={media400px ? false : false}
              isLoading={false}
            />
          </div>

            <hr className="w-[calc(100%-2rem)] my-4 mx-auto bg-[#DEDEDE] h-[1px]" />

            <div className="flex items-center">
            <StatBox
              svg={<TotalCRSVG color="#4FCF77" />}
              svgCardBg={"bg-[#EBFDEF]"}
              value={0.0}
              percentage={"0"}
              label={"Conversions Today"}
              borderRight={media400px ? false : true}
              isLoading={false}
            />
            <StatBox
              svg={<TotalEPCSVG color="#FF007A" />}
              svgCardBg={"bg-[#FFE8F3]"}
              value={0.0}
              percentage={"0"}
              label={"Conversions Today"}
              borderRight={media400px ? false : true}
              isLoading={false}
            />
            <StatBox
              svg={<TotalCPASVG color="#0047FF" />}
              svgCardBg={"bg-[#EDF2FF]"}
              value={0.0}
              percentage={"0"}
              label={"Conversions Today"}
              borderRight={media400px ? false : false}
              isLoading={false}
            />
          </div>

        </div>
        <div className="bg-white shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 md:flex-[1_1_40%]">
          <PieChartBox />
        </div>
      </div>
      <div className="flex gap-6">
        <div
          className={`bg-white w-full rounded-lg md:flex-[1_1_65%] p-4`}
        >
          <div className="flex items-center gap-2">
            <StatsSVG classes={"size-6"} />
            <h4 className="text-[#1E1E1E] font-semibold">User Leads Stats</h4>
          </div>
          <StatisticsChart statData={'response.data?.sevenDaysStats'} />
        </div>
        <div className="bg-white shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 md:flex-[1_1_35%]"></div>
      </div>

      <div className="bg-white shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 w-full">
        <div className="mb-6">
          <BoxHeading iconClr={"#fe9330"} headingText={"User Leads Stats"} />
          <p className="mt-2 text-sm font-normal text-[#BBBBBB]">{`Admin's Earnings Detailed Table`}</p>
          <p className="mt-4 text-sm font-normal text-[#BBBBBB]">
            <strong className="text-[#20f99e]">Note:</strong> Offer Id is an
            internal id of offer/campaign, Camp Id is an id of Offer/Campaign
            provided by other networks.
          </p>
        </div>

        <div className="mb-3 flex items-center justify-between">
          <TableHeading headingText={"Conversion Reports"} />
          <TableSearch />
        </div>

        <div className="overflow-x-scroll">
          <table className="min-w-[800px] w-full">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="border-b border-[#ECECEC] text-left py-3 pr-3 font-semibold text-[14px] whitespace-nowrap"
                >
                  DATE
                </th>
                <th
                  scope="col"
                  className="border-b border-[#ECECEC] text-left p-4 font-semibold text-[14px] whitespace-nowrap"
                >
                  Aff ID
                </th>
                <th
                  scope="col"
                  className="border-b border-[#ECECEC] text-left p-4 font-semibold text-[14px] whitespace-nowrap"
                >
                  Profit
                </th>
                <th
                  scope="col"
                  className="border-b border-[#ECECEC] text-left p-4 font-semibold text-[14px] whitespace-nowrap"
                >
                  Offer ID
                </th>
                <th
                  scope="col"
                  className="border-b border-[#ECECEC] text-left p-4 font-semibold text-[14px] whitespace-nowrap"
                >
                  Camp ID
                </th>
                <th
                  scope="col"
                  className="border-b border-[#ECECEC] text-left p-4 font-semibold text-[14px] whitespace-nowrap"
                >
                  Campaign
                </th>
                <th
                  scope="col"
                  className="border-b border-[#ECECEC] text-left p-4 font-semibold text-[14px] whitespace-nowrap"
                >
                  Network
                </th>
                <th
                  scope="col"
                  className="border-b border-[#ECECEC] text-left p-4 font-semibold text-[14px] whitespace-nowrap"
                >
                  Lead Hash
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  scope="row"
                  className="border-b border-[#ECECEC] py-4 pr-4 text-[14px] font-medium whitespace-nowrap"
                >
                  18-11-2024 12:33:10 AM
                </td>
                <td
                  scope="row"
                  className="border-b border-[#ECECEC] p-4 text-[14px] font-medium"
                >
                  1719
                </td>
                <td
                  scope="row"
                  className="border-b border-[#ECECEC] p-4 text-[14px] font-semibold text-[#00F890]"
                >
                  $1088.28
                </td>
                <td
                  scope="row"
                  className="border-b border-[#ECECEC] p-4 text-[14px] font-medium"
                >
                  418114
                </td>
                <td
                  scope="row"
                  className="border-b border-[#ECECEC] p-4 text-[14px] font-medium"
                >
                  19638281
                </td>
                <td
                  scope="row"
                  className="border-b border-[#ECECEC] p-4 text-[14px] font-medium min-w-[260px]"
                >
                  Rise of Kingdoms: Lost Crusade
                </td>
                <td
                  scope="row"
                  className="border-b border-[#ECECEC] p-4 text-[14px] font-medium"
                >
                  Torox
                </td>
                <td
                  scope="row"
                  className="border-b border-[#ECECEC] p-4 text-[14px] font-medium"
                >
                  5be350285ea8aaab2def542ab
                </td>
              </tr>

              {/* {
              (isSearchOffersLoading || isAllOffersLoading) ? (
                <OffersSkeletonLoading />
              ) : offers.length === 0 ? (
                <tr>
                  <td className="text-center py-3 text-[14px] font-medium" colSpan="100">
                    Data not Found!
                  </td>
                </tr>
              ) : null
            } */}
            </tbody>
          </table>
        </div>

        <Pagination />
      </div>
    </div>
  );
};

export default Dashboard;
