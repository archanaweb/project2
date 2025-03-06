import { useEffect, useState } from "react";

const RenderStatus = ({status}) => {
  const [classes, setClasses] = useState("");

  useEffect(() => {
    if (status === "completed")
      setClasses("border-[#00F890] bg-[#EEFFF8] text-[#00F890]");
    if (status === "reversed")
      setClasses("border-[#FF2222] bg-[#FFF5F5] text-[#FF2222]");
  }, []);
  return (
    <span
      className={`border ${classes} text-[14px] font-semibold w-full md:min-w-[72px] md:max-w-fit flex items-center px-4 capitalize h-[35px] rounded-full`}
    >
      {status}
    </span>
  );
};

export default RenderStatus;
