import ChevronUpSVG from "../../../../components/icons/ChevronUpSVG";

const PieChartSideDetailBox = ({sideBg, percentageColor, isLast}) => {
  return (
    <div className={`flex flex-col relative ${isLast ? '' : 'border-b border-[#DEDEDE]'} py-2`}>
      <span className={`h-[80%] w-[2px] ${sideBg} block absolute top-2 -left-4`}></span>
      <div className={`h-8 w-8 ${sideBg} flex items-center justify-center rounded-full`}>
        <span className="h-3 w-3 rounded-full bg-white block"></span>
      </div>
      <div className="flex justify-between items-center my-2">
        <h5 className="text-[#1E1E1E] text-[20px] font-semibold">$676283</h5>
        <div className={`flex items-center text-[${percentageColor}] gap-1`}>
          <ChevronUpSVG />
          <span className="text-[12px] font-normal">19.14%</span>
        </div>
      </div>
      <p className="text-[#ADADAD] text-sm font-semibold">Total Earning</p>
    </div>
  );
};

export default PieChartSideDetailBox;
