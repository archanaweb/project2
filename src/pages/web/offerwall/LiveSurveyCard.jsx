import { useDispatch } from "react-redux";
import JamSvg from "../../../components/icons/JamSvg";
import TimerLoadingSVG from "../../../components/icons/TimerLoadingSVG";
import { handleLiveSurveyModal, setLiveSurveysModalDetails } from "../../../features/web/offerwallSlice";

const LiveSurveyCard = ({ surveyDetails }) => {

  const dispatch = useDispatch();
  const handleStartOffer = () => {
      dispatch(setLiveSurveysModalDetails(surveyDetails));
      dispatch(handleLiveSurveyModal());
    }

  return (
    <div className="bg-white w-full p-[14px] max-sm:p-[8px] rounded-[10px] border border-[#f3f3f3] flex flex-col gap-[10px]">
      {/* header */}
      <div className="flex items-center max-sm:items-start gap-4 max-sm:gap-2">
        {/* image */}
        <div className="min-w-[105px] h-[105px] max-w-[105px] max-sm:min-w-[73px] max-sm:max-w-[73px] max-sm:h-[73px] rounded-[10px] overflow-hidden">
          <img
            src={
              surveyDetails.preview != ""
                ? surveyDetails.preview
                : "https://main-p.agmcdn.com/jq4yquKk4Y2n8uLZO4C6WyxFGBe0buNo8S82Pgh3.webp"
            }
            alt=""
            className="w-full object-cover"
          />
        </div>
        {/* detail */}
        <div className="flex flex-col gap-[10px] w-full">
          <div className="flex items-center justify-between">
            <h3 className="text-[18px] font-bold max-sm:text-[12px]">
              {surveyDetails.name ?? ""}
            </h3>

            <div className="px-[5px] border border-[#FF5300] h-[35px] rounded-[5px] bg-[#fff5e5] outline-none uppercase text-[15px] font-medium font-montserrat text-[#FF5300] shadow-[0_4px_9px_0_rgba(0,0,0,0.06)] max-sm:text-[13px] flex items-center justify-center gap-[10px] max-sm:gap-1 max-sm:h-[25px]">
              <TimerLoadingSVG classes={"size-5 max-sm:size-4"} />
              <span>{surveyDetails.loi.toFixed(2) ?? 0.0}</span>
            </div>
          </div>
        </div>
        {/* action */}
      </div>
      <div className="flex items-center gap-4 max-sm:gap-1">
        <button
          type="button"
          className="bg-[#fff3ec] border border-[#ffaa81] h-[45px] flex-[1_1_30%] rounded-[22px] text-[#ff7836] text-[15px] font-medium flex items-center justify-center gap-[10px] shadow-[3px_2px_8px_rgba(0,0,0,0.25)] max-sm:gap-[5px] max-sm:text-[13px] max-sm:h-[35px] p-1"
        >
          <JamSvg classes={"size-5 max-sm:size-4"} />
          <span>{surveyDetails.credits ?? 0.0}</span>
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

export default LiveSurveyCard;
