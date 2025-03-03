
const TrackingSection = () => {
  return (
    <section className="h-max flex flex-col gap-[3rem] relative px-8 max-sm:px-0" id="track">
        <div className="absolute bg-[#FF530060] h-[110px] w-[110px] border border-transparent rounded-full z-1 top-[55%] left-[calc(100%-85px)]"></div>
        <h3 className="text-[45px] font-extrabold leading-[54px] font-montserrat text-center text-[#FF5300] z-10 relative max-sm:text-[28px] w-full max-sm:leading-[32px] max-sm:text-start">Tracking Partners</h3>
        <div className="flex justify-evenly gap-[1rem] flex-wrap z-10 w-full">
            <img src="/trackFirst.png" alt="" />
            <img src="/trackSecond.png" alt="" />
            <img src="/trackThird.png" alt="" />
            <img src="/trackForth.png" alt="" />
            <img src="/trackFifth.png" alt="" />
        </div>
    </section>
  )
}

export default TrackingSection













