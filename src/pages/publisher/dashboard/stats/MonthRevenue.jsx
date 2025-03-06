import { useEffect, useState } from "react";
import StatBox from "../../../../components/publisher/stats/StatBox";
import { useThisMonthRevenueMutation } from "../../../../services/publisher/dashboard";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import useMediaQuery from "../../../../hooks/use-media-query";
import { useGetCurrencySymbol } from "../../../../hooks/get-symbol-icon";
import DollarBagSVG from "../../../../components/icons/DollarBagSVG";

const MonthRevenue = () => {
  const [thisMonthRevenue, { isLoading }] = useThisMonthRevenueMutation();

  const { selectedApp } = useSelector((store) => store.publisherAppChanger);
  const { userData } = useSelector((store) => store.publisherUserData);

  const [conversions, setConversions] = useState({});
  const media1200px = useMediaQuery("(max-width: 1200px)");

  const currencySymbol = useGetCurrencySymbol(userData.user?.currency ?? "USD");

  const fetchThisMonthRevenue = async () => {
    try {
      const response = await thisMonthRevenue({
        app_id: selectedApp?._id ?? "",
      }).unwrap();
      setConversions(response.data ?? {});
      //   toast.success(response.message);
    } catch (error) {
      console.log("Error: ", error.message);
      toast.error(error.message);
    }
  };
  useEffect(() => {
    fetchThisMonthRevenue();
  }, [selectedApp]);

  return (
    <StatBox
      svg={<DollarBagSVG classes="size-6 fill-current text-[#4FCF77]" />}
      svgCardBg={"bg-[#EBFDEF]"}
      value={
        conversions?.thisMonthRevenue
          ? currencySymbol + "" + conversions?.thisMonthRevenue.toFixed(1)
          : currencySymbol + "" + 0.0
      }
      percentage={conversions.monthRevenuePercentage ?? "0"}
      label={"This Month's Revenue"}
      borderRight={media1200px ? false : true}
      isLoading={isLoading}
    />
  );
};

export default MonthRevenue;
