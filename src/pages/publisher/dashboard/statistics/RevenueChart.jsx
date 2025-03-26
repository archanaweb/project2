import Chart from 'react-apexcharts';

const RevenueChart = ({revenueData, isDashboardLoading}) => {
  const options = {
    labels: ['Weekly Revenue', 'Monthly Revenue'],
    colors: ['#6BCDFE', '#A071FF'], 
    legend: {
      position: 'top',
    },
    dataLabels: {
      enabled: true,
      formatter: (val) => {
        console.log('val: ', val);
        return `$${revenueData.weeklyRevenue.toFixed(2)}`
      }, 
    },
    tooltip: {
      y: {
        formatter: (value) => `$${revenueData.monthlyRevenue.toFixed(2)}`, 
      },
    },
  };

  
  // const series = [revenueData.weeklyRevenue.toFixed(2), revenueData.monthlyRevenue.toFixed(2)]; 
  const series = [20, 80]; 
  
  return (
    <div>
      {
        revenueData && (
          <Chart options={options} series={series} type="pie" height={292} />
        )
      }
      <div className='flex justify-evenly'>
        <div>
            <h4 className='text-[#121212] text-sm font-bold relative before-circle before:bg-[#6BCDFE] before:-left-5'>Weekly Revenue</h4>
            {
              isDashboardLoading ? (
                <div className="animate-pulse h-5 w-8 bg-gray-200 rounded"></div>
              ) : (
                <span className='text-[#121212] text-sm font-normal'>${revenueData.weeklyRevenue}</span>
              )
            }
        </div>
        <div>
            <h4 className='text-[#121212] text-sm font-bold relative before-circle before:bg-[#BE7CEC] before:-left-5'>Monthly Revenue</h4>
            {
              isDashboardLoading ? (
                <div className="animate-pulse h-5 w-8 bg-gray-200 rounded"></div>
              ) : (
              <span className='text-[#121212] text-sm font-normal'>${revenueData.monthlyRevenue}</span>
            )
          }
        </div>
      </div>
    </div>
  );
};

export default RevenueChart;
