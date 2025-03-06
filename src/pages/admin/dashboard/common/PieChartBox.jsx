import PieChart from "./PieChart";
import PieChartSideDetailBox from "./PieChartSideDetailBox";

const PieChartBox = () => {
  return (
      <div className="flex items-center">
        <div className="">
          <PieChartSideDetailBox sideBg={'bg-[#BD7DEB]'} percentageColor={'#1CFF77'} isLast={false} />
          <PieChartSideDetailBox sideBg={'bg-[#6BCDFE]'} percentageColor={'#1CFF77'} isLast={false} />
          <PieChartSideDetailBox sideBg={'bg-[#4FCF78]'} percentageColor={'#1CFF77'} isLast={true} />
        </div>
        <div className="">
            <PieChart />
        </div>
      </div>
  );
};

export default PieChartBox;
