import { useEffect, useState } from "react";
import { handleDemographyModal } from "../../../../features/web/offerwallSlice";
import { Link, useSearchParams } from "react-router-dom";
import CloseSVG from "../../../../components/icons/CloseSVG";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useGetDemographyQuestionsMutation } from "../../../../services/web/offerwall";
import DemographyQuestionnaire from "./DemographyQuestionnaire";
import DemographyLoading from "./DemographyLoading";

const DemographyModal = () => {
  const [getDemographyQuestions, { isLoading: isDemographyQuestionsLoading }] =
    useGetDemographyQuestionsMutation();
  const dispatch = useDispatch();

  const [isAgree, setIsAgree] = useState(false);
  const [demographyQuestions, setDemographyQuestions] = useState({});
  const [isDemographyDone, setIsDemographyDone] = useState(false); 

  const [searchParams] = useSearchParams();
  const pubId = searchParams.get('pubId');
  const sid = searchParams.get('SID');

  useEffect(() => {
    fetchDemographyQuestions();
  }, [isDemographyDone])


  const fetchDemographyQuestions = async () => {
    try {
      const response = await getDemographyQuestions({
        pubid: pubId,
        sid: sid,
      }).unwrap();

      console.log("response: ", response);
      setDemographyQuestions(response.data.questions);
      if(response.data.demographyBit == 1){
        setIsAgree(true);
      }
      if(response.data.remainingQuestion == 0){
        setIsDemographyDone(true);
      }
    } catch (error) {
      console.log("Error: ", error.message);
      toast.error(error.message);
    }
  };

  return (
    <div className="fixed top-0 left-0 bg-[rgba(0,0,0,0.3)] h-full w-full offerwall_modal_scroll flex items-center justify-center px-4"
    onClick={() => dispatch(handleDemographyModal())}
    >
      <div className="max-w-4xl mx-auto bg-[#ff9a6a] relative sm:p-8 max-sm:py-8 max-sm:px-4"
      onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="absolute right-4 top-4 bg-[#E5E5E5] border-none outline-none min-w-[30px] min-h-[30px] rounded-full flex items-center justify-center"
          onClick={() => dispatch(handleDemographyModal())}
        >
          <CloseSVG classes={"size-4"} />
        </button>

        <h4 className="font-semibold text-[18px] text-center">{`Let's Get Started`}</h4>

        {
        isDemographyQuestionsLoading ? (
          <div className="w-[600px] max-md:w-full m-[2rem_auto] sm:p-8 max-sm:p-4 bg-white rounded-[14px] overflow-hidden relative min-h-80">
          <DemographyLoading />
          </div>
        )
        : !isAgree ? (
          <div className="md:w-[85%] max-md:w-full m-[2rem_auto] bg-white rounded-[14px] sm:p-8 max-sm:p-4">
            <p className="text-[15px] max-sm:text-[3vw]">
              The protection of your personal data is very important to us and
              all information is treated in strict confidence! We, OTMR Survey
              (OPC) PVT LTD, are collecting the following technical data: IP
              addresses, device IDs, cookies and additional user data you
              entered to qualify for surveys (e.g. demographic information,
              lifestyle information and other interests). All data is always
              processed anonymously.
              <br />
              <br />
              Click here to see our full{" "}
              <Link to={"/privacy"} className="text-blue-500 font-semibold">
                privacy policy
              </Link>
              <br />
            </p>

            <div className="flex justify-center gap-4 mt-6">
              <button
                type="button"
                className="py-3 px-6 bg-black text-white rounded-full text-[15px] max-sm:text-[3vw]"
                onClick={() => dispatch(handleDemographyModal())}
              >
                No, I do not agree
              </button>
              <button
                type="button"
                className="py-3 px-6 bg-black text-white rounded-full text-[15px] max-sm:text-[3vw]"
                onClick={() => {
                  setIsAgree(true);
                }}
              >
                Yes, I agree
              </button>
            </div>
          </div>
        ) : isDemographyDone ? (
          <div className="md:w-[85%] max-md:w-full m-[2rem_auto] bg-white rounded-[14px] sm:p-8 max-sm:p-4">
            <div className="flex flex-col gap-4 items-center">
              <iframe src="https://lottie.host/embed/8d629425-445f-4016-961e-5203e9fa9729/jop1anwfu6.json"></iframe>
              <p className="text-[15px] max-sm:text-[3vw]">Woho ! You are genius 👏 Always Read the question before you answer.</p>
            </div>
          </div>
        ) :  (
          <DemographyQuestionnaire demographyQuestions={demographyQuestions} setIsDemographyDone={setIsDemographyDone} />
        )}
      </div>
    </div>
  );
};

export default DemographyModal;
