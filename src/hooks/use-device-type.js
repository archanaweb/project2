import { useState, useEffect } from "react";
import { toast } from "react-toastify";

function useDeviceType() {
  const [deviceType, setDeviceType] = useState("All");

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;

    toast.success(`userAgent: ${userAgent}`);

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
    } else if (/Macintosh|Mac OS X/i.test(userAgent)) {
      setDeviceType("All");
    } else if (/Windows/i.test(userAgent)) {
      setDeviceType("All");
    } else {
      setDeviceType("All");
    }
  }, []);

  return deviceType;
}

export default useDeviceType;
