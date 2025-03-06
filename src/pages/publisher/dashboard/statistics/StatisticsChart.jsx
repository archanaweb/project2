import Chart from 'react-apexcharts';

const StatisticsChart = ({statData}) => {
  // Mock data
  const statRevenue = statData?.statRevenue ?? [120, 150, 180, 220, 300, 400, 500];
  const statClicks = statData?.statClicks ?? [100, 130, 170, 200, 240, 280, 350];
  const statConversions = statData?.statConversions ?? [80, 110, 140, 180, 220, 270, 320];
  const statDays = statData?.statDays ?? ['29 Mar', '30 Mar', '31 Mar', '1 Apr', '2 Apr', '3 Apr', '4 Apr'];
  const Currencies = [{ ISOCurrencyCode: 'USD', CurrencySymbol: '$' }];
  const cur = 'USD';
  const cur_value = 1.0;

  const options = {
    legend: {
      position: 'top',
    },
    series: [
      {
        name: 'Revenue',
        type: 'line',
        data: [...statRevenue].reverse(),
      },
      {
        name: 'Clicks',
        type: 'line',
        data: [...statClicks].reverse(),
      },
      {
        name: 'Conversions',
        type: 'line',
        data: [...statConversions].reverse(),
      },
    ],
    colors: ['#6BCDFE', '#FF5300', '#4FCF77'],
    chart: {
      height: '350px',
      type: 'line',
    },
    stroke: {
      width: [5, 5, 5],
      curve: 'smooth',
    },
    markers: {
      size: 4,
    },
    xaxis: {
      categories: [...statDays].reverse(),
    },
    yaxis: [
      {
        seriesName: 'Revenue',
        decimalsInFloat: 2,
        labels: {
          formatter: (value) => {
            const FilteredCurrency = Currencies.filter((item) => item.ISOCurrencyCode === cur);
            const FilteredCurrencySymbol = FilteredCurrency[0]?.CurrencySymbol;
            return (FilteredCurrencySymbol ? FilteredCurrencySymbol : '$') + (cur_value ? cur_value * value.toFixed(2) : value.toFixed(2));
          },
        },
        style: {
          color: '#ADADAD',
        },
      },
      {
        seriesName: 'Clicks',
        opposite: true,
        decimalsInFloat: 0,
      },
      {
        seriesName: 'Clicks',
        opposite: true,
        show: false,
        decimalsInFloat: 0,
      },
    ],
  };

  return <Chart options={options} series={options.series} type="line" height={350} />;
};

export default StatisticsChart;
