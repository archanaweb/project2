import moment from "moment";
import ConversionSVG from "../../../components/icons/ConversionSVG";
import { useNavigate } from "react-router-dom";
import { useLatestConversionDashboardMutation } from "../../../services/publisher/dashboard";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import EventDetailModal from "../../../components/publisher/EventDetailModal";

const LatestConversion = () => {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [eventDetails, setEventDetails] = useState({});
  const [latestConversionDashboard, {isLoading}] = useLatestConversionDashboardMutation();

  const [latestConversion, setLatestConversion] = useState([]);

  const { selectedApp } = useSelector((store) => store.publisherAppChanger);

  const fetchLatestCoversions = async() => {
    try {
      const response = await latestConversionDashboard({app_id: selectedApp?._id});
      setLatestConversion(response?.data ?? []);
    } catch (error) {
      console.log('Error: ', error.message);
    }
  }

  useEffect(() => {
    fetchLatestCoversions();
  }, [selectedApp]);


  const toggleModal = () => {
    setIsOpen(!isOpen);
  }

  const handleEventDetailModal = (item) => {
    setEventDetails(item ?? {});
    toggleModal();
  }

  return (
    <div className="bg-white shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 w-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ConversionSVG classes={"size-6"} />
          <h4 className="text-[#1E1E1E] font-semibold">Latest Conversions</h4>
        </div>
        <button
          type="button"
          className="bg-[#FF5300] min-w-[100px] text-white rounded-full h-[35px] border-0 outline-0"
          onClick={() => {
            localStorage.setItem("report-tab", "conversion-reports");
            navigate("/reports");
          }}
        >
          View All
        </button>
      </div>

      {/* Conversions List with Skeleton */}
      <div className="mt-6 flex flex-col gap-4">
        {isLoading
          ? Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-between animate-pulse"
              >
                <div className="flex gap-2">
                  {/* Image Skeleton */}
                  <div className="rounded-full overflow-hidden h-[40px] w-[40px] bg-gray-200"></div>
                  <div>
                    {/* Offer Title Skeleton */}
                    <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
                    {/* Date Skeleton */}
                    <div className="h-4 bg-gray-200 rounded w-32"></div>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  {/* Credits Skeleton */}
                  <div className="h-4 bg-gray-200 rounded w-16 mb-1"></div>
                  {/* Event Detail Skeleton */}
                  <div className="h-4 bg-gray-200 rounded w-20"></div>
                </div>
              </div>
            ))
          : latestConversion.data?.map((item) => (
              <div
                key={item.campid}
                className="flex items-center justify-between"
              >
                <div className="flex gap-2">
                  <div className="rounded-full overflow-hidden h-[40px] w-[40px]">
                    <img
                      src="./publisher/offers/offer1.png"
                      alt="offer-1-img"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold">{item?.offer}</h4>
                    <p className="text-[13px] font-normal">
                      {moment(item.date).format("MM/DD/YYYY hh:mm A")}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <p className="text-[#00F890] font-semibold text-sm">
                    ${item.credits
                    ? item.credits < 1
                      ? item.credits.toFixed(3)
                      : item.credits.toFixed(2)
                    : "0.00"}
                  </p>
                  {
                    item.events.length > 0 && (
                      <p className="text-[#FF5300] text-sm cursor-pointer" onClick={() => handleEventDetailModal(item)}>Event Detail</p>
                    )
                  }
                </div>
              </div>
            ))}

          {
            !isLoading && latestConversion.data?.length === 0 && (
              <div
                className="flex items-center justify-center"
              >
                <p className="text-sm font-semibold">Conversions not found</p>
              </div>
            )
          }
      </div>
      <EventDetailModal isOpen={isOpen} toggleModal={toggleModal} data={eventDetails} />
    </div>

  );
};

export default LatestConversion;
