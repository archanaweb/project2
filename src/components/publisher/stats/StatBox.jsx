import useMediaQuery from "../../../hooks/use-media-query";

const StatBox = ({
  svg,
  svgCardBg,
  value,
  percentage,
  label,
  borderRight,
  isLoading,
}) => {
  const media1200px = useMediaQuery("(max-width: 1200px)");
  const media400px = useMediaQuery("(max-width: 400px)");

  return (
    <div
      className={`${
        borderRight ? "border-r border-[#dedede]" : ""
      } flex flex-col items-start gap-2.5 px-4 flex-[1_1_180px] ${
        media1200px ? "min-w-[50%]" : ""
      } ${media400px ? "border-r-0" : ""}`}
    >
      {isLoading ? (
        <>
          <div
            className={`rounded-md w-10 h-10 flex items-center justify-center ${svgCardBg}`}
          >
            {svg}
          </div>
          <div className="inline-flex justify-between w-[80%] animate-pulse bg-gray-200 h-6"></div>
          <div className="inline-flex justify-between w-[20%] animate-pulse bg-gray-200 h-6"></div>
          <p className="text-sm font-semibold">{label}</p>
        </>
      ) : (
        <>
          <div
            className={`rounded-md w-10 h-10 flex items-center justify-center ${svgCardBg}`}
          >
            {svg}
          </div>
          <div className="flex justify-between w-full">
            <span className="text-[20px] font-semibold leading-[24.38px] text-left">
              {value}
            </span>
            {label != "Account Balance" &&
              (percentage < 0 ? (
                <span className="text-[14px] font-medium text-left text-[#FF7777] flex items-center gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="11"
                    height="7"
                    viewBox="0 0 11 7"
                    fill="none"
                  >
                    <path
                      d="M9.33301 1.00032L5.16634 5.16699L0.999673 1.00032"
                      stroke="#FF7777"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  {percentage}%
                </span>
              ) : (
                <span className="text-[14px] font-medium text-left text-[#1CFF77] flex items-center gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="fill-[#1CFF77] w-3"
                    viewBox="0 0 512 512"
                  >
                    <path d="M233.4 105.4c12.5-12.5 32.8-12.5 45.3 0l192 192c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 173.3 86.6 342.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l192-192z" />
                  </svg>
                  {percentage}%
                </span>
              ))}
          </div>
          <p className="text-sm font-semibold">{label}</p>
        </>
      )}
    </div>
  );
};

export default StatBox;
