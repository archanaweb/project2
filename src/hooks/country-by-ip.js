import { useEffect, useState } from "react";

const useCountryByIp = () => {
  const [countryCode, setCountryCode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountryCode = async () => {
      try {
        const response = await fetch("http://ip-api.com/json/");
        const data = await response.json();
        if (data && data.countryCode) {
          setCountryCode(data.countryCode);
        } else {
          setError("Country code not found");
        }
      } catch (err) {
        setError("Failed to fetch country code");
      } finally {
        setLoading(false);
      }
    };

    fetchCountryCode();
  }, []);

  return { countryCode, loading, error };
};

export default useCountryByIp;
