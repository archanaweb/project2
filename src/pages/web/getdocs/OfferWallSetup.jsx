import { Link } from "react-router-dom";
import NextPrevBtns from "./common/NextPrevBtns";
import ContentHeading from "./common/ContentHeading";
import DetailParagraph from "./common/DetailParagraph";
import DetailHeading from "./common/DetailHeading";

const OfferWallSetup = () => {
  return (
    <div>
      <ContentHeading text={`Opinion Universe OfferWall Setup`} />
      
      <DetailParagraph text={`This page describes how to setup your Opinion Universe offer wall.`} isHtml={true} />

      <DetailHeading text={`Creating a new publisher account`} /> 

      <DetailParagraph
        text={
          <>
            In order to use Opinion Universe, you must have an approved Publisher account with Us.
            If you do not already have an account, you can{' '}
            <Link to="/signup" className="text-blue-500 font-semibold">
              signup here
            </Link>.
          </>
        }
      />

      <DetailParagraph
        text={`<b>Step 1:</b> In the Opinion Universe dashboard, go to Offerwall.`}
        isHtml={true} // Pass true to render HTML
      />

      <DetailParagraph
        text={`<b>Step 2:</b> Fill out the following form, each field is described below.`}
        isHtml={true} // Pass true to render HTML
      />

      <div className="flex items-center gap-2 my-8">
        <div className="w-full rounded-lg overflow-hidden">
          <img
            src="https://opinionuniverse.com/templates/assets/images/offerwall-setting.png"
            className="w-100 object-cover"
          />
        </div>
      </div>

      <DetailHeading text={`Parameters`} />

      <div className="overflow-x-scroll mb-6 p-3 bg-white rounded-md responsive_tbl">
        <table className="w-full">
          <thead>
            <tr>
              <th className="bg-[#fe5200] px-2.5 py-1 text-white text-left border border-[#fe5200]">
                Field
              </th>
              <th className="bg-[#fe5200] px-2.5 py-1 text-white text-left border border-[#fe5200]">
                Description
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">Upload Logo</p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">
                  Upload your website logo so your user can relate with this.
                </p>
              </td>
            </tr>
            <tr>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">Allowed Offer Categories</p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">
                  Choose your offer carogries we will show only those carogries
                  for your users EX. Apps,Games, Survey's etc.
                </p>
              </td>
            </tr>
            <tr>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">Customize Your Offerwall Theme Colour</p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">
                  Customise your i frame theme colour according to your website
                  that will enhance your user experience.
                </p>
              </td>
            </tr>
            <tr>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">USD Ratio</p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">
                  Select a usd ratio suppose you want to share 80% for your
                  users then set "80" So when your user complete a offer they
                  will get rewarded 80% of the total amount and you will earn
                  20% commission.
                </p>
              </td>
            </tr>
            <tr>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">Currency Name</p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">
                  Set your In-App currency name EX. Points,Gems, Diamonds etc.
                </p>
              </td>
            </tr>
            <tr>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">Pre-split Currency Conversion Rate</p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">
                  Set-up your in app currency conversion how much points you
                  want to share to your user in your website EX. 1$ = 1000
                  Points, 1$ = 100 Points, 1$ = 1 Points.
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <NextPrevBtns />
    </div>
  );
};

export default OfferWallSetup;
