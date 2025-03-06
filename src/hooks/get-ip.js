import { useEffect, useState } from "react";

// Get IP Hook
const useGetIP = () => {
  const [ip, setIp] = useState("");

  useEffect(() => {
    fetch("https://api64.ipify.org?format=json")
      .then((response) => response.json())
      .then((data) => setIp(data.ip))
      .catch((error) => console.error("Error fetching IP:", error));
  }, []);

  return ip; 
};

export default useGetIP;
