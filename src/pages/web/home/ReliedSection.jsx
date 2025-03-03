
const ReliedSection = () => {
  return (
    <div className="h-max relative px-[2rem] max-sm:px-0">
        <div className="absolute top-0 left-[calc(100%+35px)] z-10 bg-gradient-to-t from-[#FF5300] to-[#FFB84D] bg-[#FF530060] h-[110px] w-[110px] border border-transparent rounded-full"></div>

        <h3 className="font-semibold text-[45px] leading-[54px] text-center z-10 relative max-md:text-[28px] max-md:leading-[32px] max-sm:text-start">RELIED UPON BY OVER <span className="text-[#FF5300] font-extrabold">10K+ PUBLISHERS</span></h3>

        {/* offer section */}
        <div className="flex flex-row justify-between items-center pt-[40px] relative">
            <div className="absolute bg-[#FF530060] h-[110px] w-[110px] border border-transparent rounded-full z-1 top-1/2 left-[-40px]"></div>
            <div className="absolute bg-[#FF530060] h-[110px] w-[110px] border border-transparent rounded-full z-1 top-[75%] left-[calc(100%-120px)]"></div>
            <div className="w-[50%] z-5 flex items-center justify-start max-mlg:hidden">
                <img className="z-10" src="/offerMainImg.png" alt="" />
            </div>
            <div className="w-[50%] flex items-center gap-[1rem] max-mlg:w-full">
                <div className="z-10">
                    <img className="pb-[20px]" src="/offersImg.png" alt="" />
                    <div className="w-[116px] h-[3px] bg-[#FF5300]"></div>
                    <h3 className="font-bold text-[36px] leading-[44px] max-w-[620px] max-sm:text-[20px] max-sm:leading-[24px]">Offers</h3>
                    <p className="pt-[10px] text-[15px] font-normal">Utilize precise control over our offers to display users the most relevant content, ensuring impactful results.</p>
                </div>
                <img className="z-10" src="/offerTextLogo.png" alt="" />
            </div>
        </div>

        {/* game section */}
        <div className="flex justify-between items-center relative">
            <div className="absolute bg-[#FF530060] h-[110px] w-[110px] border border-transparent rounded-full z-1 top-[75%] left-[-40px]"></div>

            <div className="w-[50%] flex items-center gap-[1rem] max-mlg:w-full">
                <img className="pb-[20px] z-10" src="/gamesLogo.png" alt="" />
                <div className="z-10">
                    <img className="pb-[20px]" src="/dizeImg.png" alt="" />
                    <div className="w-[116px] h-[3px] bg-[#FF5300]"></div>
                    <h3 className="font-bold text-[36px] leading-[44px] max-w-[620px] max-sm:text-[20px] max-sm:leading-[24px]">Games</h3>
                    <p className="pt-[10px] text-[15px] font-normal">Benefit from our top game advertisers who are eager to pay for testing your game. Encourage your users to explore games and earn rewards as motivation.</p>
                </div>
            </div>

            <div className="w-[50%] z-5 flex items-center justify-end max-mlg:hidden">
                <img className="z-10" src="/gamesImg.png" alt="" />
            </div>
        </div>

        {/* live section */}
        <div className="flex flex-row justify-center items-center pt-[40px] relative">
            <div className="absolute bg-[#FF530060] h-[110px] w-[110px] border border-transparent rounded-full z-1 top-[45%] left-[-40px]"></div>
            <div className="absolute bg-[#FF530060] h-[110px] w-[110px] border border-transparent rounded-full z-1 top-[65%]" style={{left: 'calc(100% - 120px)'}}></div>

            {/* left side */}
            <div className="w-[50%] z-5 flex items-center justify-start max-mlg:hidden">
                <img className="z-10" src="/liveSurvey.png" alt="" />
            </div>

            {/* right side */}
            <div className="w-[50%] flex items-center gap-[1rem] max-mlg:w-full">
                <div className="z-10">
                    <img className="pb-[20px]" src="/liveSurveyImg.png" alt="" />
                    <div className="w-[116px] h-[3px] bg-[#FF5300]"></div>
                    <h3 className="font-bold text-[36px] leading-[44px] max-w-[620px] max-sm:text-[20px] max-sm:leading-[24px]">Live Survey</h3>
                    <p className="pt-[10px] text-[15px] font-normal">Explore high-quality survey inventory featuring top eCPM rates from our exclusive providers, delivering an exceptional user experience.</p>
                </div>
                <img className="pb-[20px] z-10" src="/liveSurveyLogo.png" alt="" />
            </div>

        </div>

        {/* survey section */}
        <div className="flex justify-between items-center relative">
            <div className="absolute top-0 left-[-180px] z-10 bg-[#FF530060] h-[110px] w-[110px] border border-transparent rounded-full" style={{backgroundImage: 'linear-gradient(to top, #FF5300, #FFB84D)'}}></div>


            <div className="w-[50%] flex items-center gap-[1rem] max-mlg:w-full">
                <img className="pb-[20px] z-10" src="/surveyLogo.png" alt="" />
                <div className="z-10">
                    <img className="pb-[20px]" src="/surveyImg.png" alt="" />
                    <div className="w-[116px] h-[3px] bg-[#FF5300]"></div>
                    <h3 className="font-bold text-[36px] leading-[44px] max-w-[620px] max-sm:text-[20px] max-sm:leading-[24px]">Survey</h3>
                    <p className="pt-[10px] text-[15px] font-normal">Unlock faster conversions with our top-notch EPC high-converting survey routers designed specifically for your traffic.</p>
                </div>
            </div>

            <div className="w-[50%] z-5 flex items-center justify-end max-mlg:hidden">
                <img className="z-10" src="/SurveyImgMain.png" alt="" />
            </div>
        </div>

        {/* ads section */}
        <div className="flex flex-row justify-center items-center pt-[40px] relative">
            <div className="absolute bg-[#FF530060] h-[110px] w-[110px] border border-transparent rounded-full z-1 top-[45%] left-[-40px]"></div>
            <div className="absolute bg-[#FF530060] h-[110px] w-[110px] border border-transparent rounded-full z-1 top-[65%]" style={{left: 'calc(100% - 120px)'}}></div>

            {/* left side */}
            <div className="w-[50%] z-5 flex items-center justify-start max-mlg:hidden">
                <img className="z-10" src="/ptcImgMain.png" alt="" />
            </div>

            {/* right side */}
            <div className="w-[50%] flex items-center gap-[1rem] max-mlg:w-full">
                <div className="z-10">
                    <img className="pb-[20px]" src="/ptcImg.png" alt="" />
                    <div className="w-[116px] h-[3px] bg-[#FF5300]"></div>
                    <h3 className="font-bold text-[36px] leading-[44px] max-w-[620px] max-sm:text-[20px] max-sm:leading-[24px]">PTC Ads</h3>
                    <p className="pt-[10px] text-[15px] font-normal">PTC ads are online ads where advertisers pay publishers for clicks. Users earn small rewards for clicking and viewing these ads.</p>
                </div>
                <img className="pb-[20px] z-10" src="/ptcLogo.png" alt="" />
            </div>

        </div>

    </div>
  )
}

export default ReliedSection