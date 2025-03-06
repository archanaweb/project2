import { useEffect, useState } from "react";
import StatBox from "../../../../components/publisher/stats/StatBox";
import { useTodayRevenueMutation } from "../../../../services/publisher/dashboard";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import useMediaQuery from "../../../../hooks/use-media-query";
import { useGetCurrencySymbol } from "../../../../hooks/get-symbol-icon";
import DollarSVG from "../../../../components/icons/DollarSVG";

const RevenueToday = () => {
  const [todayRevenue, { isLoading }] = useTodayRevenueMutation();

  const { selectedApp } = useSelector((store) => store.publisherAppChanger);
  const { userData } = useSelector((store) => store.publisherUserData);

  const [conversions, setConversions] = useState({});
  const media400px = useMediaQuery("(max-width: 400px)");

  const currencySymbol = useGetCurrencySymbol(userData.user?.currency ?? "USD");

  const fetchTodayRevenue = async () => {
    try {
      const response = await todayRevenue({
        app_id: selectedApp?._id ?? "",
      }).unwrap();
      setConversions(response.data ?? {});
      // toast.success(response.message);
    } catch (error) {
      console.log("Error: ", error.message);
      toast.error(error.message);
    }
  };
  useEffect(() => {
    fetchTodayRevenue();
  }, [selectedApp]);

  return (
    <StatBox
      svg={<DollarSVG classes="size-6 fill-current text-[#BE7CEC]" />}
      svgCardBg={"bg-[#F2E7FD]"}
      value={
        conversions?.todayRevenue
          ? currencySymbol + "" + conversions?.todayRevenue.toFixed(1)
          : currencySymbol + "" + 0.0
      }
      percentage={conversions.todayRevenuePercentage ?? "0"}
      label={"Revenue Today"}
      borderRight={media400px ? false : true}
      isLoading={isLoading}
    />
  );
};

export default RevenueToday;
