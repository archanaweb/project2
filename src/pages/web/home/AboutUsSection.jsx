
const AboutUsSection = () => {
  return (
    <div id="about-us" className="flex flex-col justify-between gap-[3rem] relative pt-[160px] h-max px-[2rem] max-sm:px-0">
        <div className="absolute bg-[#FF530060] h-[110px] w-[110px] border border-transparent rounded-full z-[1]   top[85%] left-[120px]"></div>
        <div className="absolute bg-[#FF530060] border border-transparent rounded-full z-[1] top-[20%] left-[calc(100%-560px)] h-[200px] w-[200px]"></div>
        <div className="absolute bg-[#FF530060] border border-transparent rounded-full z-[1] top-[50%] left-[calc(100%-320px)] h-[180px] w-[180px]"></div>

        <h3 className="text-[45px] font-extrabold text-center leading-[54px] text-[#FF5300] z-[10] relative max-sm:text-[28px] max-sm:leading-[32px] max-sm:text-start">ABOUT US</h3>

        <div className="flex z-10">
            <div className="w-1/2 flex items-center pr-[40px] max-mlg:w-full max-mlg:pr-0">
                <p>
                    Opinion Universe is the Perfect and Most Rewarding way to Monetize your User Base. We are constantly enhancing our solutions to provide the best experience and opportunities to earn more revenue for our publishers. We offer various advertising verticals such as CPA, CPL, CPI, CPS, CPC, APPS, Surveys, etc.
                </p>
            </div>
            <div className="w-1/2 flex items-center justify-center pl-[100px] max-mlg:hidden">
                <img src="/aboutImg.png" alt="" />
            </div>
        </div>

        <div className="flex justify-evenly flex-wrap z-10 max-sm:mt-8 max-sm:gap-8">
            <div className="flex flex-col items-center justify-center gap-4 min-w-[120px]">
                <div className="h-[70px] w-[70px] rounded-full border-2 border-[#FF5300] bg-[#FFF3EC] flex justify-center items-center">
                    <img src="/aboutActiveLogo.png" alt="" className="w-[40px] h-[26.53px]" />
                </div>
                <h3  className="text-[18px] font-bold">5000+</h3>
                <p className="text-[15px] font-normal">Active Campaigns</p>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 min-w-[120px]">
                <div className="h-[70px] w-[70px] rounded-full border-2 border-[#FF5300] bg-[#FFF3EC] flex justify-center items-center">
                    <img src="/aboutPublisherLogo.png" alt="" className="w-[40px] h-[26.53px]" />
                </div>
                <h3  className="text-[18px] font-bold">10K+</h3>
                <p className="text-[15px] font-normal">Publishers</p>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 min-w-[120px]">
                <div className="h-[70px] w-[70px] rounded-full border-2 border-[#FF5300] bg-[#FFF3EC] flex justify-center items-center">
                    <img src="/aboutActiveUserLogo.png" alt="" className="w-[40px] h-[26.53px]" />
                </div>
                <h3  className="text-[18px] font-bold">1M+</h3>
                <p className="text-[15px] font-normal">Offers Completed</p>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 min-w-[120px]">
                <div className="h-[70px] w-[70px] rounded-full border-2 border-[#FF5300] bg-[#FFF3EC] flex justify-center items-center">
                    <img src="/aboutOfferCompletedLogo.png" alt="" className="w-[40px] h-[26.53px]" />
                </div>
                <h3 className="text-[18px] font-bold">5000+</h3>
                <p className="text-[15px] font-normal">Active Campaigns</p>
            </div>

        </div>
    </div>
  )
}

export default AboutUsSection