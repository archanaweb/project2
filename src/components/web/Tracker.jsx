import { Riple } from "react-loading-indicators";

const Tracker = () => {
  return (
    <div
      className="fixed top-0 left-0 z-[9999999] min-h-full min-w-full flex flex-col items-center justify-center"
      style={{
        background:
          "radial-gradient(circle, rgba(226,237,255,1) 27%, rgba(247,249,250,1) 99%)",
      }}
    >
      <div className="mb-6">
        <img src="/opinionuniverse.png" className="max-w-[300px]" />
      </div>

      <Riple color="#ff5300" size="large" text="" textColor="" />
    </div>
  );
};

export default Tracker;
