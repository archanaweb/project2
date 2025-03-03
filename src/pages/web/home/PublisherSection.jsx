import { Link } from "react-router-dom"

const PublisherSection = () => {
  return (
    <div id="publishers" className="relative pt-[160px] px-[2rem] max-sm:px-0" style={{height: 'max-content'}}>
        <div className="absolute inset-0 bg-no-repeat bg-center z-10" style={{backgroundImage: "url('/publisherMap.png')"}}></div>
        <div className="absolute top-[90%] left-0 right-0 bottom-[-6rem]" style={{backgroundImage: 'linear-gradient(to top, #FF530040, #FF530010)'}}></div>

        <h3 className="text-[45px] font-extrabold leading-[54px] text-[#FF5300] text-center z-10 relative max-sm:text-[28px] max-sm:leading-[32px] max-sm:text-start">PUBLISHERS</h3>

        <div className="w-[116px] h-[3px] bg-[#FF5300] mt-[100px] z-10 relative max-sm:m-[16px_0]"></div>

        <div className="flex justify-between pt-[20px] items-center z-10 relative max-md:flex-col max-md:gap-12">
            <h3 className="font-bold text-[36px] leading-[44px] max-w-[620px] max-sm:text-[20px] max-sm:leading-[24px]">The Only Platform You Need to Earn Good Revenue</h3>
            <Link to="/signup" className="bg-[#FF5300] text-white w-[210px] h-[45px] p-[4px] px-[8px] border border-transparent rounded-full flex justify-center items-center max-md:w-full">Sign Up</Link>
        </div>

        <div className="flex justify-center pt-[100px] gap-[5.8rem] flex-wrap z-10 relative max-md:gap-8">
            <div className="relative flex sm:flex-row md:flex-col flex-col items-center min-h-[310px] w-[310px] p-[40px] border-4 border-white rounded-[12px] gap-[1rem] max-mlg:w-full" style={{backgroundImage: 'linear-gradient(to top, #FF5300, #FFB84D)', height: 'max-content'}}>
                <img className="absolute left-[-24px] right-[-24px] min-w-[390px] top-[-24px] max-mlg:hidden" src="/pubcard1top.png" />
                <img className="absolute min-w-[344px] left-[-24px] right-[-24px] bottom-[-24px] max-mlg:hidden" src="/pubcard1bottom.png"/>
                <svg className="absolute min-w-[344px] right-0 left-[200px] z-10 max-mlg:hidden" style={{top: 'calc(50% - 15px)'}} width="26" height="30" viewBox="0 0 26 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.0419922 28.3691C0.0419922 29.1386 0.87478 29.6198 1.54145 29.2355L24.7309 15.8665C25.3983 15.4817 25.3983 14.5186 24.7309 14.1338L1.54145 0.764842C0.874779 0.380501 0.0419922 0.861662 0.0419922 1.63118V28.3691Z" fill="url(#paint0_linear_952_789)"></path>
                    <defs>
                        <linearGradient id="paint0_linear_952_789" x1="13.1378" y1="30.0999" x2="23.5437" y2="0.735343" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#FF5300"></stop>
                            <stop offset="1" stopColor="#FFB84D"></stop>
                        </linearGradient>
                    </defs>
                </svg>
                <div className="bg-white rounded-full min-h-[90px] min-w-[90px] flex justify-center items-center">
                    <img src="/anouncement.png" alt="" />
                </div>
                <p className="text-white text-[14px] font-semibold text-center">5000+ Active Campaigns in various verticals such as CPA, CPL, CPI, CPS, CPC, APPS, Surveys, etc</p>
            </div>
            <div className="relative flex sm:flex-row md:flex-col flex-col items-center min-h-[310px] w-[310px] p-[40px] border-4 border-white rounded-[12px] gap-[1rem] max-mlg:w-full" style={{backgroundImage: 'linear-gradient(to top, #FF5300, #FFB84D)', height: 'max-content'}}>
                <img className="absolute min-w-[344px] left-[-24px] right-[-24px] top-[-24px] max-mlg:hidden" src="/pubcard2top.png" />
                <img className="absolute left-[-24px] right-[-24px] min-w-[390px] min-h-[180px] bottom-[-24px] max-mlg:hidden" src="/pubcard2bottom.png" />
                <svg className="absolute min-w-[344px] right-0 left-[200px] z-10 max-mlg:hidden" style={{top: 'calc(50% - 18px)'}} width="26" height="30" viewBox="0 0 26 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.0419922 28.3691C0.0419922 29.1386 0.87478 29.6198 1.54145 29.2355L24.7309 15.8665C25.3983 15.4817 25.3983 14.5186 24.7309 14.1338L1.54145 0.764842C0.874779 0.380501 0.0419922 0.861662 0.0419922 1.63118V28.3691Z" fill="url(#paint0_linear_952_789)"></path>
                    <defs>
                        <linearGradient id="paint0_linear_952_789" x1="13.1378" y1="30.0999" x2="23.5437" y2="0.735343" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#FF5300"></stop>
                            <stop offset="1" stopColor="#FFB84D"></stop>
                        </linearGradient>
                    </defs>
                </svg>
                <div className="bg-white rounded-full min-h-[90px] min-w-[90px] flex justify-center items-center">
                    <img src="/bag.png" alt="" />
                </div>
                <p className="text-white text-[14px] font-semibold text-center">Highest Paying Offers for 195+ Countries. We are constantly working on getting and adding new highest-paying campaigns for our Publishers.</p>
            </div>
            <div className="relative flex sm:flex-row md:flex-col flex-col items-center min-h-[310px] w-[310px] p-[40px] border-4 border-white rounded-[12px] gap-[1rem] max-mlg:w-full" style={{backgroundImage: 'linear-gradient(to top, #FF5300, #FFB84D)', height: 'max-content'}}>
                <img className="absolute min-w-[344px] left-[-24px] right-[-24px] top-[-24px] max-mlg:hidden" src="/pubcard3top.png" />
                <img className="absolute min-w-[344px] left-[-24px] right-[-24px] bottom-[-24px] max-mlg:hidden" src="/pubcard3bottom.png" />
                <div className="bg-white rounded-full min-h-[90px] min-w-[90px] flex justify-center items-center">
                    <img src="/light.png" alt="" />
                </div>
                <p className="text-white text-[14px] font-semibold text-center">Faster payments, easy integration, reliable support, and much more</p>
            </div>
        </div>
    </div>
  )
}

export default PublisherSection