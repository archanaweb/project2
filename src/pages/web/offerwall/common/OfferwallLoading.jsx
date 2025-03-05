import { Riple } from "react-loading-indicators";

export const OfferwallLoading = () => {
    return (
      <div className="bg-white w-full p-[14px] max-sm:p-[8px] rounded-[10px] gap-[10px] min-h-[200px] shadow-inner flex flex-col items-center justify-center">
        <Riple color="#ff5300" size="medium" text="" textColor="" />
      </div>
    );
  }