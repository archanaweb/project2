import Pagination from "../../../components/admin/Pagination";
import TableHeading from "../../../components/admin/TableHeading";
import TableSearch from "../../../components/admin/TableSearch";
import CloseSVG from "../../../components/icons/CloseSVG";
import OfferSVG from "../../../components/icons/OfferSVG";

const publishers = [
    "The New York Times",
    "Washington Post",
    "BBC News",
    "The Guardian",
    "Reuters",
    "Associated Press",
    "Forbes",
    "Bloomberg",
    "CNN",
    "Fox News",
  ];

const HideOffers = () => {
  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      <div className="flex justify-between items-center w-full">
        <TableHeading
          icon={<OfferSVG />}
          iconClr="#BE7CEC"
          headingText="Offers"
        />

        <div className="flex items-center gap-4">
          <TableSearch />
          <select
            name="fetcher"
            id="fetcher"
            className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] h-[35px] rounded-full px-4 pr-8"
          >
            {publishers.map((item) => {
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
                Survey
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
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
              ALL
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium text-center">
                <button type="button" className="h-8 w-8 rounded-[50%] bg-[#FF0F000D] inline-flex items-center justify-center">
                  <CloseSVG color="#FF0F00" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <Pagination />
    </div>
  )
}

export default HideOffers