import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useGetOfferwallSettingQuery } from "../../../services/publisher/offerwall-setting";

const OfferwallKey = () => {
  const {data: offerwallSettingData,  isLoading: isOfferwallSettingLoading} = useGetOfferwallSettingQuery();

  const navigate = useNavigate();

  console.log('data: ', offerwallSettingData);
  

  const [isChecked, setIsChecked] = useState(false);

  useEffect(() => {
    setIsChecked(offerwallSettingData?.data.currency_status ? true : false);
  }, [offerwallSettingData])

  const handleToggle = async() => {
    await setIsChecked(!isChecked);
    // handleApikeyWithStatus();
  };

  // const generateApiKey = async() => {
  //   try {
  //     var formData = {};
  
  //     formData.appId = userData.user._id;
  
  //     const response = await placementApikeySetting(formData).unwrap();
  //     console.log('response: ', response);
  
  //     toast.success(response.message);
  //   } catch (error) {
  //     console.log('Error: ', error);
  //     toast.error(error.message);
  //   }
  // }

  // const handleApikeyWithStatus = async () => {
  //   try {
  //     var formData = {};

  //     formData.appId = userData.user._id;
  //     formData.api_key_status = isChecked ? 0 : 1;

  //     const response = await placementApikeySetting(formData).unwrap();
  //     console.log('response: ', response);

  //     toast.success(response.message);
      

  //   } catch (error) {
  //     console.log('Error: ', error);
  //     toast.error(error.message);
  //   }
  // } 

  return (
    <div className="mt-6">
          <div className="text-[15px] font-medium mb-3 flex items-center gap-2">
            Publisher ID: <span className="font-semibold">1012</span>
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
              {offerwallSettingData?.data.api_key ?? ''}
            </code>
          </p>

          <div className="max-w-[700px] mx-auto mt-12">
            <button
              type="button"
              className="h-[35px] md:h-[45px] flex items-center justify-center bg-[#FF5300] shadow-[3px_2px_8px_0px_#FFFFFFCC] hover:shadow-[-3px_2px_5px_0px_#FF641A33] w-full text-white text-[15px] font-medium rounded-full"
              onClick={() => {}}
            >
              Request API Key
            </button>
            <p className="text-[13px] md:text-[15px] font-normal text-[#1E1E1E] text-center mt-6">
              Warning: Generating a new API key will render your current key
              invalid
            </p>
          </div>
        </div>
  )
}

export default OfferwallKey