import Button from "../../../components/admin/Button";
import Pagination from "../../../components/admin/Pagination";
import TableHeading from "../../../components/admin/TableHeading";
import TableSearch from "../../../components/admin/TableSearch";
import LeadSVG from "../../../components/icons/LeadSVG";
import UploadSVG from "../../../components/icons/UploadSVG";

const filterBy = [
    'Hash Code',
    'All Leads',
    'Country',
    'Campaign ID',
    'IP',
    'IP Adress',
    'Date',
    'Username (Affiliate)',    
    'SID (Affiliate)',    
];

const Leads = () => {
  return (
      <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
        <div className="flex justify-between items-center w-full">
          <TableHeading
            icon={<LeadSVG />}
            iconClr="#00F890"
            headingText="Leads"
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

            <Button type="button" text='Upload Excel to Reverse' variant="dark" icon={<UploadSVG />}  />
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
                  <input type="checkbox" name="" id="" />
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
                  CAMP ID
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
                  AMOUNT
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
                  112234
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                1532
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                Your-Surveys - WorldWide	
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                154.130.235.161	
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                04 Dec, 2024	
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                Pending
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                1262
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                accounts@cortalycash.com	
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                  $0.75
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                RevenueClick	
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                4df03f8467c8f7e8c8d5a183c
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                EG
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="flex items-center gap-4">
            <Button type="button" text="Delete Offers" variant="danger" />
            <Pagination />
        </div>
      </div>
  );
};

export default Leads;
