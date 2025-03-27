
const RewardSection = () => {
  return (
    <div className="flex items-center max-lg:flex-wrap justify-between gap-8">

        <div className="max-w-lg relative">
            <div className="w-[254px] h-[246px] rounded-full bg-gradient-to-r from-[#FF5300] to-[#FFB84D] blur-[130px] absolute -top-[200px] -left-[100px] -z-[1]"></div>
            <h3 className="text-[24px] font-semibold text-[#FF5300]">What Are Rewarded Ads?</h3>
            <h1 className="text-[32px] text-[#000000] font-poppins font-medium leading-10">Nowadays, users are forced to watch ads at the wrong place, at the wrong time - ads 
                <span className="text-[#FF5300]"> they don't like</span>
            </h1>
            <p className="text-lg text-[#000000] mt-4">Experience the power of rewarded ads, where users decide when and how to engage, ensuring a smooth and enjoyable interaction. Gain their full attention and foster lasting brand loyalty. Forget disruptive tactics—embrace rewarded ads and take your advertising to the next level!</p>

            <div className="w-[254px] h-[246px] rounded-full bg-gradient-to-r from-[#FF5300] to-[#FFB84D] blur-[130px] absolute -bottom-[200px] right-0 -z-[1]"></div>
        </div>

        <div className="flex justify-end">
            <img src="./new-assets/rewarded-ads.png" alt="rewarded-ads-img" />
        </div>

    </div>
  )
}

export default RewardSection