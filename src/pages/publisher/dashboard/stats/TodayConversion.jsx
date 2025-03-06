import { useEffect, useState } from "react";
import ConversionArrowsSVG from "../../../../components/icons/ConversionArrowsSVG";
import StatBox from "../../../../components/publisher/stats/StatBox";
import { useTodayConversionsMutation } from "../../../../services/publisher/dashboard";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import useMediaQuery from "../../../../hooks/use-media-query";
import { useGetCurrencySymbol } from "../../../../hooks/get-symbol-icon";

const TodayConversion = () => {
  const [todayConversions, { isLoading }] = useTodayConversionsMutation();

  const { selectedApp } = useSelector((store) => store.publisherAppChanger);
  const { userData } = useSelector((store) => store.publisherUserData);

  const [conversions, setConversions] = useState({});
  const media400px = useMediaQuery("(max-width: 400px)");

  const currencySymbol = useGetCurrencySymbol(userData.user?.currency ?? "USD");

  const fetchTodayConversions = async () => {
    try {
      const response = await todayConversions({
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
    fetchTodayConversions();
  }, [selectedApp]);

  return (
    <StatBox
      svg={<ConversionArrowsSVG classes="size-6 fill-current text-[#FF5300]" />}
      svgCardBg={"bg-[#FFEEE5]"}
      value={
        conversions?.todayConversions
          ? currencySymbol + "" + conversions?.todayConversions
          : currencySymbol + "" + 0.0
      }
      percentage={conversions?.conversationPercentage ?? "0"}
      label={"Conversions Today"}
      borderRight={media400px ? false : true}
      isLoading={isLoading}
    />
  );
};

export default TodayConversion;
