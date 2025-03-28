import { useEffect } from "react";
import { OfferwallLoading } from "../offerwall/common/OfferwallLoading";
import CompletedOfferCard from "./common/CompletedOfferCard";
import { useDispatch, useSelector } from "react-redux";
import { setCompletedOffers } from "../../../features/web/rewardScreenSlice";
import { toast } from "react-toastify";
import { useGetRewardStatusOffersMutation } from "../../../services/web/reward-status";
import RecordNotFound from "../../../components/web/RecordNotFound";
import { useSearchParams } from "react-router-dom";
import OfferwallError from "../offerwall/common/OfferwallError";


const CompletedOffers = () => {
  const {completedOffers} = useSelector((store) => store.rewardScreen); 
  const [getRewardStatusOffers, { isLoading }] = useGetRewardStatusOffersMutation();

  const dispatch = useDispatch();

  const [searchParams] = useSearchParams();
  const pubId = searchParams.get('pubId');
  const sid = searchParams.get('SID');
  const appId = searchParams.get('appId');

  const fetchCompletedOffers = async () => {
    try {
      const response = await getRewardStatusOffers({
        pubid: pubId ?? '',
        sid: sid ?? '',
        status: "completed",
        app_id: appId
      }).unwrap();

      dispatch(setCompletedOffers(response.data?.offers));
      console.log("response: ", response);

      // toast.success(response.message);
    } catch (error) {
      console.log("Error: ", error.message);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchCompletedOffers();
  }, []);

  if (isLoading) {
    return <OfferwallLoading />;
  }

  if(completedOffers.length === 0){
    return (
      <OfferwallError error={'We couldnt find any offer or survey for your profile.'} />
    )
  }
  
  return (
    completedOffers?.map((item) => {
      return (
        <CompletedOfferCard key={item._id} completedOfferDetails={item} />
      )
    })

  );
};

export default CompletedOffers;
