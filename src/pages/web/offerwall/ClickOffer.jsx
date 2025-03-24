import { useLocation, useNavigate } from "react-router-dom";
import Tracker from "../../../components/web/Tracker";
import { useEffect } from "react";
import 'react-toastify/dist/ReactToastify.css';
import { useClickOfferMutation } from "../../../services/web/offerwall";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { fetchIP, setNotSupportedOffer } from "../../../features/web/offerwallSlice";
import useDeviceType from "../../../hooks/use-device-type";

const ClickOffer = () => {
  const [clickOffer, {isLoading}] = useClickOfferMutation();
  const { ip } = useSelector((store) => store.offerwall)


  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const deviceType = useDeviceType();

  const queryParams = new URLSearchParams(location.search);
  const values = {
    offer_id: queryParams.get('offer_id'),
    uid: queryParams.get('uid'),
    ip: ip ?? queryParams.get('ip'),
    sid: queryParams.get('sid'),
    sid2: queryParams.get('sid2'),
    sid3: queryParams.get('sid3'),
    sid4: queryParams.get('sid4'),
    sid5: queryParams.get('sid5'),
    app_id: queryParams.get('app_id'),
    credits: queryParams.get('credits'),
    offer_device: '' 
  };
  

  useEffect(() => {
    if (!ip) {
      dispatch(fetchIP());
    }
  }, [dispatch, ip]);
  useEffect(() => {
    if (!values.offer_id || !values.uid || !values.sid) {
      navigate(`/offerwall?pubId=${values.uid}&SID=${values.sid}&appId=${values.app_id}`);
    }
    handleStartOffer();
  }, []);

  const handleStartOffer = async() => {
    try {

      if(values.offer_device == ''){
        values.offer_device = deviceType;
      }
      toast.success(`Offer_device: ${values.offer_device}`);
      const response = await clickOffer(values).unwrap();
      console.log('response: ', response);
      if(response.message === 'not-supported'){
        dispatch(setNotSupportedOffer(response.data));
        toast.error('You deviced or country is not supported.');
        // navigate(`/not-supported?pubId=${values.uid}&SID=${values.sid}&appId=${values.app_id}`);
        return false;
      }
      window.location = response.data?.clickLink;
      toast.success(response.message);
    } catch (error) {
      toast.error(error.data.message);
    }
  }

  return (
    <Tracker />
  );
};

export default ClickOffer;
