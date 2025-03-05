import { useState } from 'react'
import { handleDemographyModal } from '../../../../features/web/offerwallSlice'
import { Link } from 'react-router-dom'
import CloseSVG from '../../../../components/icons/CloseSVG'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import { useGetDemographyQuestionsMutation } from '../../../../services/web/offerwall'
import DemographyQuestionnaire from './DemographyQuestionnaire'

const DemographyModal = () => {
  const [getDemographyQuestions, {isLoading: isDemographyQuestionsLoading}] = useGetDemographyQuestionsMutation();
  const dispatch = useDispatch();

  const [isAgree, setIsAgree] = useState(false);
  const [demographyQuestions, setDemographyQuestions] = useState({});

  const fetchDemographyQuestions = async() => {
    try {
      const response = await getDemographyQuestions({
        pubid: 12,
        sid: "bilal"
    }).unwrap();

    console.log('response: ', response);
    setDemographyQuestions(response.data);
    } catch (error) {
      console.log("Error: ", error.message);
      toast.error(error.message);
    }
  }

  return (
    <div className="fixed top-0 left-0 bg-[rgba(0,0,0,0.3)] h-full w-full offerwall_modal_scroll flex items-center justify-center">
          <div className="max-w-4xl mx-auto bg-[#ff9a6a] relative p-8">
            <button
              type="button"
              className="absolute right-4 top-4 bg-[#E5E5E5] border-none outline-none min-w-[30px] min-h-[30px] rounded-full flex items-center justify-center"
              onClick={() => dispatch(handleDemographyModal())}
            >
              <CloseSVG classes={"size-4"} />
            </button>

            <h4 className="font-semibold text-[18px] text-center">{`Let's Get Started`}</h4>

            {!isAgree ? (
              <div className="w-[85%] m-[2rem_auto] bg-white rounded-[14px] p-8">
                <p className="">
                  The protection of your personal data is very important to us
                  and all information is treated in strict confidence! We, OTMR
                  Survey (OPC) PVT LTD, are collecting the following technical
                  data: IP addresses, device IDs, cookies and additional user
                  data you entered to qualify for surveys (e.g. demographic
                  information, lifestyle information and other interests). All
                  data is always processed anonymously.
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
                    className="py-3 px-6 bg-black text-white rounded-full"
                    onClick={() => dispatch(handleDemographyModal())}
                  >
                    No, I do not agree
                  </button>
                  <button
                    type="button"
                    className="py-3 px-6 bg-black text-white rounded-full"
                    onClick={() => {
                      setIsAgree(true);
                      fetchDemographyQuestions();
                    }}
                  >
                    Yes, I agree
                  </button>
                </div>
              </div>
            ) : (
              <DemographyQuestionnaire demographyQuestions={demographyQuestions} />
            )}
          </div>
        </div>
  )
}

export default DemographyModal