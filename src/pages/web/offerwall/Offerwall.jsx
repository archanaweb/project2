import TabNavigation from "./common/TabNavigation";
import DemographyModal from "./common/DemographyModal";
import DeviceChanger from "./common/DeviceChanger";
import { useSelector } from "react-redux";
import Offers from "./Offers";
import Surveys from "./Surveys";
import Ads from "./Ads";
import {useSearchParams} from 'react-router-dom';
import LiveSurveys from "./LiveSurveys";
import OfferwallError from "./common/OfferwallError";
import { useState } from "react";

const Offerwall = () => {
  const { isDemographyModal, tab } = useSelector(
    (store) => store.offerwall
  );

  const [page, setPage] = useState(1);
  const [searchParams] = useSearchParams();

  const pubId = searchParams.get('pubId'); 
  const appId = searchParams.get('appId'); 

  if(!pubId){
    return (
      <OfferwallError error={'Invalid Publisher: Publisher ID required.'} />
    )
  }
  if(!appId){
    return (
      <OfferwallError error={'APP ID not found.'} />
    )
  }

  return (
    <div className="max-w-[1280px] mx-auto px-4 max-sm:px-2 relative">
      <p>Push 1</p>
      {/* Tab navigation */}
      <TabNavigation />

      {/* device changer */}
      {
        tab === 'Offers' && (
          <DeviceChanger setPage={setPage}/>
        )
      }

      <div className="flex flex-col gap-4 pb-8">
        {/* offerwall cards */}
        {tab === "Offers" ? (
          <Offers page={page} setPage={setPage}/>
        ) : tab === "Surveys" ? (
          <Surveys />
        ) : tab === "Live Surveys" ? (
          <LiveSurveys />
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

