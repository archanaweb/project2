import { truncateString } from "../../../../utils/truncateString";

const CompletedOfferCard = ({ completedOfferDetails }) => {
  console.log("completedOfferDetails: ", completedOfferDetails);
  const defaultImage = "https://main-p.agmcdn.com/jq4yquKk4Y2n8uLZO4C6WyxFGBe0buNo8S82Pgh3.webp";
  return (
    <div className="bg-white w-full p-[14px] max-sm:p-[8px] rounded-[10px] border border-[#f3f3f3] flex flex-col gap-[10px]">
      {/* header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center max-sm:items-start gap-4 max-sm:gap-2">
          {/* image */}
          <div className="min-w-[60px] h-[60px] max-w-[60px] rounded-[10px] overflow-hidden">
            <img
              src={completedOfferDetails?.preview ?? defaultImage}
              alt=""
              className="w-full object-cover"
            />
          </div>
          {/* detail */}
          <div className="flex flex-col gap-[5px]">
            <h3 className="text-[18px] font-bold max-sm:text-[12px]">
              {completedOfferDetails?.offer_name ?? "Magnet Miner"}
            </h3>
            <p className="text-[15px] font-medium max-sm:text-[11px]">
              {completedOfferDetails?.offer_description
                ? truncateString(completedOfferDetails?.offer_description, 100)
                : "No Description found!"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompletedOfferCard;
