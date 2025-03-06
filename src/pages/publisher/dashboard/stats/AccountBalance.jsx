import StatBox from "../../../../components/publisher/stats/StatBox";
import { useGetAccountBalanceQuery } from "../../../../services/publisher/dashboard";
import { useSelector } from "react-redux";
import { useGetCurrencySymbol } from "../../../../hooks/get-symbol-icon";
import ValletSVG from "../../../../components/icons/ValletSVG";

const AccountBalance = () => {
  const { data, isLoading } = useGetAccountBalanceQuery({
    refetchOnMountOrArgChange: true,
  });

  const { userData } = useSelector((store) => store.publisherUserData);

  const currencySymbol = useGetCurrencySymbol(userData.user?.currency ?? "USD");

  return (
    <StatBox
      svg={<ValletSVG classes="size-6 fill-current text-[#4FCF77]" />}
      svgCardBg={"bg-[#FFEEE5]"}
      value={
        data?.data ? currencySymbol + "" + data?.data : currencySymbol + "" + 0.0
      }
      percentage={"0"}
      label={"Account Balance"}
      borderRight={false}
      isLoading={isLoading}
    />
  );
};

export default AccountBalance;
