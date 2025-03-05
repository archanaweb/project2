import useMediaQuery from "../../../hooks/use-media-query";
import CreditCardSVG from "../../icons/CreditCardSVG";
import DollarBagSVG from "../../icons/DollarBagSVG";
import DollarSVG from "../../icons/DollarSVG";
import EyeSVG from "../../icons/EyeSVG";
import StatBox from "./StatBox";

const CampaignStats = ({ campaignStats }) => {
  const media1200px = useMediaQuery("(max-width: 1200px)");
  const media400px = useMediaQuery("(max-width: 400px)");
  console.log("campaignStats: ", campaignStats);
  return (
    <div
      className={`bg-white w-full rounded-lg py-6 mt-4 flex items-center ${
        media1200px ? "flex-wrap" : ""
      }`}
    >
      <StatBox
        svg={<CreditCardSVG classes="size-6 fill-current text-[#FF5300]" />}
        svgCardBg={"bg-[#FFEEE5]"}
        value={campaignStats?.totalCredits ?? 0.0}
        percentage={"0"}
        label={"Total Credits"}
        borderRight={media400px ? false : true}
      />
      {media400px && (
        <hr className="w-[calc(100%-2rem)] my-4 mx-auto bg-[#DEDEDE] h-[2px]" />
      )}
      <StatBox
        svg={<EyeSVG classes="size-6 fill-current text-[#6BCDFE]" />}
        svgCardBg={"bg-[#E5F5FF]"}
        value={campaignStats?.totalViews ?? 0}
        percentage={"0"}
        label={"Total Views"}
        borderRight={media1200px ? false : true}
      />
      {media1200px && (
        <hr className="w-[calc(100%-2rem)] my-4 mx-auto bg-[#DEDEDE] h-[2px]" />
      )}
      <StatBox
        svg={<DollarSVG classes="size-6 fill-current text-[#BE7CEC]" />}
        svgCardBg={"bg-[#F2E7FD]"}
        value={campaignStats?.remainingCredits.toFixed(2) ?? 0.0}
        percentage={"0"}
        label={"Remainings"}
        borderRight={media400px ? false : true}
      />
      {media400px && (
        <hr className="w-[calc(100%-2rem)] my-4 mx-auto bg-[#DEDEDE] h-[2px]" />
      )}
      <StatBox
        svg={<DollarBagSVG classes="size-6 fill-current text-[#4FCF77]" />}
        svgCardBg={"bg-[#EBFDEF]"}
        value={0.0}
        percentage={"0"}
        label={"Total Spent"}
        borderRight={false}
      />
    </div>
  );
};

export default CampaignStats;
