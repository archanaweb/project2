import { useDispatch, useSelector } from "react-redux";
import { nextStep, prevStep } from "../../../features/web/stepperSlice";

const NextPreviousBtns = ({disabled, generatePDF }) => {
  const {step} = useSelector((store) => store.stepper);
  const dispatch = useDispatch();

  // const handleNext = () => {    
  //   console.log('submitted');
    
  //   // dispatch(nextStep());
  // }
  const handlePrevious = () => {
    dispatch(prevStep());
  }

  return (
    <>
      {
        step === 1 ? (
          <button
          type="submit"
          className="mt-4 w-full h-[45px] border-2 border-transparent rounded-full text-white bg-[#ff5300] border-[#ff5300] flex justify-center items-center"
          disabled={disabled}
        >
          Next 
        </button>
        ) : step === 5 ? (
          <div className="flex items-center justify-center md:gap-16 gap-3 mt-6 flex-wrap">
            <button
              type="button"
              className="w-[250px] h-[45px] border-2 border-transparent rounded-full text-[#ff5300] ring-2 ring-[#ff5300] border-[#ff5300] flex justify-center items-center"
              onClick={handlePrevious}
            >
              Previous{" "}
            </button>
            <button
              type="submit"
              className="w-[250px] h-[45px] border-2 border-transparent rounded-full text-white bg-[#ff5300] border-[#ff5300] flex justify-center items-center"
            >
              Submit
            </button>
          </div>
        ) : (

          <div className="flex items-center justify-center md:gap-16 gap-3 mt-6 flex-wrap">
            <button
              type="button"
              className="w-[250px] h-[45px] border-2 border-transparent rounded-full text-[#ff5300] ring-2 ring-[#ff5300] border-[#ff5300] flex justify-center items-center"
              onClick={handlePrevious}
            >
              Previous
            </button>
            {
              step === 4 ? (
              <button
                type="button"
                className="w-[250px] h-[45px] border-2 border-transparent rounded-full text-white bg-[#ff5300] border-[#ff5300] flex justify-center items-center"
                onClick={generatePDF}
              >
                Next
              </button>
              ) : (
              <button
                type="submit"
                className="w-[250px] h-[45px] border-2 border-transparent rounded-full text-white bg-[#ff5300] border-[#ff5300] flex justify-center items-center"
              >
                Next
              </button>

              )
            }
          </div>
        )
      }
    </>
  )
}

export default NextPreviousBtns