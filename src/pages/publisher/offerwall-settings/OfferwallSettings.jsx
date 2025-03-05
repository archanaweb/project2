import CopySVG from "../../../components/icons/CopySVG";
import PageHeading from "../../../components/publisher/PageHeading";
import ThemeCard from "./common/ThemeCard";
import SmDevicesView from "./common/SmDevicesView";
import LgDecicesView from "./common/LgDecicesView";
import CustomizeThemeSection from "./CustomizeThemeSection";
import OfferwallKey from "./OfferwallKey";
import Prism from "prismjs";
import "prismjs/themes/prism.css"; 
import { useEffect } from "react";
import { toast } from "react-toastify";

const themes = [
  {
    id: "1",
    img: "/publisher/offerwall/theme-1.png",
    title: "Theme 1",
  },
  {
    id: "2",
    img: "/publisher/offerwall/theme-1.png",
    title: "Theme 2",
  },
  {
    id: "3",
    img: "/publisher/offerwall/theme-1.png",
    title: "Theme 3",
  },
  {
    id: "4",
    img: "/publisher/offerwall/theme-1.png",
    title: "Theme 4",
  },
  {
    id: "5",
    img: "/publisher/offerwall/theme-1.png",
    title: "Theme 5",
  },
  {
    id: "6",
    img: "/publisher/offerwall/theme-1.png",
    title: "Theme 6",
  },
];

const OfferwallSettings = () => {

  useEffect(() => {
    Prism.highlightAll();
  }, []);

  // Copy code to clipboard function
  const copyToClipboard = () => {
    const iframeCode = `
<iframe title="OpinionUniverse Offer Wall" allow="clipboard-write" src="${window.location.origin}/offerwall" width="900px" height="1000px" style="border:0; padding:0; scrolling="auto" margin:0;" frameborder="0"></iframe>
<a href="${window.location.origin}/offerwall" target="_blank">iFrames are required to see this page. Please click here!</a>`;
    navigator.clipboard.writeText(iframeCode).then(() => {
      toast.success("Code copied to clipboard!");
    });
  };

  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      <PageHeading headingText={"Select Your Theme"} />

      <div className="flex xl:flex-nowrap flex-wrap gap-4 mt-3">
        <div className="flex-[1_1_240px] flex flex-wrap gap-4">
          {themes.map((item) => {
            return <ThemeCard key={`theme-${item.title}`} item={item} />;
          })}
        </div>
        <div className="flex-[1_1_850px] flex lg:flex-nowrap sm:justify-normal justify-center flex-wrap gap-4">
          {/* small devices view */}
          <SmDevicesView />
          {/* large devices view */}
          <LgDecicesView />
        </div>
      </div>

      <div className="mt-12">
        <PageHeading headingText={"Customize Your Theme"} />

        <CustomizeThemeSection />

        <PageHeading headingText={"Offerwall Code"} />

        <div>
          <p className="text-sm font-bold my-6">Iframe Code</p>

          <div className="bg-gray-100 py-2 px-4 rounded-md">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold">Iframe Code</span>
              <span className="p-2 rounded-full hover:bg-gray-300 cursor-pointer" onClick={copyToClipboard}>
                <CopySVG />
              </span>
            </div>

            <div>
              <pre className="language-html">
                <code>
                {`
<iframe title="OpinionUniverse Offer Wall" allow="clipboard-write" src="${window.location.origin}/offerwall" width="900px" height="1000px" style="border:0; padding:0; scrolling="auto" margin:0;" frameborder="0"></iframe>
<a href="${window.location.origin}/offerwall" target="_blank">iFrames are required to see this page. Please click here!</a>
                `}
                </code>
              </pre>
            </div>

          </div>

          <p className="text-sm font-bold mt-4 mb-1">Instructions:</p>

          <p className="text-sm">
            Copy above code and paste where you want to show offerwall.
          </p>
          <p className="text-sm">
            [USERID] - Replace [USER_ID] with your Unique User ID in both URL. (
            For e.g. &sid=CoolUser123)
          </p>
        </div>

        <p className="text-sm font-bold mt-4">Instructions:</p>
        <OfferwallKey /> 

      </div>
    </div>
  );
};

export default OfferwallSettings;
