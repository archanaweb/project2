import LiveSurveyCard from "./LiveSurveyCard";
import TabNavigation from "./common/TabNavigation";
import DemographyModal from "./common/DemographyModal";
import DeviceChanger from "./common/DeviceChanger";
import { useSelector } from "react-redux";
import Offers from "./Offers";
import Surveys from "./Surveys";
import Ads from "./Ads";

const Offerwall = () => {
  const { isDemographyModal, tab } = useSelector(
    (store) => store.offerwall
  );
  

  return (
    <div className="max-w-[1280px] mx-auto px-4 max-sm:px-2 relative">
      {/* Tab navigation */}
      <TabNavigation />

      {/* device changer */}
      <DeviceChanger />

      <div className="flex flex-col gap-4 pb-8">
        {/* offerwall cards */}
        {tab === "Offers" ? (
          <Offers />
        ) : tab === "Surveys" ? (
          <Surveys />
        ) : tab === "Live Surveys" ? (
          <LiveSurveyCard />
        ) : tab === "Ads" ? (
          <Ads />
        ) : (
          // <OfferwallLoading />
          null
        )}
      </div>

      {/* Demography Modal */}
      {isDemographyModal && <DemographyModal />}
    </div>
  );
};

export default Offerwall;

// function OfferwallLoading() {
//   return (
//     <div className="bg-white w-full p-[14px] max-sm:p-[8px] rounded-[10px] gap-[10px] min-h-[200px] shadow-inner flex flex-col items-center justify-center">
//       <Riple color="#ff5300" size="medium" text="" textColor="" />
//     </div>
//   );
// }
