import { Link } from "react-router-dom"

const HeroSection = () => {
  
  return (
    <div id="home" className="flex justify-between h-[580px] relative px-8 max-md:px-0 max-md:p-[2rem_0_2rem_0] max-md:h-auto">
        {/* hero bottom */}
        <div className="absolute h-full w-full bg-gradient-to-t from-[#FFB84D30] to-[#FFB84D10] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[40%]"></div>

        {/* hero left */}
        <div className={`flex flex-col w-[45%] gap-[2rem] justify-start pt-[9rem] z-10 max-mlg:w-full max-md:pt-0 max-md:px-4 max-md:pb-8`}>
            <div className="flex flex-col gap-[2rem] w-[min(600px,_90%)] pr-[6rem] max-mlg:pr-0 max-mlg:w-full">
                <h1 className="font-semibold text-[45px] leading-[54px] text-start z-10 relative max-md:text-[28px] max-md:leading-[32px]">
                    The Perfect and <span className="text-[#FF5300] font-black">Most Rewarding</span> way to <span className="text-[#FF5300] font-black">Monetize</span> your User Base
                </h1>
                <p className="text-[15px] font-normal text-start">Maximize your product's revenue potential while ensuring a seamless user experience. Allow users to share their opinions, engage in gaming, and accumulate your in-app currency hassle-free.</p>
            </div>

            <Link to="/signup" className="bg-[#FF5300] text-white w-[210px] h-[45px] p-[4px] px-[8px] border border-transparent rounded-full flex justify-center items-center max-mlg:mx-auto max-md:w-full">Sign Up</Link>
        </div>

        {/* hero right */}
        <div className={`w-[55%] relative z-10 max-mlg:hidden`}>
          <img className="z-10 bottom-0 right-[200px] absolute" src="/heroFront.png" alt=""/>
          <img className="z-0 bottom-[50px] right-0 absolute" src="/heroBack.png" alt="" />
        </div>
    </div>
  )
}

export default HeroSection