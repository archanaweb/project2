import Chart from "react-apexcharts";

const RevenueChart = ({ revenueData, isDashboardLoading }) => {
  // console.log("revenueData: ", revenueData);

  const options = {
    chart: {
      fontFamily: "Poppins, sans-serif",
    },
    labels: ["Monthly Revenue", "Weekly Revenue"],
    colors: ["#BE7CEC", "#6BCDFE"],
    legend: {
      show: false
    },
    dataLabels: {
      enabled: false,
    },
    tooltip: {
      enabled: true,
      y: {
        formatter: (value, { seriesIndex }) => {
          const revenue =
            seriesIndex === 0
              ? revenueData.weeklyRevenue
              : revenueData.monthlyRevenue;
          return `$${revenue.toFixed(2)}`;
        },
      },
      style: {
        fontSize: "14px",
      },
      theme: "dark",
    },
  };

  const series = revenueData
    ? [revenueData.weeklyRevenue, revenueData.monthlyRevenue]
    : [0, 0];

  return (
    <div>
      {revenueData && <Chart options={options} series={series} type="pie" height={292} />}

      <div className="flex justify-evenly mt-4">
        <div>
          <h4 className="text-[#121212] text-sm font-bold relative before-circle before:bg-[#6BCDFE] before:-left-5">
            Weekly Revenue
          </h4>
          {isDashboardLoading ? (
            <div className="animate-pulse h-5 w-8 bg-gray-200 rounded"></div>
          ) : (
            <span className="text-[#121212] text-sm font-normal">
              ${revenueData.weeklyRevenue}
            </span>
          )}
        </div>
        <div>
          <h4 className="text-[#121212] text-sm font-bold relative before-circle before:bg-[#BE7CEC] before:-left-5">
            Monthly Revenue
          </h4>
          {isDashboardLoading ? (
            <div className="animate-pulse h-5 w-8 bg-gray-200 rounded"></div>
          ) : (
            <span className="text-[#121212] text-sm font-normal">
              ${revenueData.monthlyRevenue}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default RevenueChart;
