import { useSelector } from "react-redux";
import useMediaQuery from "../../../hooks/use-media-query";
import ConversionArrowsSVG from "../../icons/ConversionArrowsSVG";
import DollarBagSVG from "../../icons/DollarBagSVG";
import DollarSVG from "../../icons/DollarSVG";
import PointerSVG from "../../icons/PointerSVG";
import ValletSVG from "../../icons/ValletSVG";
import StatBox from "./StatBox";
import { useGetCurrencySymbol } from "../../../hooks/get-symbol-icon";


const Stats = ({dashboardStats, isLoading}) => {
  const media1200px = useMediaQuery("(max-width: 1200px)");
  const media400px = useMediaQuery("(max-width: 400px)");

  const {userData} = useSelector((store) => store.publisherUserData);

  const currencySymbol = useGetCurrencySymbol(userData.user?.currency ?? 'USD');

  return (
    <div
      className={`bg-white w-full rounded-lg py-6 mt-4 flex items-center ${
        media1200px ? "flex-wrap" : ""
      }`}
    >
      <StatBox
        svg={<ConversionArrowsSVG classes="size-6 fill-current text-[#FF5300]" />}
        svgCardBg={"bg-[#FFEEE5]"}
        value={dashboardStats?.todayConversions ? currencySymbol + '' + dashboardStats?.todayConversions : currencySymbol + '' + 0.0}
        percentage={dashboardStats?.conversationPercentage ?? "0"}
        label={"Conversions Today"}
        borderRight={media400px ? false : true}
        isLoading={isLoading}
      />
      {media400px && (
        <hr className="w-[calc(100%-2rem)] my-4 mx-auto bg-[#DEDEDE] h-[2px]" />
      )}
      <StatBox
        svg={<PointerSVG classes="size-6 fill-current text-[#6BCDFE]" />}
        svgCardBg={"bg-[#E5F5FF]"}
        value={dashboardStats?.todayAdsConversions ?? 0.0}
        percentage={"0"}
        label={"Ads Conversions Today"}
        borderRight={media1200px ? false : true}
        isLoading={isLoading}
      />
      {media1200px && (
        <hr className="w-[calc(100%-2rem)] my-4 mx-auto bg-[#DEDEDE] h-[2px]" />
      )}
      <StatBox
        svg={<DollarSVG classes="size-6 fill-current text-[#BE7CEC]" />}
        svgCardBg={"bg-[#F2E7FD]"}
        value={dashboardStats?.todayRevenue ? currencySymbol + '' + dashboardStats?.todayRevenue.toFixed(1) : currencySymbol + '' + 0.0}
        percentage={"0"}
        label={"Revenue Today"}
        borderRight={media400px ? false : true}
        isLoading={isLoading}
      />
      {media400px && (
        <hr className="w-[calc(100%-2rem)] my-4 mx-auto bg-[#DEDEDE] h-[2px]" />
      )}
      <StatBox
        svg={<DollarBagSVG classes="size-6 fill-current text-[#4FCF77]" />}
        svgCardBg={"bg-[#EBFDEF]"}
        value={dashboardStats?.thisMonthRevenue ? currencySymbol + '' + dashboardStats?.thisMonthRevenue.toFixed(1) : currencySymbol + '' + 0.0}
        percentage={"0"}
        label={"This Month's Revenue"}
        borderRight={media1200px ? false : true}
        isLoading={isLoading}
      />
      <StatBox
        svg={<ValletSVG classes="size-6 fill-current text-[#4FCF77]" />}
        svgCardBg={"bg-[#FFEEE5]"}
        value={dashboardStats?.accountBalance ? currencySymbol + '' + dashboardStats?.accountBalance : currencySymbol + '' + 0.0}
        percentage={"0"}
        label={"Account Balance"}
        borderRight={false}
        isLoading={isLoading}
      />
    </div>
  );
};

export default Stats;
