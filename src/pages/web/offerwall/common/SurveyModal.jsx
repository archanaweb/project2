import JamSvg from "../../../../components/icons/JamSvg";
import AppleSVG from "../../../../components/icons/AppleSVG";
import CloseSVG from "../../../../components/icons/CloseSVG";
import { handleSurveyModal } from "../../../../features/web/offerwallSlice";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import GetIP from "../../../../hooks/get-ip";
import AndroidSVG from "../../../../components/icons/AndroidSVG";
import ChromeSVG from "../../../../components/icons/ChromeSVG";

const SurveyModal = () => {
  const dispatch = useDispatch();
  const { surveyModalDetails } = useSelector((store) => store.offerwall);
  const [searchParams] = useSearchParams();
  const pubId = searchParams.get("pubId");
  const appId = searchParams.get("appId");
  const sid = searchParams.get("SID");
  const ip = GetIP();

  const handleStartOffer = async () => {
    const values = {
      offer_id: surveyModalDetails._id ?? "",
      uid: pubId,
      ip,
      sid,
      sid2: "",
      sid3: "",
      sid4: "",
      sid5: "",
      credits: surveyModalDetails.credits ?? 0,
    };

    if (appId) {
      values.appId = appId;
    }

    const queryParams = new URLSearchParams(values);
    const url = `/click-offer?${queryParams.toString()}`;

    window.open(url, "_blank", "noopener,noreferrer");
    return;
  };

  return (
    <div className="fixed top-0 left-0 backdrop-sepia-0 bg-white/50 backdrop-blur h-full w-full offerwall_modal_scroll">
      <div className="m-[1.5rem_auto] max-w-[90%] bg-white border border-[#D2D2D266] shadow-[0_4px_9px_0_#0000000F] rounded-[10px] p-6 relative max-sm:m-[1.5rem_10px] max-sm:max-w-full max-sm:px-3">
        <button
          type="button"
          className="absolute right-4 top-4 bg-[#E5E5E5] border-none outline-none min-w-[30px] min-h-[30px] rounded-full flex items-center justify-center"
          onClick={() => dispatch(handleSurveyModal())}
        >
          <CloseSVG classes={"size-4"} />
        </button>

        <div className="pt-6 flex gap-6 max-sm:gap-2 ">
          <div className="min-w-[140px] h-[140px] rounded-[8px] overflow-hidden max-w-[140px] max-sm:min-w-[73px] max-sm:h-[73px] max-sm:max-w-[73px]">
            <img
              src={
                surveyModalDetails.preview ??
                "https://main-p.agmcdn.com/pkH1Igx62ickU12WRcNiyPtZX8zlz8YQ3WBlx42i.gif"
              }
              className="w-full object-fit"
              alt=""
            />
          </div>

          <div className="flex flex-col gap-[10px] w-full">
            <h3 className="text-[20px] font-bold font-montserrat leading-[24.38px] max-sm:text-[16px] max-sm:leading-[19.5px] m-0">
              {surveyModalDetails?.name ?? "Donald&#039;s Empire"}
            </h3>
            <p className="text-[15px] font-montserrat font-normal leading-[18.29px] m-0 text-[#54595E] max-sm:text-[12px] max-sm:leading-[12.63px]">
              {surveyModalDetails.description ?? "No description found!"}
            </p>

            <div className="flex justify-end items-center gap-8 max-sm:hidden">
              <span className="p-3 shadow-md rounded-lg bg-white">
                {surveyModalDetails.browsers === "Android" ? (
                  <AndroidSVG />
                ) : surveyModalDetails.browsers === "IOS" ? (
                  <AppleSVG />
                ) : (
                  <ChromeSVG />
                )}
              </span>
              <button
                type="button"
                className="border-2 border-[#FF641A] min-h-[45px] min-w-[144px] rounded-[22.5px] bg-[#FFF3EC] shadow-[3px_2px_8px_0px_#FFFFFFCC,_-3px_2px_5px_0px_#FF641A33] text-[#FF5300] text-[15px] font-medium font-montserrat leading-[18.29px] flex items-center justify-center gap-[10px]"
              >
                <JamSvg />
                <span>
                  {surveyModalDetails.credits
                    ? surveyModalDetails.credits.toFixed(2)
                    : 0.0}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center gap-8 sm:hidden mt-2">
          <span className="p-2 shadow-md rounded-lg bg-white">
            {surveyModalDetails.browsers === "Android" ? (
              <AndroidSVG />
            ) : surveyModalDetails.browsers === "IOS" ? (
              <AppleSVG />
            ) : (
              <ChromeSVG />
            )}
          </span>
          <button
            type="button"
            className="border-2 border-[#FF641A] min-h-[45px] max-sm:min-h-[35px] min-w-[144px] rounded-[22.5px] bg-[#FFF3EC] shadow-[3px_2px_8px_0px_#FFFFFFCC,_-3px_2px_5px_0px_#FF641A33] text-[#FF5300] text-[15px] max-sm:text-[12px] font-medium font-montserrat leading-[18.29px] flex items-center justify-center gap-[10px]"
          >
            <JamSvg />
            <span>{0.0}</span>
          </button>
        </div>

        <div className="block w-full h-[1px] bg-[#E7E7E7] my-[1.5rem]"></div>

        <div className="flex flex-col relative">
          <div className="bg-[#FFA5A5] flex items-center p-[0.8rem] px-[2rem] gap-[1rem] absolute top-0 left-[-25px] right-[-25px] text-[#FF2F2F] max-sm:text-[12px] max-sm:p-[0.8rem_1rem] max-sm:gap-1 max-sm:left-[-13px] max-sm:right-[-13px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="23"
              height="20"
              viewBox="0 0 23 20"
              fill="none"
            >
              <path
                d="M21.7894 16.4089L13.1599 1.22205C12.9443 0.849982 12.6364 0.541479 12.2669 0.327123C11.8973 0.112767 11.4789 0 11.0531 0C10.6273 0 10.2089 0.112767 9.83937 0.327123C9.46982 0.541479 9.16197 0.849982 8.94633 1.22205L0.316832 16.4089C0.109345 16.7688 0 17.1781 0 17.5949C0 18.0117 0.109345 18.421 0.316832 18.7809C0.529713 19.1552 0.837039 19.4654 1.20727 19.6796C1.57751 19.8938 1.99732 20.0044 2.42363 19.9999H19.6826C20.1086 20.004 20.528 19.8933 20.8979 19.6791C21.2677 19.4649 21.5747 19.1549 21.7874 18.7809C21.9952 18.4212 22.1049 18.012 22.1053 17.5952C22.1056 17.1784 21.9966 16.769 21.7894 16.4089ZM10.2637 7.99999C10.2637 7.78782 10.3469 7.58433 10.4949 7.43431C10.643 7.28428 10.8438 7.2 11.0531 7.2C11.2625 7.2 11.4633 7.28428 11.6113 7.43431C11.7594 7.58433 11.8426 7.78782 11.8426 7.99999V11.9999C11.8426 12.2121 11.7594 12.4156 11.6113 12.5656C11.4633 12.7157 11.2625 12.7999 11.0531 12.7999C10.8438 12.7999 10.643 12.7157 10.4949 12.5656C10.3469 12.4156 10.2637 12.2121 10.2637 11.9999V7.99999ZM11.0531 16.7999C10.8189 16.7999 10.59 16.7295 10.3952 16.5977C10.2005 16.4658 10.0487 16.2784 9.95912 16.0591C9.86949 15.8399 9.84604 15.5986 9.89173 15.3658C9.93742 15.133 10.0502 14.9192 10.2158 14.7514C10.3814 14.5836 10.5924 14.4693 10.8221 14.423C11.0518 14.3767 11.2899 14.4004 11.5063 14.4913C11.7227 14.5821 11.9076 14.7359 12.0377 14.9332C12.1678 15.1306 12.2373 15.3626 12.2373 15.5999C12.2373 15.9182 12.1125 16.2234 11.8904 16.4484C11.6684 16.6735 11.3672 16.7999 11.0531 16.7999Z"
                fill="#FF2F2F"
              ></path>
            </svg>
            <span>Don’t use VPN or any other BOT</span>
          </div>
          <button
            type="button"
            className="mt-[80px] border-0 outline-0 min-w-[320px] w-full h-[45px] rounded-full p-4 flex items-center justify-center bg-[#FF641A] shadow-[-3px_2px_5px_0px_#FF641A33] text-[15px] text-white font-medium max-sm:min-w-0 max-sm:max-h-[35px] max-sm:text-[13px] max-w-[500px] mx-auto"
            onClick={handleStartOffer}
          >
            Earn
          </button>
        </div>
      </div>
    </div>
  );
};

export default SurveyModal;
