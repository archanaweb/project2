import TodayConversion from "./stats/TodayConversion";
import AdsConversion from "./stats/AdsConversion";
import RevenueToday from "./stats/RevenueToday";
import MonthRevenue from "./stats/MonthRevenue";
import AccountBalance from "./stats/AccountBalance";
import useMediaQuery from "../../../hooks/use-media-query";

const DashboardStats = () => {
  const media1200px = useMediaQuery("(max-width: 1200px)");
  const media400px = useMediaQuery("(max-width: 400px)");

  return (
    <div
      className={`bg-white w-full rounded-lg py-6 mt-4 flex items-center ${
        media1200px ? "flex-wrap" : ""
      }`}
    >
      <TodayConversion />
      {media400px && (
        <hr className="w-[calc(100%-2rem)] my-4 mx-auto bg-[#DEDEDE] h-[2px]" />
      )}
      <AdsConversion />
      {media1200px && (
        <hr className="w-[calc(100%-2rem)] my-4 mx-auto bg-[#DEDEDE] h-[2px]" />
      )}
      <RevenueToday />
      {media400px && (
        <hr className="w-[calc(100%-2rem)] my-4 mx-auto bg-[#DEDEDE] h-[2px]" />
      )}
      <MonthRevenue />
      <AccountBalance />
    </div>
  );
};

export default DashboardStats;
