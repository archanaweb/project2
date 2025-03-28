import { useEffect } from "react";
import { useGetRewardStatusOffersMutation } from "../../../services/web/reward-status";
import { OfferwallLoading } from "../offerwall/common/OfferwallLoading";
import ContinuesOfferCard from "./common/ContinuesOfferCard";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setContinuesOffers } from "../../../features/web/rewardScreenSlice";
// import RecordNotFound from "../../../components/web/RecordNotFound";
import { useSearchParams } from "react-router-dom";
import OfferwallError from "../offerwall/common/OfferwallError";

const ConitnueOffers = () => {
  const {conituesOffers} = useSelector((store) => store.rewardScreen); 
  const [getRewardStatusOffers, { isLoading }] = useGetRewardStatusOffersMutation();

  const dispatch = useDispatch();

  const [searchParams] = useSearchParams();
  const pubId = searchParams.get('pubId');
  const sid = searchParams.get('SID');
  const appId = searchParams.get('appId');

  const fetchConituesOffers = async () => {
    try {
      const response = await getRewardStatusOffers({
        pubid: pubId ?? '',
        sid: sid ?? '',
        status: "continue",
        app_id: appId
      }).unwrap();

      dispatch(setContinuesOffers(response.data?.offers));
      console.log("response: ", response);

      // toast.success(response.message);
    } catch (error) {
      console.log("Error: ", error.message);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchConituesOffers();
  }, []);

  if (isLoading) {
    return <OfferwallLoading />;
  }

  if(conituesOffers.length === 0){
    return (
      <OfferwallError error={'We couldnt find any offer or survey for your profile.'} />
    )
  }

  return (
    conituesOffers?.map((item) => {
      return (
        <ContinuesOfferCard key={item._id} continuesOfferDetails={item} />
      )
    })
  );
};

export default ConitnueOffers;
