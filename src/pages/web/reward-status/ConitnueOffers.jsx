import { useEffect } from "react";
import { useGetRewardStatusOffersMutation } from "../../../services/web/reward-status";
import { OfferwallLoading } from "../offerwall/common/OfferwallLoading";
import ContinuesOfferCard from "./common/ContinuesOfferCard";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setContinuesOffers } from "../../../features/web/rewardScreenSlice";
import RecordNotFound from "../../../components/web/RecordNotFound";

const ConitnueOffers = () => {
  const {conituesOffers} = useSelector((store) => store.rewardScreen); 
  const [getRewardStatusOffers, { isLoading }] = useGetRewardStatusOffersMutation();

  const dispatch = useDispatch();

  const fetchConituesOffers = async () => {
    try {
      const response = await getRewardStatusOffers({
        pubid: "6707610d99feab84d1013334",
        sid: "testing",
        status: "continue",
      }).unwrap();

      dispatch(setContinuesOffers(response.data?.offers));
      console.log("response: ", response);

      toast.success(response.message);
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
      <RecordNotFound />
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
