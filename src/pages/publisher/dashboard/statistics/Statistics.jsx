import { useEffect, useState } from "react";
import { useRevenueStatsDashboardMutation, useSevenDaysStatsDashboardMutation } from "../../../../services/publisher/dashboard";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import StatsSVG from '../../../../components/icons/StatsSVG';
import RevenueSVG from '../../../../components/icons/RevenueSVG';
import StatisticsChart from "./StatisticsChart";
import RevenueChart from "./RevenueChart";

const Statistics = () => {
    const [sevenDaysStatsDashboard, {isLoading: isDashboardLoading}] = useSevenDaysStatsDashboardMutation();
    const [revenueStatsDashboard, {isLoading: isRevenueLoading}] = useRevenueStatsDashboardMutation();

    const { selectedApp } = useSelector((store) => store.publisherAppChanger);

    const [stats, setStats] = useState({});

    const [revenue, setRevenue] = useState({});

    const fetchSevenDaysStatsDashboard = async () => {
        try {
          const response = await sevenDaysStatsDashboard({app_id: selectedApp?._id ?? ""}).unwrap();
          setStats(response.data ?? {});
          // console.log('response: ', response);
        } catch (error) {
          console.log("Error: ", error.data.message);
          toast.error(error.data.message);
        }
      };
      
      const fetchRevenueStatsDashboard = async() => {
        try {
          const response = await revenueStatsDashboard({app_id: selectedApp?._id ?? ""}).unwrap();
          setRevenue(response.data ?? {});
          console.log('response: ', response);
        } catch (error) {
          console.log("Error: ", error.data.message);
          toast.error(error.data.message);
        }

    }

    useEffect(() => {
        fetchSevenDaysStatsDashboard();
        fetchRevenueStatsDashboard();
    }, [selectedApp]);

  return (
    <div className="flex max-lg:flex-wrap gap-6">
      <div className="lg:w-[60%] w-full">
        <div
          className={`bg-white shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 w-full ${
            isDashboardLoading ? "" : "pb-0"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <StatsSVG classes={"size-6"} />
              <h4 className="text-[#1E1E1E] font-semibold">Statistics</h4>
            </div>
          </div>
          {isDashboardLoading ? (
            <div className="animate-pulse bg-gray-200 rounded h-80 w-full mt-4"></div>
          ) : (
            <StatisticsChart statData={stats} />
          )}
        </div>
      </div>
      <div className="lg:w-[40%] w-full flex flex-col gap-6">
        <div className="bg-white shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 w-full">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <RevenueSVG classes={"size-6"} />
              <h4 className="text-[#1E1E1E] font-semibold">Revenue</h4>
            </div>
          </div>
          <RevenueChart
            revenueData={{
              weeklyRevenue: revenue.thisWeekRevenue ?? 0,
              monthlyRevenue: revenue.thisMonthRevenue ?? 0,
            }}
            isDashboardLoading={isRevenueLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default Statistics;
