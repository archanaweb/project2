import { useDispatch, useSelector } from "react-redux";
import { docLinks } from "../../../../constents/get-docs-links";
import { setActiveSection } from "../../../../features/getdocs/docsSlice";

const NextPrevBtns = () => {
  const { activeSection } = useSelector((store) => store.getDocs);
  const dispatch = useDispatch();

  // Filter out the 'heading' type items
  const filteredLinks = docLinks.filter((doc) => doc.type === 'link');

  // Find the index of the active section
  const currentIndex = filteredLinks.findIndex((doc) => doc.title === activeSection);

  const handleNext = () => {
    if (currentIndex !== -1 && currentIndex < filteredLinks.length - 1) {
      const nextSection = filteredLinks[currentIndex + 1];
      dispatch(setActiveSection(nextSection.title));
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prevSection = filteredLinks[currentIndex - 1];
      dispatch(setActiveSection(prevSection.title));
    }
  };

  return (
    <div className="flex items-center gap-8 max-md:gap-4">
      {currentIndex > 0 && (
        <button
          type="button"
          className="flex items-center justify-center gap-2 h-[45px] min-w-[150px] max-md:h-[35px] max-md:min-w-[110px] rounded-full border-2 border-[#FF5300] text-[#FF5300] text-[15px] font-medium leading-[18.29px] group hover:bg-[#ff5300] hover:text-white"
          onClick={handlePrevious}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="7"
            height="12"
            viewBox="0 0 7 12"
            fill="none"
            className="transition ease-in-out duration-400 group-hover:-translate-x-2"
          >
            <path
              d="M6 1L1 6L6 11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Previous</span>
        </button>
      )}
      
      {currentIndex !== -1 && currentIndex < filteredLinks.length - 1 && (
        <button
          type="button"
          className="flex items-center justify-center gap-2 h-[45px] min-w-[150px] max-md:h-[35px] max-md:min-w-[110px] rounded-full border-2 border-[#FF5300] text-white text-[15px] font-medium leading-[18.29px] group bg-[#ff5300]"
          onClick={handleNext}
        >
          <span>Next</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="7"
            height="12"
            viewBox="0 0 7 12"
            fill="none"
            className="transition ease-in-out duration-400 group-hover:translate-x-2"
          >
            <path
              d="M1 1L6 6L1 11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
    </div>
  );
};

export default NextPrevBtns;
