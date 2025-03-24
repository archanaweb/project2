
import { useState, useEffect } from "react";
import { toast } from "react-toastify";

function useDeviceType() {
  const [deviceType, setDeviceType] = useState("All");

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;

    if (/windows phone/i.test(userAgent)) {
      toast.success(`window Phone: ${userAgent}`);
      setDeviceType("Android");
    } else if (/Android/i.test(userAgent)) {  
      toast.success(`Android: ${userAgent}`);
      setDeviceType("Android");
    } else if (/iPad/.test(userAgent) && !window.MSStream) {
      toast.success(`iPad: ${userAgent}`);
      setDeviceType("iPad");
    } else if (/iPhone/.test(userAgent) && !window.MSStream) {
      toast.success(`iPhone: ${userAgent}`);
      setDeviceType("iPhone");
    } else if (/iPod/.test(userAgent) && !window.MSStream) {
      toast.success(`iPod: ${userAgent}`);
      setDeviceType("iPod");
    } else if (/Windows/i.test(userAgent)) {
      toast.success(`windows: ${userAgent}`);
      setDeviceType("All");
    } else if (/Macintosh|Mac OS X/i.test(userAgent)) {  
      toast.success(`Mac: ${userAgent}`);
      setDeviceType("All");
    } else {
      toast.success(`Mac: ${userAgent}`);
      setDeviceType("All");
    }
  }, []);

  return deviceType;
}

export default useDeviceType;




