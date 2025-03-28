import { Link } from "react-router-dom"

const AudienceSection = () => {
  return (
    <div className="p-[3rem_5rem_3rem_5rem] my-12">

        <div>
            <h3 className="text-[#1E1E1E] text-[36px] font-bold relative before:content-[''] before:absolute before:top-[-30px] before:left-0 before:bg-[#FF5300] before:w-[116px] before:h-[3px] before:block">Reach Your Target Audience</h3>
            <p className="text-[#000000] text-[15px]">Lorem ipsum dolor sit amet consectetur. Et tellus sed nulla elementum scelerisque egestas sapien. Metus metus nulla tortor cras eu donec. Adipiscing in eget tincidunt feugiat. Platea ac orci fermentum sapien non. Risus mi diam feugiat rutrum in.</p>
            <p className="text-[#000000] text-[15px]">Varius leo nunc nunc volutpat pellentesque convallis. Porttitor ullamcorper nec tincidunt tincidunt egestas eleifend. Quis risus bibendum nunc bibendum. Turpis aliquam placerat eget elementum sollicitudin.</p>


            <div className="flex gap-4 mt-8">
                <Link to={'/contact-us'} className="bg-[#FF5300] text-white rounded-[22.5px] w-[210px] h-[45px] text-center flex justify-center items-center shadow-[-3px_2px_5px_0_rgba(255,100,26,0.2),3px_2px_8px_0px_rgba(255,255,255,0.8)]">Contact Us</Link>
                <Link to={'/signup'} className="bg-[#FFF3EC] text-[#FF5300] border-[#FF5300] border-2 border-solid rounded-[22.5px] w-[210px] h-[45px] text-center flex justify-center items-center shadow-[-3px_2px_5px_0_rgba(255,100,26,0.2),3px_2px_8px_0px_rgba(255,255,255,0.8)]">Sign Up</Link>
            </div>

        </div>

        <div>
            <img src="" alt="" />
        </div>

    </div>
  )
}

export default AudienceSection