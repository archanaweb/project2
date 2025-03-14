import EventBulletSVG from "../../../../components/icons/EventBulletSVG";

const EventItem = ({ eventDetail }) => {
  return (
    <div className="flex flex-col gap-[5px] mt-4">
      <div className="flex items-center justify-between min-h-[45px] bg-[#fff3ec] rounded-[24.5px] px-[10px] py-0 max-sm:gap-[10px]">
        <div className="flex items-center gap-[1rem] max-sm:gap-[5px] flex-grow min-w-0">
          <span>
            <EventBulletSVG />
          </span>
          <p
            className="text-[15px] font-medium m-0 max-sm:text-[12px] whitespace-nowrap overflow-x-scroll"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {eventDetail.event_name ?? ""}
          </p>
        </div>
        <button
          type="button"
          className="border-2 border-[#FF641A] min-h-[35px] min-w-[144px] rounded-[22.5px] bg-[#FFF3EC] shadow-[3px_2px_8px_0px_#FFFFFFCC,_-3px_2px_5px_0px_#FF641A33] text-[#FF5300] font-montserrat flex items-center justify-center gap-[10px] text-[15px] font-medium leading-[18.29px] px-[14px] max-sm:text-[12px] max-sm:min-w-fit max-sm:gap-[2px]"
        >
          <span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 22"
              fill="none"
              className="size-6 max-sm:size-4"
            >
              <g clipPath="url(#clip0_7_2052)">
                <path
                  d="M9.52655 0L0.00292969 5.50022V16.4998L9.52917 22L19.0554 16.4998V5.50022L9.52655 0Z"
                  fill="#FF874D"
                ></path>
                <path
                  d="M9.52655 11.0004V0L0.00292969 5.50022L9.52655 11.0004Z"
                  fill="#FF641A"
                ></path>
                <path
                  d="M0.00268555 5.50024V16.5007L9.52893 11.0005L0.00268555 5.50024Z"
                  fill="#D94600"
                ></path>
                <path
                  d="M19.0526 5.50024L9.52637 11.0005L19.0526 16.5007V5.50024Z"
                  fill="#FF5200"
                ></path>
                <path
                  d="M9.5263 11.0005L0.00268555 16.5007L9.52893 22.0009L9.5263 11.0005Z"
                  fill="#FF5300"
                ></path>
                <path
                  d="M9.52637 22.0009L19.0526 16.5007L9.52637 11.0005V22.0009Z"
                  fill="#FF874D"
                ></path>
                <path
                  d="M14.903 14.1037V7.89523L9.5262 4.79102L4.14941 7.89523V14.1037L9.5262 17.2079L14.903 14.1037Z"
                  fill="#FF874D"
                ></path>
                <path
                  d="M14.9032 14.1038V7.89533L9.52637 4.79199V17.208L14.9032 14.1038Z"
                  fill="#FF6E28"
                ></path>
              </g>
              <defs>
                <clipPath id="clip0_7_2052">
                  <rect width="19.0525" height="22" fill="white"></rect>
                </clipPath>
              </defs>
            </svg>
          </span>
          <span>{eventDetail.event_payout.toFixed(2) ?? 0.0}</span>
        </button>
      </div>
    </div>
  );
};

export default EventItem;
