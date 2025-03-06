import { useState, useEffect } from "react";

function useDeviceType() {
  const [deviceType, setDeviceType] = useState("unknown");

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    
    if (/windows phone/i.test(userAgent)) {
      setDeviceType("Android");
    } else if (/Android/i.test(userAgent)) {
      setDeviceType("Android");
    } else if (/iPad/.test(userAgent) && !window.MSStream) {
      setDeviceType("iPad");
    } else if (/iPhone/.test(userAgent) && !window.MSStream) {
      setDeviceType("iPhone");
    } else if (/iPod/.test(userAgent) && !window.MSStream) {
      setDeviceType("iPod");
    } else if (/Windows/i.test(userAgent)) {
      setDeviceType("Windows");
    } else {
      setDeviceType("unknown");
    }
  }, []);

  return deviceType;
}

export default useDeviceType;
