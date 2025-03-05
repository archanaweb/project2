import CreditCardSVG from "../../../components/icons/CreditCardSVG";
import DollarBagSVG from "../../../components/icons/DollarBagSVG";
import DollarSVG from "../../../components/icons/DollarSVG";
import EyeSVG from "../../../components/icons/EyeSVG";
import StatBox from "../../../components/publisher/stats/StatBox";
import useMediaQuery from "../../../hooks/use-media-query";

const CampaignStat = () => {
  const media1200px = useMediaQuery("(max-width: 1200px)");
  const media400px = useMediaQuery("(max-width: 400px)");

  return (
    <div
      className={`bg-white w-full shadow-md rounded-lg py-4 mt-4 flex items-center ${
        media1200px ? "flex-wrap" : ""
      }`}
    >
      <StatBox
        svg={<CreditCardSVG classes="size-6 fill-current text-[#FF5300]" />}
        svgCardBg={"bg-[#FFEEE5]"}
        value={0.0}
        percentage={"0"}
        label={"Total Credit"}
      />
      {media400px && (
        <hr className="w-[calc(100%-2rem)] my-4 mx-auto bg-[#DEDEDE] h-[2px]" />
      )}
      <StatBox
        svg={<EyeSVG classes="size-6 fill-current text-[#6BCDFE]" />}
        svgCardBg={"bg-[#E5F5FF]"}
        value={0.0}
        percentage={"0"}
        label={"Total Credit"}
      />
      {media1200px && (
        <hr className="w-[calc(100%-2rem)] my-4 mx-auto bg-[#DEDEDE] h-[2px]" />
      )}
      <StatBox
        svg={<DollarSVG classes="size-6 fill-current text-[#BE7CEC]" />}
        svgCardBg={"bg-[#F2E7FD]"}
        value={0.0}
        percentage={"0"}
        label={"Total Credit"}
      />
      {media400px && (
        <hr className="w-[calc(100%-2rem)] my-4 mx-auto bg-[#DEDEDE] h-[2px]" />
      )}
      <StatBox
        svg={<DollarBagSVG classes="size-6 fill-current text-[#4FCF77]" />}
        svgCardBg={"bg-[#EBFDEF]"}
        value={0.0}
        percentage={"0"}
        label={"Total Credit"}
      />
    </div>
  );
};

export default CampaignStat;
