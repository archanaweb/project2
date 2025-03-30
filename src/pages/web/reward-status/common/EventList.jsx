import JamSvg from "../../../../components/icons/JamSvg";

const EventList = ({ events, completedEventIds = [] }) => {
  const eventList = Array.isArray(events) ? events : [];

  const firstHalf = eventList.slice(0, Math.ceil(eventList.length / 2));
  const secondHalf = eventList.slice(Math.ceil(eventList.length / 2));

  return (
    <div className="mt-6 max-sm:mt-3 flex justify-between flex-wrap gap-4">
      {/* First Half */}
      {firstHalf.length > 0 && (
        <div className="min-w-[350px] max-w-[40%] max-sm:min-w-full max-sm:max-w-full">
          {firstHalf.map((item, index) => {
            const isCompleted = completedEventIds.has(item._id);

            return (
              <div
                key={item.id}
                className={`flex items-center justify-between flex-wrap gap-3 ${
                  index < firstHalf.length - 1 ? "mb-6" : ""
                }`}
              >
                <div className="flex items-center gap-4 max-sm:gap-2">
                  <span
                    className={`block h-[25px] w-[25px] max-sm:w-[20px] max-sm:h-[20px] rounded-full border-[3px] max-sm:border-2px ${
                      isCompleted
                        ? "bg-[#FF641A]"
                        : "bg-[#E6E6E6] border-[#E6E6E6]"
                    }`}
                  ></span>
                  <p className="text-[15px] font-normal max-sm:text-[11px]">
                    {item.event_name ?? ""}
                  </p>
                </div>
                <div className="border-2 border-[#FF641A] w-[144px] rounded-full flex items-center gap-3 bg-[#FFF3EC] px-4 h-[35px]">
                  <JamSvg />
                  <span>
                    {item.event_payout
                      ? item.event_payout < 1
                        ? item.event_payout.toFixed(3)
                        : item.event_payout.toFixed(2)
                      : "0.00"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Second Half */}
      {secondHalf.length > 0 && (
        <div className="min-w-[350px] max-w-[40%] max-sm:min-w-full max-sm:max-w-full">
          {secondHalf.map((item, index) => {
            const isCompleted = completedEventIds.has(item._id);

            return (
              <div
                key={item.id}
                className={`flex items-center justify-between flex-wrap gap-3 ${
                  index < secondHalf.length - 1 ? "mb-6" : ""
                }`}
              >
                <div className="flex items-center gap-4 max-sm:gap-2">
                  <span
                    className={`block h-[25px] w-[25px] max-sm:w-[20px] max-sm:h-[20px] rounded-full border-[3px] max-sm:border-2px ${
                      isCompleted
                        ? "bg-[#FF641A]"
                        : "bg-[#E6E6E6] border-[#E6E6E6]"
                    }`}
                  ></span>
                  <p className="text-[15px] font-normal max-sm:text-[11px]">
                    {item.event_name ?? ""}
                  </p>
                </div>
                <div className="border-2 border-[#FF641A] w-[144px] rounded-full flex items-center gap-3 bg-[#FFF3EC] px-4 h-[35px]">
                  <JamSvg />
                  <span>{item.event_payout ?? "0.00"}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default EventList;
