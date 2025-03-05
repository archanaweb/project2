import { useLocation, useNavigate } from "react-router-dom";
import Tracker from "../../../components/web/Tracker";
import { useEffect } from "react";
import 'react-toastify/dist/ReactToastify.css';
import { useClickOfferMutation } from "../../../services/web/offerwall";
import { toast } from "react-toastify";

const ClickOffer = () => {
  const [clickOffer, {isLoading}] = useClickOfferMutation();


  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const values = {
    offer_id: queryParams.get('offer_id'),
    uid: queryParams.get('uid'),
    ip: queryParams.get('ip'),
    sid: queryParams.get('sid'),
    sid2: queryParams.get('sid2'),
    sid3: queryParams.get('sid3'),
    sid4: queryParams.get('sid4'),
    sid5: queryParams.get('sid5'),
    app_id: queryParams.get('app_id'),
    credits: queryParams.get('credits'),
  };

  useEffect(() => {
    if (!values.offer_id || !values.ip || !values.credits || !values.uid || !values.sid) {
      navigate('/offerwall');
    }
    handleStartOffer();
  }, []);

  const handleStartOffer = async() => {
    try {
      const response = await clickOffer(values).unwrap();
      console.log('response: ', response);
      window.location = response.data?.clickLink;
      toast.success(response.message);
    } catch (error) {
      console.log('Error: ', error.message);
      toast.error(error.message);
    }
  }

  return (
    <Tracker />
  );
};

export default ClickOffer;
