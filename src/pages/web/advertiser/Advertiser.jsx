import AndroidSVG from "../../../components/icons/AndroidSVG";
import AppleSVG from "../../../components/icons/AppleSVG";
import Advantages from "./Advantages";
import AudienceSection from "./AudienceSection";
import RewardSection from "./RewardSection";
import TopVerticalSection from "./TopVerticalSection";
import TraficTypeSection from "./TraficTypeSection";

const Advertiser = () => {
  return (
    <>
      <main className="flex flex-col gap-[6rem] mx-auto p-[1rem_5rem_5rem_5rem] overflow-hidden relative  bg-transparent w-full max-mlg:py-8 max-mlg:px-4 max-mlg:gap-4">
        <div className="grid lg:grid-cols-2 gap-12 w-full min-h-screen pt-24">
          <div className="relative">
            <div>
              <h4 className="text-md font-bold text-[#1E1E1E]">Advertisers</h4>
              <h3 className="text-[48px] font-light text-[#000000] leading-[57px]">
                Why Advertise <br />{" "}
                <span className="text-[#FF5300] font-bold">With Us?</span>
              </h3>
            </div>
            <p className="text-[#000000] opacity-50 text-md font-semibold mt-4 max-w-[548px]">
              Elevate your brand, attract fresh audiences, and unlock your
              product’s global impact! Reach millions of active users across
              countless apps and websites, enabling effortless user acquisition
              for unparalleled growth and visibility.
            </p>
            <div className="flex items-center lg:gap-8 max-lg:gap-4 flex-wrap mt-8">
              <button
                type="button"
                className="border border-[#FF5300] bg-[#FFF3EC] rounded-full shadow-[-3px_2px_5px_0_rgba(255,100,26,0.2),3px_2px_8px_0_rgba(255,255,255,0.8)] h-[45px] min-w-[200px] max-sm:w-full px-4 text-md font-medium text-[#FF5300]"
              >
                Start a campaign
              </button>
              <button
                type="button"
                className="border border-[#FF5300] bg-[#FF5300] rounded-full shadow-[-3px_2px_5px_0_rgba(255,100,26,0.2),3px_2px_8px_0_rgba(255,255,255,0.8)] h-[45px] min-w-[200px] max-sm:w-full px-4 text-md font-medium text-white"
              >
                Contact Sales
              </button>
            </div>

            <div className="w-[213px] h-[200px] rounded-full bg-gradient-to-r from-[#FF5300] to-[#FFB84D] blur-[250px] absolute right-[3%] bottom-[3%]"></div>
          </div>

          <div className="relative z-20">
            <div className="h-[535px] w-[508px] rounded-full bg-[#FF5300] blur-[100px] absolute top-[60px] left-1/2 -translate-x-1/2 -z-[1]"></div>
            <div className="flex flex-col items-center relative">
              <div>
                <img
                  src="./new-assets/advetiser-hero-section.png"
                  loading="lazy"
                  alt="opinion_advetiser-hero-section"
                />
              </div>

              <div className="absolute top-[34%] rounded-md bg-white max-w-sm pt-2 px-3 pb-3 flex flex-col gap-2 shadow-[0px_4px_15px_0px_rgba(0,0,0,0.79)]">
                <div className="flex gap-2">
                  <div className="bg-gradient-to-b from-[#FFA478] via-[#FFA478] to-[#FF5300] h-[50px] min-w-[50px] rounded-sm flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="29"
                      viewBox="0 0 32 29"
                      fill="none"
                    >
                      <path
                        d="M12.912 28.84V0.0399971H19.504V28.84H12.912ZM0.88 17.64V11.24H31.6V17.64H0.88Z"
                        fill="#FFEDE4"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[#1E1E1E] text-sm font-bold">
                      Add Your game here.
                    </h4>
                    <p className="text-[11px] text-[#1E1E1E] font-nomal pr-8">
                      First time users. Reach 1 - 200 Meters. Complete within 30
                      days. You must click allow if tracking...
                    </p>
                  </div>
                </div>
                <div className="bg-[#FF641A] rounded-[5px] w-full h-9 p-1">
                  <div className="flex gap-2 h-full w-36 border-r">
                    <span className="bg-white rounded-sm p-1">
                      <AppleSVG />
                    </span>
                    <span className="bg-white rounded-sm p-1">
                      <AndroidSVG />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Advantages */}
        <Advantages />

        {/* Rewarded Ads */}
        <RewardSection />

        {/* Trafic Type */}
        <TraficTypeSection />
      </main>
      {/* Top Vertical */}
      <TopVerticalSection />

    {/* Target audience */}
      <AudienceSection />
    </>
  );
};

export default Advertiser;
