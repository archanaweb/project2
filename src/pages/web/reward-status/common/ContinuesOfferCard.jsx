import { useState } from "react";
import JamSvg from "../../../../components/icons/JamSvg";
import ChevronDownSVG from "../../../../components/icons/ChevronDownSVG";
import ChevronUpSVG from "../../../../components/icons/ChevronUpSVG";
import { truncateString } from "../../../../utils/truncateString";

const ContinuesOfferCard = ({ continuesOfferDetails }) => {
  console.log("continuesOfferDetails: ", continuesOfferDetails);

  const [showEvent, setShowEvent] = useState(false);

  const defaultImage =
    "https://main-p.agmcdn.com/jq4yquKk4Y2n8uLZO4C6WyxFGBe0buNo8S82Pgh3.webp";

  const events = continuesOfferDetails.offer_adgatemedia_events;

  return (
    <div className="bg-white w-full p-[14px] max-sm:p-[8px] rounded-[10px] border border-[#f3f3f3] flex flex-col gap-[10px]">
      {/* header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center max-sm:items-start gap-4 max-sm:gap-2">
          {/* image */}
          <div className="min-w-[60px] h-[60px] max-w-[60px] rounded-[10px] overflow-hidden">
            <img
              src={continuesOfferDetails?.preview ?? defaultImage}
              alt=""
              className="w-full object-cover"
            />
          </div>
          {/* detail */}
          <div className="flex flex-col gap-[5px]">
            <h3 className="text-[18px] font-bold max-sm:text-[12px]">
              {continuesOfferDetails?.offer_name ?? "Magnet Miner"}
            </h3>
            <p className="text-[15px] font-medium max-sm:text-[11px]">
              {continuesOfferDetails?.offer_description
                ? truncateString(continuesOfferDetails?.offer_description, 100)
                : "No Description found!"}
            </p>
          </div>
        </div>

        {continuesOfferDetails?.offer_adgatemedia_events && (
          <button
            type="button"
            className="p-2"
            onClick={() => setShowEvent(!showEvent)}
          >
            {showEvent ? <ChevronUpSVG /> : <ChevronDownSVG />}
          </button>
        )}
      </div>

      {/* event progress bar */}
      {continuesOfferDetails?.adgatemedia_events && (
        <div className="shadow-sm bg-[#E6E6E6] h-2 w-full rounded-full mt-6 max-sm:mt-3 relative ">
          <div className="absolute top-0 left-0 h-full w-[25%] bg-[#FF641A] z-0"></div>

          <span className="h-4 w-4 rounded-full bg-[#FF641A] block absolute top-1/2 left-0 -translate-y-1/2"></span>
          <span className="h-4 w-4 rounded-full bg-[#E6E6E6] block absolute top-1/2 left-[25%] -translate-y-1/2"></span>
          <span className="h-4 w-4 rounded-full bg-[#E6E6E6] block absolute top-1/2 left-[50%] -translate-y-1/2"></span>
          <span className="h-4 w-4 rounded-full bg-[#E6E6E6] block absolute top-1/2 left-[75%] -translate-y-1/2"></span>
          <span className="h-4 w-4 rounded-full bg-[#E6E6E6] block absolute top-1/2 right-0 -translate-y-1/2"></span>
        </div>
      )}

      {/* event detail */}
      {showEvent &&
        events?.map((item) => {
            console.log('item: ', item);
            
          return (
            <div
              key={item.id}
              className="mt-6 max-sm:mt-3 flex justify-between flex-wrap gap-4"
            >
              <div className="min-w-[350px] max-w-[40%] max-sm:min-w-full max-sm:max-w-full">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-4 max-sm:gap-2">
                    <span className="bg-[#FF641A] block h-[25px] w-[25px]  max-sm:w-[20px] max-sm:h-[20px] rounded-full border-[3px] max-sm:border-2px border-[#E6E6E6]"></span>
                    <p className="text-[15px] font-normal max-sm:text-[11px]">
                        {item.name ?? ''}
                    </p>
                  </div>

                  <div className="border-2 border-[#FF641A] w-[144px] rounded-full flex items-center gap-3 bg-[#FFF3EC] px-4 h-[35px]">
                    <JamSvg />
                    <span>0.00</span>
                  </div>
                </div>
              </div>
              <div className="min-w-[350px] max-w-[40%] max-sm:min-w-full max-sm:max-w-full">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-4 max-sm:gap-2">
                    <span className="bg-[#E6E6E6] block h-[25px] w-[25px] max-sm:w-[20px] max-sm:h-[20px] rounded-full border-[3px] max-sm:border-2px border-[#E6E6E6]"></span>
                    <p className="text-[15px] font-normal max-sm:text-[11px]">
                      Play The Parachute !
                    </p>
                  </div>

                  <div className="border-2 border-[#FF641A] w-[144px] rounded-full flex items-center gap-3 bg-[#FFF3EC] px-4 h-[35px]">
                    <JamSvg />
                    <span>0.00</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default ContinuesOfferCard;
