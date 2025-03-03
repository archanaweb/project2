
const WorkSection = () => {
  return (
    <div className="flex flex-col relative pb-[2rem]">
        <div className="absolute h-[300px] w-[300px] bg-[#FFB84D95] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute h-[900px] w-[90%] bg-[#FFB84D60] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-[65%] backdrop-blur-[12px] z-[1px]"></div>
        <div className="absolute h-full w-[70%] bg-[#FF530040] rounded-full top-1/2 left-1/2 -translate-x-[65%] -translate-y-[45%] backdrop-blur-[12px] z-[1px]"></div>

        <h3 className="font-semibold text-[45px] leading-[54px] text-center z-10 max-md:text-[28px] max-md:leading[32px] max-sm:text-start">HOW IT <span className="text-[#FF5300] font-extrabold">WORKS</span></h3>

        <div className="flex flex-row pt-[40px] relative">
            <svg className="absolute z-10 right-0 top-1/2" width="212" height="115" viewBox="0 0 212 115" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g opacity="0.3">
                    <path d="M204.39 0H136.357C134.339 0 132.403 0.801754 130.976 2.2289C129.549 3.65604 128.747 5.59166 128.747 7.60995L151.577 57.0746L128.747 106.539C128.747 108.558 129.549 110.493 130.976 111.92C132.403 113.347 134.339 114.149 136.357 114.149H204.39C206.408 114.149 208.344 113.347 209.771 111.92C211.198 110.493 212 108.558 212 106.539V7.60995C212 5.59166 211.198 3.65604 209.771 2.2289C208.344 0.801754 206.408 0 204.39 0Z" fill="#FF5300"></path>
                    <path d="M72.3415 91.3195H99.509L75.766 53.2697C76.3264 54.3515 76.6189 55.552 76.6189 56.7703C76.6189 57.9886 76.3264 59.1891 75.766 60.2709L65.5687 79.9046C64.8925 81.0749 64.5402 82.4042 64.548 83.7558C64.5558 85.1074 64.9235 86.4325 65.6131 87.5949C66.3028 88.7573 67.2897 89.7151 68.4722 90.3697C69.6548 91.0243 70.9903 91.3521 72.3415 91.3195ZM66.0118 33.7089C65.4503 32.6244 65.1776 31.4136 65.22 30.1931C65.2624 28.972 65.6188 27.7824 66.2548 26.7391C66.8908 25.6959 67.7848 24.8341 68.8508 24.2369C69.9168 23.6398 71.1186 23.3274 72.3405 23.33H72.3415H99.509V23.3301L99.52 23.3298C100.85 23.3006 102.161 23.6449 103.304 24.3236C104.448 25.0023 105.379 25.9882 105.99 27.1692L119.84 54.1072L119.84 54.1085C120.364 55.1192 120.637 56.2409 120.637 57.3791C120.637 58.5164 120.364 59.6371 119.842 60.6472C119.841 60.648 119.841 60.6489 119.84 60.6497L105.84 86.9753L105.838 86.9801C105.237 88.1394 104.329 89.1109 103.213 89.7881C102.097 90.4654 100.816 90.8222 99.5101 90.8195H99.509H72.3415V90.8193L72.3295 90.8196C71.067 90.8501 69.8192 90.5438 68.7144 89.9322C67.6095 89.3206 66.6875 88.4258 66.0432 87.3398C65.3988 86.2537 65.0553 85.0157 65.048 83.7529C65.0407 82.4901 65.3698 81.2481 66.0016 80.1547L66.0072 80.145L66.0124 80.135L76.2097 60.5014L76.21 60.5009C76.8072 59.3481 77.1189 58.0687 77.1189 56.7703C77.1189 55.472 76.8072 54.1926 76.21 53.0397L76.21 53.0397L76.2082 53.0364L66.0126 33.7105C66.0124 33.7099 66.0121 33.7094 66.0118 33.7089Z" stroke="#FF5300"></path>
                    <path d="M42.3113 26.9375C41.6685 25.6968 40.6965 24.6569 39.5018 23.932C38.3071 23.2072 36.9359 22.8253 35.5385 22.8282H7.60995C5.69284 22.822 3.84405 23.5397 2.43319 24.8377C1.02233 26.1357 0.153359 27.9183 0 29.8293V84.0882C0.0977014 86.0398 0.942389 87.8791 2.35908 89.225C3.77577 90.5708 5.65589 91.3201 7.60995 91.3177H35.5385C36.9359 91.3206 38.3071 90.9387 39.5018 90.2138C40.6965 89.4889 41.6685 88.4491 42.3113 87.2083L56.0853 60.8779C56.6457 59.7961 56.9382 58.5956 56.9382 57.3773C56.9382 56.159 56.6457 54.9585 56.0853 53.8768L42.3113 26.9375Z" fill="#FF5300"></path>
                </g>
            </svg>

            {/* left div */}
            <div className="flex flex-col w-[50%] justify-center z-10 max-mlg:w-full">
                <div className="relative flex justify-end">
                    <div className="absolute top-[calc(50%-12px)] left-[-101px] h-[40px] w-[40px] rotate-45 bg-[#FF530070] transition-all duration-500 ease-in-out"></div>
                    <div className="rounded-[10px] border border-[#1E1E1E] bg-[#FFE6BA] mt-[20px] flex flex-row h-[120px] justify-start items-center p-[16px] px-[20px] w-full max-md:h-auto max-md:flex-col max-md:pl-0 ">
                        <img className="imgFirst" src="/offerwall.png" alt="" />
                        <div className="pl-[40px] flex flex-col">
                            <h3 className="text-[20px] font-semibold pb-[10px]">Initiate the offerwall</h3>
                            <p className="text-[15px] font-normal">Upon integrating our SDK, enable users to access our inventory of offers</p>
                        </div>
                    </div>
                </div>
                <div className="relative flex justify-end">
                    <div className="absolute top-[calc(50%-12px)] left-[-101px] h-[40px] w-[40px] rotate-45 bg-[#FF530070] transition-all duration-500 ease-in-out"></div>

                    <div className="rounded-[10px] border border-[#1E1E1E] bg-[#FFE6BA] mt-[20px] flex flex-row h-[120px] justify-start items-center p-[16px] px-[20px] w-full max-md:h-auto max-md:flex-col max-md:pl-0">
                        <img className="imgFirst" src="/select.png" alt="" />
                        <div className="pl-[40px] flex flex-col">
                            <h3 className="text-[20px] font-semibold pb-[10px]">Select the task</h3>
                            <p className="text-[15px] font-normal">Once users identify a suitable task, Users will be granted access to all the essential details needed for the completion of the task.</p>
                        </div>
                    </div>
                </div>
                <div className="relative flex justify-end">
                    <div className="absolute top-[calc(50%-12px)] left-[-101px] h-[40px] w-[40px] rotate-45 bg-[#FF530070] transition-all duration-500 ease-in-out"></div>
                    <div className="rounded-[10px] border border-[#1E1E1E] bg-[#FFE6BA] mt-[20px] flex flex-row h-[120px] justify-start items-center p-[16px] px-[20px] w-full max-md:h-auto max-md:flex-col max-md:pl-0">
                        <img className="imgFirst" src="/claim.png" alt="" />
                        <div className="pl-[40px] flex flex-col">
                            <h3 className="text-[20px] font-semibold pb-[10px]">Claim your reward</h3>
                            <p className="text-[15px] font-normal">Users can claim their reward once all the requirements are met.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* right div */}
            <div className="flex justify-center w-[50%] z-10 max-mlg:hidden">
                <img className="z-10" src="/workMainImg.png" alt="" />
            </div>
        </div>
    </div>
  )
}

export default WorkSection