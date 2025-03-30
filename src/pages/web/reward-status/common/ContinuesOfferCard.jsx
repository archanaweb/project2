import { useState } from "react";
import JamSvg from "../../../../components/icons/JamSvg";
import ChevronDownSVG from "../../../../components/icons/ChevronDownSVG";
import ChevronUpSVG from "../../../../components/icons/ChevronUpSVG";
import { truncateString } from "../../../../utils/truncateString";
import EventList from "./EventList";

const ContinuesOfferCard = ({ continuesOfferDetails }) => {
  const [showEvent, setShowEvent] = useState(false);

  const defaultImage =
    "https://main-p.agmcdn.com/jq4yquKk4Y2n8uLZO4C6WyxFGBe0buNo8S82Pgh3.webp";

  const events = continuesOfferDetails.offer_events;

  console.log('continuesOfferDetails: ', continuesOfferDetails);

  const completedEventIds = new Set(
    continuesOfferDetails.completedEvent?.map((e) => e._id) || [
      "67e682d0917c88655f153bf7",
    ]
  );

  return (
    <div className="bg-white w-full p-[14px] max-sm:p-[8px] rounded-[10px] border border-[#f3f3f3] flex flex-col gap-[10px]">
      {/* header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center max-sm:items-start gap-4 max-sm:gap-2">
          {/* image */}
          <div className="min-w-[60px] h-[60px] max-w-[60px] rounded-[10px] overflow-hidden">
            <img
              src={continuesOfferDetails?.offer_preview ?? defaultImage}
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

        {events?.length > 0 && (
          <button
            type="button"
            className="p-2 text-[#4A4A4A] transition-transform duration-300 ease-in-out"
            onClick={() => setShowEvent(!showEvent)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="10"
              viewBox="0 0 20 10"
              fill="none"
              className={`transition-transform duration-300 ease-in-out ${
                showEvent ? "rotate-180" : "rotate-0"
              }`}
            >
              <path
                d="M18 2L10 8L2 2"
                stroke="#4A4A4A"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Event Progress Bar */}
      {events?.length > 0 && (
        <div className="shadow-sm bg-[#E6E6E6] h-2 w-full rounded-full mt-6 max-sm:mt-3 relative">
          {/* Completed progress bar */}
          <div
            className="absolute top-0 left-0 h-full bg-[#FF641A] z-0 transition-all duration-300"
            style={{
              width: `${(completedEventIds.size / events.length - 1) * 100}%`,
            }}
          ></div>

          {events.map((item, index) => {
            const isActive = completedEventIds.has(item._id);
            const leftPercentage =
              index === 0
                ? "-1px"
                : index === events.length - 1
                ? "99%"
                : `${(index / (events.length - 1)) * 100}%`;

            return (
              <span
                key={index + "progress_bar"}
                className={`h-4 w-4 rounded-full bg-[${
                  isActive ? "#FF641A" : "#E6E6E6"
                }] block absolute top-1/2 -translate-y-1/2`}
                style={{ left: leftPercentage }}
              ></span>
            );
          })}
        </div>
      )}

      {/* event detail */}
      <div
        className={`transition-[max-height,opacity,visibility] duration-700 ease-in-out overflow-hidden ${
          showEvent
            ? "max-h-[1000px] opacity-100 visible"
            : "max-h-0 opacity-0 invisible"
        }`}
      >
        <EventList
          completedEventIds={completedEventIds ?? []}
          events={events ?? []}
        />
      </div>
    </div>
  );
};

export default ContinuesOfferCard;
