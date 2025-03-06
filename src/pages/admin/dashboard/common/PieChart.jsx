import Chart from 'react-apexcharts';

const PieChart = () => {
  const options = {
    labels: ['50%', '30%', '20%'],
    colors: ['#BE7CEC', '#4FCF77', '#6BCDFE'],
    legend: {
      position: 'bottom',
    },
    dataLabels: {
      style: {
        fontSize: '16px',
        fontWeight: '600',
        colors: ['#FFFFFF'], 
        fontFamily: 'montserrat',
      },
    },
  };

  const series = [50, 30, 20];

  return (
    <div className="w-full max-w-md mx-auto">
      <Chart options={options} series={series} type="pie" width="100%" />
    </div>
  );
};

export default PieChart;
