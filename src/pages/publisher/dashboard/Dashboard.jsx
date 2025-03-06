import AppChanger from "../../../components/publisher/AppChanger";
import DashboardStats from './DashboardStats';
import Statistics from "./statistics/Statistics";
import TopPerformingOffers from "./TopPerformingOffers";
import WorldMapStats from "./WorldMapStats";
import LatestConversion from "./LatestConversion";
import AdLatestConversion from "./AdLatestConversion";

const Dashboard = () => {
  
  return (
    <div className="flex flex-col w-full gap-6">
      dashboard
      {/* App chnager */}
      <AppChanger />
      {/* Stats */}
      <DashboardStats />
      {/*  Statistics  and Revenue */}
      <Statistics />
      {/* World map chart */}
      <WorldMapStats />

      <div className="flex max-lg:flex-wrap gap-6 mb-8">
        <div className="lg:w-[60%] w-full">
          {/* Top performing offers */}
          <TopPerformingOffers />
        </div>

        <div className="lg:w-[40%] w-full flex flex-col gap-6">
          {/* Latest Conversions */}
          <LatestConversion />

          {/* Latest ads Conversions */}
          <AdLatestConversion />
        </div>

      </div>

    </div>
  );
};

export default Dashboard;
