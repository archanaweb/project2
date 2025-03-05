import Iframe from "./Iframe";

const LgDecicesView = () => {
  return (
    <div className="flex-[1_1_643px] max-lg:min-w-[350px] sm:order-2 order-1">
      <div className="flex justify-center">
        <div className="border-[1rem] border-[#1A1A1A] rounded-[20px] outline outline-gray-100 relative min-w-full min-h-[500px]">
          {/* <img
                  src="/publisher/offerwall/lg-view.png"
                  alt=""
                  className="w-full"
                /> */}
          <Iframe />
        </div>
      </div>
    </div>
  );
};

export default LgDecicesView;
