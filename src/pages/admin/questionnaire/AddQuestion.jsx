import CloseSVG from "../../../components/icons/CloseSVG";
import Options from "./common/Options";

const AddQuestion = ({ setIsModalOpen }) => {
  // Function to handle background click
  const handleBackgroundClick = (e) => {
    // Close modal only when clicking the background
    if (e.target === e.currentTarget) {
      setIsModalOpen(false);
    }
  };

  return (
    <div
      className="fixed top-0 left-0 backdrop-sepia-0 bg-white/50 backdrop-blur h-full w-full offerwall_modal_scroll"
      onClick={handleBackgroundClick}
    >
      <div
        className="m-[5rem_auto] w-[660px] bg-white border border-[#D2D2D266] shadow-[0_4px_9px_0_#0000000F] rounded-[10px] p-6 relative max-sm:m-[1.5rem_10px] max-sm:max-w-full max-sm:px-3"
        onClick={(e) => e.stopPropagation()} // Prevent click event propagation
      >
        <button
          type="button"
          className="absolute right-4 top-4 bg-[#E5E5E5] border-none outline-none min-w-[30px] min-h-[30px] rounded-full flex items-center justify-center"
          onClick={() => setIsModalOpen(false)}
        >
          <CloseSVG classes={"size-4"} />
        </button>
        <div>
          <h3 className="font-bold text-xl">Create New Question</h3>

          <div className="mt-8 flex flex-col gap-6">
            <div>
              <label
                htmlFor="question"
                className="text-[14px] font-bold block mb-2 text-[#BBBBBB]"
              >
                Question
              </label>
              <input
                type="text"
                name="question"
                id="question"
                className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
                placeholder="Your question"
              />
            </div>
            <Options />
            <div>
              <label
                htmlFor="answer"
                className="text-[14px] font-bold block mb-2 text-[#BBBBBB]"
              >
                Answer
              </label>
              <input
                type="text"
                name="answer"
                id="answer"
                className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
                placeholder="Answer"
              />
            </div>

            <button
              type="button"
              className="bg-[#FF641A] mt-8 text-white transition-all h-[45px] w-full flex items-center justify-center text-sm font-medium rounded-[22.5px]"
            >
              Add Question
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddQuestion;
