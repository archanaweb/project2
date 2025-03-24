import { useEffect, useState } from "react";
import StatBox from "../../../../components/publisher/stats/StatBox";
import {
  useTodayAdsConversionMutation
} from "../../../../services/publisher/dashboard";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import useMediaQuery from "../../../../hooks/use-media-query";
import PointerSVG from "../../../../components/icons/PointerSVG";

const AdsConversion = () => {
  const [todayAdsConversion, { isLoading }] = useTodayAdsConversionMutation();

  const { selectedApp } = useSelector((store) => store.publisherAppChanger);

  const [conversions, setConversions] = useState({});
  const media1200px = useMediaQuery("(max-width: 1200px)");

  const fetchTodayAdsConversions = async () => {
    try {
      const response = await todayAdsConversion({
        app_id: selectedApp?._id ?? "",
      }).unwrap();
      setConversions(response ?? {});
      // toast.success(response.message);
    } catch (error) {
      console.log("Error: ", error.message);
      toast.error(error.message);
    }
  };
  useEffect(() => {
    fetchTodayAdsConversions();
  }, [selectedApp]);

  return (
      <StatBox
        svg={<PointerSVG classes="size-6 fill-current text-[#6BCDFE]" />}
        svgCardBg={"bg-[#E5F5FF]"}
        value={conversions?.todayConversions ?? 0.0}
        percentage={conversions?.conversationPercentage ?? "0"}
        label={"Ads Conversions Today"}
        borderRight={media1200px ? false : true}
        isLoading={isLoading}
      />
  );
};

export default AdsConversion;
