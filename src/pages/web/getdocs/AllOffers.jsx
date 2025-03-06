import Prism from "prismjs";
import { useEffect } from "react";
import ResponsePreview from "./ResponsePreview";
import { allOffersResponse } from "./responses/all-offers";
import NextPrevBtns from "./common/NextPrevBtns";

const AllOffers = () => {
  useEffect(() => {
    Prism.highlightAll();
  }, []);
  return (
    <div>
      <h2 className="text-[24px] font-semibold leading-[29.26px] text-[#000000] mb-6">
        All Offers
      </h2>

      <h4 className="text-[18px] font-semibold leading-[21.94px] text-[#000000] mb-4">
        Use Case
      </h4>

      <p className="text-[15px] font-normal leading-[18.29px] text-[#000000] mb-4">
        Our offers API allow you to pull offers compatible with virtual currency
        applications and display them natively on your website or app. This API
        will return a complete list of offers available on the Opinion Universe
        platform. You will need to store this list within your application and
        decide which offers to display to your users.
      </p>

      <p className="text-[15px] font-normal leading-[18.29px] text-[#000000] mb-4">
        It is recommended to get a fresh list of offers every 1 hour. Please do
        not use live traffic to request offers; the API should be called
        periodically from the backend.
      </p>

      <h4 className="text-[18px] font-semibold leading-[21.94px] text-[#000000] mb-4">
        Limitations
      </h4>

      <p className="text-[15px] font-normal leading-[18.29px] text-[#000000] mb-4">
        There are certain features that are available via the Opinion Rewards
        offer wall that are currently not accessible via the offers API.
      </p>

      <div className="text-[15px] font-normal leading-[18.29px] text-[#000000] mb-4">
        <p>These include:</p>
        <ul className="list-disc pl-5 mt-2">
          <li>A page that displays user history.</li>
          <li>
            Access to thousands of market research surveys via the Opinion
            Rewards routing system.
          </li>
        </ul>
      </div>

      <p className="text-[15px] font-normal leading-[18.29px] text-[#000000] mb-4">
        Please keep this in mind prior to implementation.
      </p>

      <h4 className="text-[18px] font-semibold leading-[21.94px] text-[#000000] mb-4">
        API
      </h4>

      <p className="text-[15px] font-normal leading-[18.29px] text-[#000000] mb-4">
        <b>Method:</b> GET
      </p>

      <p className="text-[15px] font-normal leading-[18.29px] text-[#000000] mb-4">
        <b>Base URL:</b>{" "}
        <span className="text-blue-500 underline">
          https://opinionuniverse.com/offers-feed.php?
        </span>
      </p>

      <p className="text-[15px] font-normal leading-[18.29px] text-[#000000] mb-4">
        <b>Required Parameters</b>
      </p>

      <div className="overflow-x-scroll mb-6 p-3 bg-white rounded-md responsive_tbl">
        <table className="w-full">
          <thead>
            <tr>
              <th className="bg-[#fe5200] px-2.5 py-1 text-white text-left border border-[#fe5200]">
                Parameter
              </th>
              <th className="bg-[#fe5200] px-2.5 py-1 text-white text-left border border-[#fe5200]">
                Description
              </th>
              <th className="bg-[#fe5200] px-2.5 py-1 text-white text-left border border-[#fe5200]">
                Type
              </th>
              <th className="bg-[#fe5200] px-2.5 py-1 text-white text-left border border-[#fe5200]">
                Example
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">pubid</p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">
                  Your Pub ID. Can be found on the Offers API page in your
                  dashboard.
                </p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">integer</p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <code className="px-1 py-0.5 rounded bg-[#ff54004f] text-[#222] text-sm font-semibold">
                  329
                </code>
              </td>
            </tr>
            <tr>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">key</p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">
                  Take a request for api key from your affiliate manager.
                </p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">string</p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <code className="px-1 py-0.5 rounded bg-[#ff54004f] text-[#222] text-sm font-semibold">
                  00000002kwji23j2329933
                </code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-[15px] font-normal leading-[18.29px] text-[#000000] mb-4">
        <b>Optional Parameters</b>
      </p>

      <div className="overflow-x-scroll mb-6 p-3 bg-white rounded-md responsive_tbl">
        <table className="w-full">
          <thead>
            <tr>
              <th className="bg-[#fe5200] px-2.5 py-1 text-white text-left border border-[#fe5200]">
                Parameter
              </th>
              <th className="bg-[#fe5200] px-2.5 py-1 text-white text-left border border-[#fe5200]">
                Description
              </th>
              <th className="bg-[#fe5200] px-2.5 py-1 text-white text-left border border-[#fe5200]">
                Type
              </th>
              <th className="bg-[#fe5200] px-2.5 py-1 text-white text-left border border-[#fe5200]">
                Example
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">json</p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">
                  If you want json api response you can enable it to get the
                  json responses for your api.
                </p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <p className="text-sm">boolean</p>
              </td>
              <td className="border border-[#ececec] px-2.5 py-1 text-[#2c2930]">
                <code className="px-1 py-0.5 rounded bg-[#ff54004f] text-[#222] text-sm font-semibold">
                  true
                </code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4 className="text-[18px] font-semibold leading-[21.94px] text-[#000000] mb-4">
        Response
      </h4>

      <p className="text-[15px] font-normal leading-[18.29px] text-[#000000] mb-4">
        Please note that country abbreviations should adhere to the ISO
        standard. For example, use 'GB' instead of 'UK'.
      </p>

      <p className="text-[15px] font-normal leading-[18.29px] text-[#000000] mb-4">
        <b>Sample Response</b>
      </p>

      <ResponsePreview format={"json"} response={allOffersResponse} />

      <div className="flex items-center gap-2 my-8">
        <div className="w-full rounded-lg overflow-hidden">
          <img
            src="https://opinionuniverse.com/templates/assets/images/offerwall-setting.png"
            className="w-100 object-cover"
          />
        </div>
      </div>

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
                </p>{" "}
                className="bg-[#fe5200] px-2.5 py-1 text-white text-left border
                border-[#fe5200]"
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

export default AllOffers;
