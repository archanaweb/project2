import { useState, useEffect } from "react";

function useDeviceType() {
  const [deviceType, setDeviceType] = useState("unknown");

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;

    if (/windows phone/i.test(userAgent)) {
      setDeviceType("Windows Phone");
    } else if (/android/i.test(userAgent)) {
      setDeviceType("Android");
    } else if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
      setDeviceType("iOS");
    } else if (/Win/i.test(userAgent)) {
      setDeviceType("Windows");
    } else {
      setDeviceType("unknown");
    }
  }, []);

  return deviceType;
}

export default useDeviceType;
