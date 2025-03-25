import { Link } from "react-router-dom"
import useMediaQuery from "../../../hooks/use-media-query"

const AdvertiserSection = () => {
  const mediaQuery1280 = useMediaQuery("(max-width: 1280px)");
  return (
    <div id='advertisers' className="flex flex-col gap-[3rem] relative pt-[160px] px-[2rem] max-sm:gap-2 max-sm:px-0" style={{height: 'max-content'}}>
        <div className="absolute bg-[#FF530060] h-[110px] w-[110px] border border-transparent rounded-full z-[1] top-[85%] left-[-140px]"></div>

        <h3 className="text-[45px] font-black leading-[54px] text-[#FF5300] text-center z-[10] relative max-sm:text-[28px] max-sm:leading-[32px] max-sm:text-start">ADVERTISERS</h3>

        <div className="flex gap-[1rem] justify-between z-[10]">
            <div className={`flex flex-col justify-center gap-[2rem] ${mediaQuery1280 ? 'w-[35%]' : 'w-1/2'} max-mlg:w-full`}>
                <div className="w-[116px] h-[3px] bg-[#FF5300]"></div>
                <h3 className="font-bold text-[36px] leading-[44px] max-w-[620px] max-sm:text-[20px] max-sm:leading-[24px]">Reach Your Target Audience</h3>
                <p className="font-normal text-[15px] pb-[20px]">Lorem ipsum dolor sit amet consectetur. Et tellus sed nulla elementum scelerisque egestas sapien. Metus metus nulla tortor cras eu donec. Adipiscing in eget tincidunt feugiat. Platea ac orci fermentum sapien non. Risus mi diam feugiat rutrum in. <br/>Varius leo nunc nunc volutpat pellentesque convallis. Porttitor ullamcorper nec tincidunt tincidunt egestas eleifend. Quis risus bibendum nunc bibendum. Turpis aliquam placerat eget elementum sollicitudin.</p>
                <div className="flex gap-[1rem]">
                    <Link to={'/contact-us'} className="bg-[#FF5300] text-white rounded-[22.5px] w-[210px] h-[45px] text-center flex justify-center items-center">Contact Us</Link>
                    <Link to={'/signup'} className="bg-[#FFF3EC] text-[#FF5300] border-[#FF5300] border-2 border-solid rounded-[22.5px] w-[210px] h-[45px] text-center flex justify-center items-center">Sign Up</Link>
                </div>
            </div>

            <div className="relative max-mlg:hidden">
                <img src="/advertiseRight.png" alt="" />
                <img className="absolute top-[60px] left-[40px]" src="/advertiseNet.png" alt="" />
                <img className="absolute top-[185px] left-[110px]" src="/advertiseSpeaker.png" alt="" />
                <img className="absolute top-[300px] left-[50px]" src="/advertiseWeb.png" alt="" />
            </div>
        </div>
    </div>
  )
}

export default AdvertiserSection