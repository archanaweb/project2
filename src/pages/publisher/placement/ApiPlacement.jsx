import { useEffect, useState } from "react";
import PageHeading from "../../../components/publisher/PageHeading";
import { usePlacementApikeySettingMutation } from "../../../services/publisher/placement";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { setPlacementDetail } from "../../../features/publisher/placements";

const ApiPlacement = () => {

  const [placementApikeySetting, {isLoading}] = usePlacementApikeySettingMutation();
  const {placementDetail} = useSelector((store) => store.publisherPlacements);
  const {userData} = useSelector((store) => store.publisherUserData);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if(!placementDetail?._id){
      navigate('/placements');
    }
  }, [isLoading])

  const [isChecked, setIsChecked] = useState(placementDetail?.api_key_status == 1 ? true : false);

  const handleToggle = async() => {
    await setIsChecked(!isChecked);
    handleApikeyWithStatus();
  };


  const generateApiKey = async() => {
    try {
      var formData = {};
  
      formData.appId = placementDetail?._id;
  
      const response = await placementApikeySetting(formData).unwrap();
      console.log('response: ', response);
  
      // toast.success(response.message);
      dispatch(setPlacementDetail(response.data));
    } catch (error) {
      console.log('Error: ', error);
      toast.error(error.data.message);
    }
  }

  const handleApikeyWithStatus = async () => {
    try {
      var formData = {};

      formData.appId = placementDetail?._id;
      formData.api_key_status = isChecked ? 0 : 1;

      const response = await placementApikeySetting(formData).unwrap();
      console.log('response: ', response);

      // toast.success(response.message);
      dispatch(setPlacementDetail(response.data));
    } catch (error) {
      console.log('Error: ', error);
      toast.error(error.data.message);
    }
  } 

  return (
    <div>
      <PageHeading headingText={"Request API Key"} />
      <p className="text-sm">
        Customize the style and appearance of your Offer Wall integration to
        match the look of your app, game, or website.
      </p>

      <div className="mt-6">
        <div className="text-[15px] font-medium mb-3 flex items-center gap-2">
          Publisher ID: <span className="font-semibold">{userData?.user.uid}</span>
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              value=""
              className="sr-only peer"
              checked={isChecked}
              onChange={handleToggle}
            />
            <div
              className={`relative w-11 h-6 rounded-full peer peer-focus:ring-4 peer-focus:ring-orange-300 peer-checked:bg-[#FF5300] ${
                isChecked ? "bg-orange-600" : "bg-gray-200"
              }`}
            >
              <div
                className={`absolute top-0.5 start-[2px] bg-white border-gray-300 border rounded-full h-5 w-5 transition-all ${
                  isChecked ? "translate-x-full" : ""
                }`}
              />
            </div>
            <span className="ms-1 text-sm font-medium text-gray-900 ">
              {isChecked ? "ON" : "OFF"}
            </span>
          </label>
        </div>
        <p className="text-[15px] font-medium">
          API key:{" "}
          <code className="text-[.875em] text-[#d63384] break-words">
            {placementDetail?.api_key ?? 'No api key found!'}
          </code>
        </p>

        <div className="max-w-[700px] mx-auto mt-12">
          <button
            type="button"
            className="h-[35px] md:h-[45px] flex items-center justify-center bg-[#FF5300] shadow-[3px_2px_8px_0px_#FFFFFFCC] hover:shadow-[-3px_2px_5px_0px_#FF641A33] w-full text-white text-[15px] font-medium rounded-full"
            onClick={generateApiKey}
          >
            Request API Key
          </button>
          <p className="text-[13px] md:text-[15px] font-normal text-[#1E1E1E] text-center mt-6">
            Warning: Generating a new API key will render your current key
            invalid
          </p>
        </div>
      </div>
    </div>
  );
};

export default ApiPlacement;
