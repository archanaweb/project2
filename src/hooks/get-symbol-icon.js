export const useGetCurrencySymbol = (currencyCode) => {
  const currencyOptions = {
    'EUR': "€",
    'USD': "$",
    'JPY': "¥",
    'BGN': "лв.",
    'CZK': "Kč",
    'DKK': "kr.",
    'GBP': "£",
    'HUF': "Ft",
    'PLN': "zł",
    'RON': "RON",
    'SEK': "kr",
    'CHF': "CHF",
    'ISK': "ISK",
    'NOK': "kr",
    'TRY': "₺",
    'AUD': "$",
    'BRL': "R$",
    'CAD': "$",
    'CNY': "¥",
    'HKD': "HK$",
    'IDR': "Rp",
    'ILS': "₪",
    'INR': "₹",
    'KRW': "₩",
    'MXN': "$",
    'MYR': "RM",
    'NZD': "$",
    'PHP': "₱",
    'SGD': "$",
    'THB': "฿",
    'ZAR': "R",
  };

  const normalizedCode = currencyCode?.toUpperCase() || "USD";
  const symbol = currencyOptions[normalizedCode] || currencyOptions["USD"]; 

  return symbol;
};
