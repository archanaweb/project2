import { Riple } from "react-loading-indicators";

const DemographyLoading = () => {
  return (
    <div className="absolute top-0 left-0 w-full h-full backdrop-sepia-0 bg-white/50 backdrop-blur z-[9999] flex items-center justify-center">
      <Riple color="#ff5300" size="large" text="" textColor="" />
    </div>
  );
};

export default DemographyLoading;
