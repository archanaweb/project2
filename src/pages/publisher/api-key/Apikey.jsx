import { toast } from "react-toastify";
import Loading from "../../../components/Loading";
import PageHeading from "../../../components/publisher/PageHeading";
import { useGenerateApikeyMutation, useGetApikeyQuery } from "../../../services/publisher/api-key"; 

const ApiKey = () => {
  const { data, isGetApiKeyLoading } = useGetApikeyQuery();
  const [generateApikey, {isGenerateApiKeyLoading}] = useGenerateApikeyMutation();


  console.log('data: ', data);
  

  if (isGetApiKeyLoading || isGenerateApiKeyLoading) {
    return <Loading />;
  }

  const handleRequestApiKey = async() => {
    try {
      const response = await generateApikey().unwrap();
      console.log('response: ', response);
      toast.success(response.message);
    } catch (error) {
      console.log('Error: ', error.message);
      toast.error(error.message);   
    } 
  };  

  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      <PageHeading headingText={"Request Api Key"} />

      <div className="h-[70vh] mt-6">
        <p className="text-[15px] font-medium mb-3">
          Publisher ID: <span className="font-semibold">1012</span>
        </p>

        {/* Display API key or fallback message */}
        <p className="text-[15px] font-medium">
          API key:{" "}
          <code className="text-[.875em] text-[#d63384] break-words">
            {data?.message || "No API key available"}
          </code>
        </p>

        <div className="max-w-[700px] mx-auto mt-12">
          {/* Request API Key Button */}
          <button
            type="button"
            onClick={handleRequestApiKey}
            className="h-[35px] md:h-[45px] flex items-center justify-center bg-[#FF5300] shadow-[3px_2px_8px_0px_#FFFFFFCC] hover:shadow-[-3px_2px_5px_0px_#FF641A33] w-full text-white text-[15px] font-medium rounded-full"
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

export default ApiKey;
