import { VectorMap } from "@react-jvectormap/core";
import MapSVG from "../../../components/icons/MapSVG";
import RevenueSVG from "../../../components/icons/RevenueSVG";
import StatsSVG from "../../../components/icons/StatsSVG";
import TopPerformingSVG from "../../../components/icons/TopPerformingSVG";
import Stats from "../../../components/publisher/stats/Stats";
import RevenueChart from "./RevenueChart";
import StatisticsChart from "./StatisticsChart";
import worldMill from "@react-jvectormap/world/dist/worldMill.json";
import { useEffect, useState } from "react";
import moment from "moment";
import DateRangeSelector from "../../../components/publisher/DateRangeSelector";
import { useGetDashboardDataMutation } from "../../../services/publisher/dashboard";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import AppChanger from "../../../components/publisher/AppChanger";
import { useSelector } from "react-redux";
import LatestConversion from "./LatestConversion";
import AdLatestConversion from "./AdLatestConversion";

const Dashboard = () => {
  const [getDashboardData, { isLoading: isDashboardLoading }] =
    useGetDashboardDataMutation();
  const { selectedApp } = useSelector((store) => store.publisherAppChanger);

  const [response, setResponse] = useState({});
  const [show, setShow] = useState(false);
  const [range, setRange] = useState({
    startDate: new Date("2024-10-01"),
    endDate: new Date("2024-10-30"),
    key: "selection",
  });

  const [data, setData] = useState([]);

  const handleRegionTipShow = (event, label, code) => {
    // Find the first matching entry for the hovered country
    const countryData = data.find(
      (item) => item.geoId === code || item.countryterritoryCode === code
    );

    if (countryData) {
      // Display country name and additional details
      label.html(`
        <strong>${countryData.countriesAndTerritories || "Country"}</strong><br>
        Country Code: ${countryData.countryterritoryCode}<br>
        Clicks: ${countryData.clicks}<br>
        Revenue: ${countryData.revenue}<br>
        Completed Leads: ${countryData.completed_leads}
      `);
    }
  };

  const handleSelect = (ranges) => {
    const selectedRange = ranges.selection;
    setRange(selectedRange);

    if (
      moment(selectedRange.startDate).format("MM/DD/YYYY") !==
      moment(selectedRange.endDate).format("MM/DD/YYYY")
    ) {
      setShow(false);
    }
  };

  const fetchDashboardData = async () => {
    try {
      const response = await getDashboardData({
        start_date: range && moment(range?.startDate).format("YYYY-MM-D"),
        end_date: range && moment(range?.endDate).format("YYYY-MM-D"),
        app_id: selectedApp?._id ?? "",
      }).unwrap();

      console.log("response: ", response);
      setResponse(response);
      setData(response.data?.worldMapQuery.records);
      toast.success(response.message);
    } catch (error) {
      console.log("Error: ", error.message);
      toast.error(error.message);
    }
  };
  useEffect(() => {
    fetchDashboardData();
  }, [selectedApp]);

  // if (isDashboardLoading) {
  //   return <Loading />;
  // }
  const searchDashboardStats = async (e) => {
    e.preventDefault();
    fetchDashboardData();
  };

  return (
    <div className="flex flex-col w-full gap-6">
      {/* App chnager */}
      <AppChanger />

      <Stats
        dashboardStats={response.data?.dashboardStats}
        isLoading={isDashboardLoading}
      />

      {/*  Statistics  and Revenue */}
      <div className="flex max-lg:flex-wrap gap-6">
        <div className="lg:w-[60%] w-full">
          <div className={`bg-white shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 w-full ${isDashboardLoading ? '' : "pb-0"}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <StatsSVG classes={"size-6"} />
                <h4 className="text-[#1E1E1E] font-semibold">Statistics</h4>
              </div>
            </div>
            {isDashboardLoading ? (
              <div className="animate-pulse bg-gray-200 rounded h-80 w-full mt-4"></div>
            ) : (
              <StatisticsChart statData={response.data?.sevenDaysStats} />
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
                weeklyRevenue: response.data?.sevenDaysStats.weeklyRevenue,
                monthlyRevenue:
                  response.data?.sevenDaysStats.thisMonthRevenue,
              }}
              isDashboardLoading={isDashboardLoading}
            />
          </div>
        </div>
      </div>

      {/* world map chart */}
      <div className="bg-white shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 w-full">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <MapSVG classes={"size-6"} />
            <h4 className="text-[#1E1E1E] font-semibold">
              Global Distribution Map
            </h4>
          </div>

          <form onSubmit={searchDashboardStats}>
            <DateRangeSelector
              show={show}
              setShow={setShow}
              range={range}
              handleSelect={handleSelect}
            />
          </form>
        </div>

        <div className="flex max-lg:flex-wrap gap-8">
          <div className="w-[60%] max-lg:w-full">
            <div
              style={{
                width: "100%",
                height: 300,
              }}
            >
              <VectorMap
                map={worldMill}
                backgroundColor="blue"
                containerStyle={{
                  width: "100%",
                  height: "100%",
                }}
                onRegionTipShow={handleRegionTipShow}
              />
            </div>
          </div>

          <div className="w-[40%] max-lg:w-full">
            <div className="border mt-6 rounded-xl p-[20px]">
              <table className="w-full">
                <thead>
                  <tr role="row">
                    <th className="font-bold py-[15px] text-sm text-start text-[#1E1E1E] ps-0">
                      Countries
                    </th>
                    <th className="font-bold py-[15px] text-sm text-start text-[#1E1E1E]">
                      Potential Earnings
                    </th>
                    <th className="font-bold py-[15px] text-sm text-start text-[#1E1E1E]">
                      FD
                    </th>
                    <th className="font-bold py-[15px] text-sm text-start text-[#1E1E1E]">
                      Clicks
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {isDashboardLoading ? 
                    Array.from({ length: 3 }).map((_, index) => (
                    
                    <tr key={index}>
                    <td className="animate-pulse space-y-3" colSpan={'4'}>
                      {/* Skeleton for Table Rows */}
                      <div className="flex flex-col gap-3">
                          <div className="flex justify-between items-center gap-3">
                            <div className="h-5 w-20 bg-gray-200 rounded"></div>
                            <div className="h-5 w-32 bg-gray-200 rounded"></div>
                            <div className="h-5 w-10 bg-gray-200 rounded"></div>
                            <div className="h-5 w-10 bg-gray-200 rounded"></div>
                          </div>
                      </div>
                    </td>
                    </tr>
                  )) : (
                    <tr>
                      <td className="py-[15px] ps-0 border-t text-sm text-[#1E1E1E]">
                        <div className="flex gap-2 items-center">
                          <img
                            className="h-5 rounded"
                            src="http://purecatamphetamine.github.io/country-flag-icons/3x2/PK.svg"
                            alt=""
                          />
                          <span>PK</span>
                        </div>
                      </td>
                      <td className="py-[15px] border-t text-sm text-[#1E1E1E]">
                        $10.36
                      </td>
                      <td className="py-[15px] border-t text-sm text-[#1E1E1E]">
                        6
                      </td>
                      <td className="py-[15px] border-t text-sm text-[#1E1E1E]">
                        20
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="flex max-lg:flex-wrap gap-6 mb-8">
        <div className="lg:w-[60%] w-full">
          {/* Top performing offers */}
          <div className="bg-white shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 w-full">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TopPerformingSVG classes="size-6" />
                <h4 className="text-[#1E1E1E] font-semibold">
                  Top Performing Offers
                </h4>
              </div>
              <Link
                to="/offers"
                className="bg-[#FF5300] min-w-[100px] text-white rounded-full h-[35px] flex items-center justify-center"
              >
                View All
              </Link>
            </div>

            <div className="overflow-x-scroll mt-4">
              <table className="min-w-[550px] w-full">
                <thead>
                  <tr>
                    {["Offer", "Countries", "Payout", "EPC", "Action"].map(
                      (header) => (
                        <th
                          key={header}
                          scope="col"
                          className="border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px]"
                        >
                          {header}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody>
                  {isDashboardLoading
                    ? Array.from({ length: 5 }).map((_, index) => (
                        <tr key={index}>
                          <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium last:border-b-0">
                            <div className="h-5 w-2/3 bg-gray-200 rounded animate-pulse"></div>
                          </td>
                          <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium last:border-b-0">
                            <div className="h-5 w-1/2 bg-gray-200 rounded animate-pulse"></div>
                          </td>
                          <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium last:border-b-0">
                            <div className="h-5 w-1/4 bg-gray-200 rounded animate-pulse"></div>
                          </td>
                          <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium last:border-b-0">
                            <div className="h-5 w-1/4 bg-gray-200 rounded animate-pulse"></div>
                          </td>
                          <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium last:border-b-0">
                            <div className="h-5 w-1/3 bg-gray-200 rounded animate-pulse"></div>
                          </td>
                        </tr>
                      ))
                    : response.data?.topPerformingOffers.map((item, index) => {
                        return (
                          <tr key={item.name + "_" + index}>
                            <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium last:border-b-0">
                              <div className="flex items-center gap-3">
                                <img
                                  src={
                                    item.image == '' ?
                                    "./publisher/offers/offer1.png" : item.image 
                                  }
                                  alt="offer-1-img"
                                  className="size-10 rounded-[3px]"
                                />
                                <strong>{item.name ?? ""}</strong>
                              </div>
                            </td>
                            <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium last:border-b-0">
                              <div className="flex items-center gap-2">
                                <img
                                  src="./publisher/countries/IN.png"
                                  alt=""
                                />
                                <img
                                  src="./publisher/countries/AUS.png"
                                  alt=""
                                />
                                <span className="w-[32px] h-[20px] flex items-center justify-center rounded-2xl border-[1px] border-[#BE7CEC] bg-[#BE7CEC0D] text-[14px] font-semibold text-[#BE7CEC]">
                                  +8
                                </span>
                              </div>
                            </td>
                            <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium last:border-b-0">
                              <p className="text-[#00F890] font-semibold">
                                ${item.payout ?? 0.0}
                              </p>
                            </td>
                            <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium last:border-b-0">
                              {item?.epc ?? 0.0}
                            </td>
                            <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium">
                              <Link
                                to={`/offers?search=${item.campid}`}
                                className="underline text-medium text-[#FF5300] cursor-pointer"
                              >
                                View
                              </Link>
                            </td>
                          </tr>
                        );
                      })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="lg:w-[40%] w-full flex flex-col gap-6">
          {/* Latest Conversions */}
          <LatestConversion
            response={response}
            isLoading={isDashboardLoading}
          />

          {/* Latest ads Conversions */}
          <AdLatestConversion
            response={response}
            isLoading={isDashboardLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
