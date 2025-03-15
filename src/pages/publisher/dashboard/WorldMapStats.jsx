import { useEffect, useState } from 'react';
import MapSVG from '../../../components/icons/MapSVG';
import { toast } from 'react-toastify';
import moment from "moment";
import { useWorldMapQueryDashboardMutation } from '../../../services/publisher/dashboard';
import { useSelector } from 'react-redux';
import DateRangeSelector from '../../../components/publisher/DateRangeSelector';
import { VectorMap } from '@react-jvectormap/core';
import worldMill from "@react-jvectormap/world/dist/worldMill.json";
import $ from 'jquery';

const WorldMapStats = () => {
    const [worldMapQueryDashboard, { isLoading: isDashboardLoading }] = useWorldMapQueryDashboardMutation();

    const { selectedApp } = useSelector((store) => store.publisherAppChanger);

    const [response, setResponse] = useState({});
    const [data, setData] = useState([]);
    const [show, setShow] = useState(false);
    const [range, setRange] = useState({
        startDate: new Date("2025-02-01"),
        endDate: new Date(),
        key: "selection",
    });

    const fetchWorldMapQueryDashboard = async () => {
        try {
          const response = await worldMapQueryDashboard({
            start_date: range && moment(range?.startDate).format("YYYY-MM-D"),
            end_date: range && moment(range?.endDate).format("YYYY-MM-D"),
            app_id: selectedApp?._id ?? "",
          }).unwrap();
          
          setResponse(response);
          setData(response.data?.records);
          // console.log('response: ', response);
          // toast.success(response.message);
        } catch (error) {
          console.log("Error: ", error.message);
          toast.error(error.message);
        }
      };
      useEffect(() => {
        fetchWorldMapQueryDashboard();
      }, [selectedApp]);

    const searchDashboardStats = async (e) => {
        e.preventDefault();
        fetchWorldMapQueryDashboard();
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

      const handleRegionTipShow = (event, label, code) => {
        // Find the first matching entry for the hovered country
        const countryData = data.find((item) => {
            return item.geoId === code || item.countryterritoryCode === code
        });
        
        if (countryData) {
          // Display country name and additional details
          $('jvectormap-tip').html(`
            <strong>${countryData.countriesAndTerritories || "Country"}</strong><br>
            Country Code: ${countryData.countryterritoryCode}<br>
            Clicks: ${countryData.clicks}<br>
            Revenue: ${countryData.revenue}<br>
            Completed Leads: ${countryData.completed_leads}
          `);
        }
      };

  return (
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

      <div className="flex max-lg:flex-wrap gap-8 mt-3">
        <div className="w-[55%] max-lg:w-full">
          <div
            style={{
              width: "100%",
              height: 300,
            }}
          >
            {
                data.length > 0 && (
                    <VectorMap
                        map={worldMill}
                        backgroundColor="white"
                        containerStyle={{
                          width: "100%",
                          height: "100%",
                        }}
                        onRegionTipShow={handleRegionTipShow}
        
                        regionStyle={{
                            initial: {
                              fill: "rgb(129, 212, 250)", // Apply color globally
                              "fill-opacity": 1,
                              stroke: "none",
                              "stroke-width": 0,
                              "stroke-opacity": 1,
                            },
                            hover: {
                              fill: "rgb(100, 181, 246)",
                            },
                            selected: {
                              fill: "rgb(33, 150, 243)",
                            },
                          }}
                      />
                )
            }
          </div>
        </div>

        <div className="w-[45%] max-lg:w-full">
          <div className="border mt-6 rounded-xl p-[20px]">
            <table className="w-full">
              <thead>
                <tr role="row">
                  <th className="font-bold py-[15px] px-2 text-sm text-start text-[#1E1E1E] ps-0">
                    Countries
                  </th>
                  <th className="font-bold py-[15px] px-2 text-sm text-start text-[#1E1E1E]">
                    Potential Earnings
                  </th>
                  <th className="font-bold py-[15px] px-2 text-sm text-start text-[#1E1E1E]">
                    Complete
                  </th>
                  <th className="font-bold py-[15px] px-2 text-sm text-start text-[#1E1E1E]">
                    Clicks
                  </th>
                </tr>
              </thead>
              <tbody>
                {isDashboardLoading ? (
                  Array.from({ length: 3 }).map((_, index) => (
                    <tr key={index}>
                      <td className="animate-pulse space-y-3" colSpan={"4"}>
                        {/* Skeleton for Table Rows */}
                        <div className="flex flex-col gap-3">
                          <div className="flex justify-between items-center gap-3">
                            <div className="h-5 w-20 bg-gray-200 rounded"></div>
                            <div className="h-5 w-24 bg-gray-200 rounded"></div>
                            <div className="h-5 w-10 bg-gray-200 rounded"></div>
                            <div className="h-5 w-10 bg-gray-200 rounded"></div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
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
  );
};

export default WorldMapStats;
