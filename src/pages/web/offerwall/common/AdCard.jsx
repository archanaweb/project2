import { useDispatch } from "react-redux";
import { setAdsModalDetails, handleAdsModal } from "../../../../features/web/offerwallSlice";
import JamSvg from "../../../../components/icons/JamSvg";
import { truncateString } from "../../../../utils/truncateString";

const AdCard = ({adDetails}) => {
  const dispatch = useDispatch();
  const defaultImage = "https://main-p.agmcdn.com/jq4yquKk4Y2n8uLZO4C6WyxFGBe0buNo8S82Pgh3.webp";

  const handleStartOffer = () => {
    dispatch(setAdsModalDetails(adDetails));
    dispatch(handleAdsModal());
  }
  
  console.log('adDetails: ', adDetails);
  
  return (
    <div className="bg-white w-full p-[14px] max-sm:p-[8px] rounded-[10px] border border-[#f3f3f3] flex flex-col gap-[10px]">
      {/* header */}
      <div className="flex items-center max-sm:items-start gap-4">
        {/* image */}
        <div className="min-w-[105px] h-[105px] max-w-[105px] max-sm:min-w-[73px] max-sm:max-w-[73px] max-sm:h-[73px] rounded-[10px] overflow-hidden">
          <img
            src={adDetails.image ?? defaultImage}
            alt=""
            className="w-full object-cover"
          />
        </div>
        {/* detail */}
        <div className="flex flex-col gap-[10px]">
          <h3 className="text-[18px] font-bold max-sm:text-[12px]">
            {adDetails.title}
          </h3>
          <p className="text-[15px] font-medium max-sm:text-[11px]">
            {/* First time users. Reach 1 - 200 Meters. Complete within 30 days. You
            must click allow if tracking... */}
            {adDetails.description ? truncateString(adDetails.description, 100) : 'No Description found!'}
          </p>
        </div>
      </div>

      {/* action */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="bg-[#fff3ec] border border-[#ffaa81] h-[45px] flex-[1_1_30%] rounded-[22px] text-[#ff7836] text-[15px] font-medium flex items-center justify-center gap-[10px] shadow-[3px_2px_8px_rgba(0,0,0,0.25)] max-sm:gap-[5px] max-sm:text-[13px] max-sm:h-[35px]"
        >
          <JamSvg />
          <span>{adDetails.payout ? adDetails.payout.$numberDecimal : 0.00}</span>
        </button>
        <button
          type="button"
          className="bg-gradient-to-l from-[#FF5300] via-[#FF5300] to-[#FFB84D] flex-[1_1_70%] flex-shrink flex-grow-[70%] h-[45px] rounded-[22px] border-none outline-none text-white text-[15px] font-bold max-sm:text-[13px] max-sm:h-[35px]"
          onClick={handleStartOffer}
        >
          Start Offer
        </button>
      </div>
    </div>
  );
};

export default AdCard;
