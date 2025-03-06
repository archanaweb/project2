import { useDispatch, useSelector } from "react-redux";
import useMediaQuery from "../../../../hooks/use-media-query";
import { setTab } from "../../../../features/web/offerwallSlice";
import { tabs } from "../../../../constents/Offerwall-tabs";

const TabNavigation = () => {
  const dispatch = useDispatch();
  const { tab } = useSelector((store) => store.offerwall);
  const media500px = useMediaQuery("(max-width: 500px)");

  return (
    <div className="m-[2rem_0]">
      <div
        className={`mx-auto w-[551px] max-sm:w-full ${
          media500px ? "h-[44px]" : "h-[62px]"
        } border border-[#1E1E1E] rounded-[31px] flex items-center justify-around gap-[3px] px-[10px] max-sm:px-[5px]`}
      >
        {tabs.map((item) => (
          <button
            key={item}
            className={`font-medium border-0 outline-0   ${
              media500px
                ? "text-[3vw] h-[36px] w-[92px]"
                : "text-[15px] w-[130px] h-[45px] leading-[19px]"
            } flex items-center justify-center rounded-[22.5px] transition ease-[0.35s] ${
              tab === item
                ? "bg-[#FF641A] text-white"
                : "bg-[#fff] text-[#1E1E1E]"
            } hover:bg-[#FF641A] hover:text-white`}
            onClick={() => dispatch(setTab(item))}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TabNavigation;
