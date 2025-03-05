import ApplySVG from "../../../../components/icons/ApplySVG";
import EyeSVG from "../../../../components/icons/EyeSVG";

const ThemeCard = ({item}) => {
  const {img, title} = item
  return (
    <div className="space-y-2">
      <div className="border border-dashed border-[#FF5300] min-w-[106px] overflow-hidden rounded-lg relative group">
        <div className="absolute top-0 left-0 bg-[#FFF3EC] w-full h-full opacity-50"></div>
        <img
          src={img}
          alt="offerwall-theme-1"
          className="w-full"
        />

        {/* hover btns */}
        <div className="flex flex-col gap-2 w-[93px] absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            type="button"
            className="rounded-full w-full h-[23px] text-white text-sm font-medium bg-[#FF5300] flex items-center justify-center gap-1"
          >
            <EyeSVG />
            <span>Preview</span>
          </button>
          <button
            type="button"
            className="rounded-full w-full h-[23px] text-white text-sm font-medium bg-[#391300] flex items-center justify-center gap-1"
          >
            <ApplySVG />
            <span>Apply</span>
          </button>
        </div>
      </div>
      <p className="text-sm font-semibold text-[#391300] text-center">
        {title}
      </p>
    </div>
  );
};

export default ThemeCard;
