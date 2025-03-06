import { Link } from "react-router-dom";
import TopPerformingSVG from '../../../components/icons/TopPerformingSVG';
import { useGetTopPerformingOffersDashboardQuery } from "../../../services/publisher/dashboard";

const TopPerformingOffers = () => {
    const {data: topPerformingOffers, isLoading: isDashboardLoading} = useGetTopPerformingOffersDashboardQuery();

  return (
    <div className="bg-white shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 w-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TopPerformingSVG classes="size-6" />
          <h4 className="text-[#1E1E1E] font-semibold">
            Top Performing Offers
          </h4>
        </div>
        <Link
          to="/offers"
          className="bg-[#FF5300] min-w-[100px] text-white rounded-full h-[35px] flex items-center justify-center"
        >
          View All
        </Link>
      </div>

      <div className="overflow-x-scroll mt-4">
        <table className="min-w-[550px] w-full">
          <thead>
            <tr>
                <th scope="col" className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px pr-2`}>Offer</th>
                <th scope="col" className={`border-b border-[#ECECEC] px-2 text-left py-3 font-semibold text-[14px`}>Countries</th>
                <th scope="col" className={`border-b border-[#ECECEC] px-2 text-left py-3 font-semibold text-[14px`}>Payout</th>
                <th scope="col" className={`border-b border-[#ECECEC] px-2 text-left py-3 font-semibold text-[14px`}>EPC</th>
                <th scope="col" className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px pl-2`}>Action</th>
            </tr>
          </thead>
          <tbody>
            {isDashboardLoading
              ? Array.from({ length: 5 }).map((_, index) => (
                  <tr key={index}>
                    <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium pr-2">
                      <div className="h-5 w-2/3 bg-gray-200 rounded animate-pulse"></div>
                    </td>
                    <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium px-2">
                      <div className="h-5 w-1/2 bg-gray-200 rounded animate-pulse"></div>
                    </td>
                    <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium px-2">
                      <div className="h-5 w-1/4 bg-gray-200 rounded animate-pulse"></div>
                    </td>
                    <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium px-2">
                      <div className="h-5 w-1/4 bg-gray-200 rounded animate-pulse"></div>
                    </td>
                    <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium pl-2">
                      <div className="h-5 w-1/3 bg-gray-200 rounded animate-pulse"></div>
                    </td>
                  </tr>
                ))
              : topPerformingOffers.data?.map((item, index) => {
                  return (
                    <tr key={item.name + "_" + index}>
                      <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium pr-2">
                        <div className="flex items-center gap-3">
                          <img
                            src={
                              item.image == ""
                                ? "./publisher/offers/offer1.png"
                                : item.image
                            }
                            alt="offer-1-img"
                            className="size-10 rounded-[3px]"
                          />
                          <strong>{item.name ?? ""}</strong>
                        </div>
                      </td>
                      <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium px-2">
                        <div className="flex items-center gap-2">
                          <img src="./publisher/countries/IN.png" alt="" />
                          <img src="./publisher/countries/AUS.png" alt="" />
                          <span className="w-[32px] h-[20px] flex items-center justify-center rounded-2xl border-[1px] border-[#BE7CEC] bg-[#BE7CEC0D] text-[14px] font-semibold text-[#BE7CEC]">
                            +8
                          </span>
                        </div>
                      </td>
                      <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium px-2">
                        <p className="text-[#00F890] font-semibold">
                          ${item.payout ?? 0.0}
                        </p>
                      </td>
                      <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium px-2">
                        {item?.epc ?? 0.0}
                      </td>
                      <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium pl-2">
                        <Link
                          to={`/offers?search=${item.campid}`}
                          className="underline text-medium text-[#FF5300] cursor-pointer"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TopPerformingOffers;
