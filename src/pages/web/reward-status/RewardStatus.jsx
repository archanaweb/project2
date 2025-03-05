import { useState } from "react";
import useMediaQuery from "../../../hooks/use-media-query";
import ConitnueOffers from "./ConitnueOffers";
import CompletedOffers from "./CompletedOffers";
import RewardScreenPagination from "./common/RewardScreenPagination";

const tabs = ["Continue", "Completed"];

const RewardStatus = () => {
  const [tab, setTab] = useState(tabs[0]);

  const media500px = useMediaQuery("(max-width: 500px)");

  return (
    <div className="max-w-[1280px] mx-auto px-4 max-sm:px-2 relative">
      {/* Tab navigation */}
      <div className="m-[2rem_0]">
        <div
          className={`mx-auto w-[320px] max-sm:w-[200px] ${
            media500px ? "h-[44px]" : "h-[62px]"
          } border border-[#1E1E1E] rounded-[31px] flex items-center justify-around gap-[3px] px-[10px] max-sm:px-[5px]`}
        >
          {tabs.map((item) => (
            <button
              key={item}
              className={`font-medium border-0 outline-0   ${
                media500px
                  ? "text-[3vw] h-[36px] w-[92px]"
                  : "text-[15px] w-[152px] h-[45px] leading-[19px]"
              } flex items-center justify-center rounded-[22.5px] transition ease-[0.35s] ${
                tab === item
                  ? "bg-[#FF641A] text-white"
                  : "bg-[#fff] text-[#1E1E1E]"
              } hover:bg-[#FF641A] hover:text-white`}
              onClick={() => setTab(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Alert Note */}
      {
        tab === "Continue" && (
          <div className="p-[8px_1rem_8px_3rem] bg-[#FFA5A5] m-[0_auto_1rem]">
            <div className="flex items-center gap-4">
              <img src="/alert-icon.png" alt="opinion_alert_icon" />
              <p className="text-[15px] font-medium">
                <strong>Note!</strong> Certain offers may require up to 30 days for
                the final crediting process. Rest assured, upon completion of all
                events, the entirety of pending credits will be credited to you
                following review by the advertiser.
              </p>
            </div>
          </div>
        )
      }

      <div className="flex flex-col gap-4 pb-8">
        {/* offerwall cards */}
        {tab === "Completed" ? (
          <CompletedOffers />
        ) : tab === "Continue" ? (
          <ConitnueOffers />
        ) : null}

        <RewardScreenPagination />
      </div>
    </div>
  );
};

export default RewardStatus;
