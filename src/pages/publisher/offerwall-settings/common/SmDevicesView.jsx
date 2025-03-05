import Iframe from "./Iframe";

const SmDevicesView = () => {
  return (
    <div className="sm:flex-[1_1_350px] max-w-[350px] max-lg:min-w-[350px] sm:order-1 order-2">
      <div className="flex justify-center">
        <div className="border-[1rem] border-[#1A1A1A] rounded-[20px] outline outline-gray-100 relative min-w-full min-h-[500px]">
          <span className="bg-[#1A1A1A] block h-1 rounded w-8 absolute top-1 left-1/2 -translate-x-1/2"></span>
          {/* <img
                  src="/publisher/offerwall/sm-view.png"
                  alt=""
                  className="w-full"
                /> */}
          <Iframe />
        </div>
      </div>
    </div>
  );
};

export default SmDevicesView;
