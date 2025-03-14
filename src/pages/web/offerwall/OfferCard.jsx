import { useDispatch } from "react-redux";
import AppleSVG from "../../../components/icons/AppleSVG";
import JamSvg from "../../../components/icons/JamSvg";
import {
  handleOfferModal,
  setOfferModalDetails,
} from "../../../features/web/offerwallSlice";
import { truncateString } from "../../../utils/truncateString";
import AndroidSVG from "../../../components/icons/AndroidSVG";
import ChromeSVG from "../../../components/icons/ChromeSVG";

const OfferCard = ({ offerDetails }) => {
  const dispatch = useDispatch();
  const defaultImage =
    "https://main-p.agmcdn.com/jq4yquKk4Y2n8uLZO4C6WyxFGBe0buNo8S82Pgh3.webp";

  const handleStartOffer = () => {
    dispatch(setOfferModalDetails(offerDetails));
    dispatch(handleOfferModal());
  };

  const splitString = offerDetails.offer_requirements
    ? offerDetails.offer_requirements
        ?.split("Confirms")
        .map((str) => str.replace(/^"|"$/g, "").trim())
    : null;

  return (
    <div className="bg-white w-full p-[14px] max-sm:p-[8px] rounded-[10px] border border-[#f3f3f3] flex flex-col gap-[10px]">
      {/* header */}
      <div className="flex items-center max-sm:items-start gap-4">
        {/* image */}
        <div className="min-w-[105px] h-[105px] max-w-[105px] max-sm:min-w-[73px] max-sm:max-w-[73px] max-sm:h-[73px] rounded-[10px] overflow-hidden">
          <img
            src={
              offerDetails.preview != "" ? offerDetails.preview : defaultImage
            }
            alt=""
            className="w-full object-cover"
          />
        </div>
        {/* detail */}
        <div className="flex flex-col gap-[10px]">
          <div className="flex items-center gap-[10px]">
            <button
              type="button"
              className="border border-[#ff5300] bg-[#fff3ec] w-[35px] h-[35px] max-sm:h-[30px] rounded-[5px] flex items-center justify-center shadow-[0px_4px_9px_0px_rgba(0,0,0,0.06)] p-0"
            >
              {offerDetails.browsers === "Android" ? (
                <AndroidSVG />
              ) : offerDetails.browsers === "iPad" ||
                offerDetails.browsers === "iPhone" ||
                offerDetails.browsers === "iPad|iPhone" ||
                offerDetails.browsers === "iPhone|iPad" ||
                offerDetails.browsers === "iOS" ||
                offerDetails.browsers === "IOS" ? (
                <AppleSVG />
              ) : (
                <ChromeSVG />
              )}
            </button>
            {offerDetails.offer_events.length > 1 && (
              <button
                type="button"
                className="border border-[#200E32] h-[35px] max-sm:h-[30px] w-[158px] rounded-[5px] bg-[#eddcff] outline-none uppercase text-[15px] font-medium  text-[#453357] shadow-[0px_4px_9px_0px_rgba(0,0,0,0.06)] max-sm:text-[10px] max-sm:w-[101px]"
              >
                Multi Reward
              </button>
            )}
          </div>

          <h3 className="text-[18px] font-bold max-sm:text-[12px]">
            {offerDetails.name ?? "Magnet Miner"}
          </h3>
          <p className="text-[15px] font-medium max-sm:text-[11px]">
            {/* First time users. Reach 1 - 200 Meters. Complete within 30 days. You
            must click allow if tracking... */}
            {/* {offerDetails.description ? truncateString(offerDetails.description, 100) : 'No Description found!'} */}

            {splitString[0] != "NULL" && splitString[1] != "NULL" && (
              <>
                {splitString != null && (
                  <p className="text-[15px] font-normal leading-[19.29px] m-0 max-sm:text-[12px]">
                    {splitString[0] &&
                      truncateString(splitString[0].trim(), 100)}
                    {splitString[1] && (
                      <strong className="text-[#ff5300]">
                        {` "Confirms ${splitString[1]}"`}
                      </strong>
                    )}
                  </p>
                )}
              </>
            )}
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
          <span>
            {offerDetails.credits
              ? offerDetails.credits < 1
                ? offerDetails.credits.toFixed(3)
                : offerDetails.credits.toFixed(2)
              : "0.00"}
          </span>
        </button>
        <button
          type="button"
          className="bg-gradient-to-l from-[#FF5300] via-[#FF5300] to-[#FFB84D] flex-[1_1_70%] flex-shrink flex-grow-[70%] h-[45px] rounded-[22px] border-none outline-none text-white text-[15px] font-bold max-sm:text-[13px] max-sm:h-[35px]"
          onClick={() => handleStartOffer()}
        >
          Start Offer
        </button>
      </div>
    </div>
  );
};

export default OfferCard;
