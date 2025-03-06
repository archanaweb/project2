import GetStarted from "./GetStarted"
import { useSelector } from "react-redux"
import OfferWallSetup from "./OfferWallSetup"
import AllOffers from "./AllOffers";
import OffersByCategories from "./OffersByCategories";
import PaginateOffers from "./PaginateOffers";
import TargetCountries from "./TargetCountries";
import TargetDevices from "./TargetDevices";
import SpecificOffer from "./SpecificOffer";
import Postback from "./Postback";
import { useEffect } from "react";

const GetDocs = () => {
  const {activeSection} = useSelector((store) => store.getDocs);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", 
    });
  }, [activeSection]);

  return (
    <div>

        {
          activeSection === 'Get Started' ? (
            <GetStarted />
          ) : activeSection === 'Offer Wall Setup' ? (
            <OfferWallSetup />
          ) : activeSection === 'All Offers (GET)' ? (
            <AllOffers />
          ) : activeSection === 'Offers by Categories (GET)' ? (
            <OffersByCategories />
          ) : activeSection === 'Paginate Offer (GET)' ? (
            <PaginateOffers />
          ) : activeSection === 'Target Countries (GET)' ? (
            <TargetCountries />
          ) : activeSection === 'Target Devices (GET)' ? (
            <TargetDevices />
          ) : activeSection === 'Specific Offer (GET)' ? (
            <SpecificOffer />
          ) : activeSection === 'Postback (GET)' ? (
            <Postback />
          ) : null
        }


    </div>
  )
}

export default GetDocs