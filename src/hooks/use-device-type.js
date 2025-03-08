import { useState, useEffect } from "react";

function useDeviceType() {
  const [deviceType, setDeviceType] = useState("All");

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    
    if (/windows phone/i.test(userAgent)) {
      setDeviceType("Android");
    } else if (/Android/i.test(userAgent)) {
      setDeviceType("Android");
    } else if (/iPad/.test(userAgent) && !window.MSStream) {
      setDeviceType("IOS");
    } else if (/iPhone/.test(userAgent) && !window.MSStream) {
      setDeviceType("IOS");
    } else if (/iPod/.test(userAgent) && !window.MSStream) {
      setDeviceType("IOS");
    } else if (/Windows/i.test(userAgent)) {
      setDeviceType("All");
    } else {
      setDeviceType("All");
    }
  }, []);

  return deviceType;
}

export default useDeviceType;
