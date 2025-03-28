import React from "react"
import VerticalAdultSVG from "./common/icons/VerticalAdultSVG"
import VerticalAppSVG from "./common/icons/VerticalAppSVG"
import VerticalIGamingSVG from "./common/icons/VerticalIGamingSVG"
import VerticalSportSVG from "./common/icons/VerticalSportSVG"
import VerticalVODSVG from "./common/icons/VerticalVODSVG"
import VerticalVPNSVG from "./common/icons/VerticalVPNSVG"


const verticals = [
    {
        id: 1,
        text: 'Sports',
        icon: <VerticalSportSVG />,
    },
    {
        id: 2,
        text: 'IGaming',
        icon: <VerticalIGamingSVG />,
    },
    {
        id: 3,
        text: 'Adult',
        icon: <VerticalAdultSVG />,
    },
    {
        id: 4,
        text: (
            <>
                VPN <br /> /SOFTWARE
            </>
        ),
        icon: <VerticalVPNSVG />,
    },
    {
        id: 5,
        text: 'VOD',
        icon: <VerticalVODSVG />,
    },
    {
        id: 6,
        text: 'APP INSTALLS',
        icon: <VerticalAppSVG />,
    },

]

const TopVerticalSection = () => {
  return (
    <div className="relative bg-gradient-to-r from-[#FFBFA0] to-[#FF5300] p-[3rem_5rem_3rem_5rem]">

        <div className="flex flex-col items-center">
            <h1 className="text-[64px] text-white font-extrabold leading-7">TOP</h1>
            <h2 className="text-[64px] relative font-extrabold stoke_text_white leading-12 text-[rgba(0,0,0,0.7)]">
                VERTICALS
                <svg xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 left-1/2 -translate-x-1/2" width="279" height="11" viewBox="0 0 279 11" fill="none">
                    <path d="M0.565986 8.57399L137.369 2.37785L278.539 1.91978" stroke="black" strokeWidth="3"/>
                </svg>
            </h2>
        </div>

        <div className="flex items-center w-full justify-between mt-40">
            {
                verticals.map((item) => {
                    return (
                        <div key={item.id + 'vertical_item'} className="flex flex-col items-center gap-3">
                            <div className="">
                                {React.cloneElement(item.icon)}
                            </div>
                            <h4 className="text-[#000000] text-md font-bold text-center">{item.text}</h4>
                        </div>
                    )
                })
            }
        </div>

    </div>
  )
}

export default TopVerticalSection