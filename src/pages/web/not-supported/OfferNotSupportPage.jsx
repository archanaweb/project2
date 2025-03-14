import QRCode from "react-qr-code";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import useDeviceType from "../../../hooks/use-device-type";
import { useEffect, useState } from "react";
import { fetchIP } from "../../../features/web/offerwallSlice";

const OfferNotSupportPage = () => {
  const { notSupportedOffer, ip } = useSelector((store) => store.offerwall);

  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  const deviceType = useDeviceType();
  const pubId = searchParams.get("pubId");
  const appId = searchParams.get("appId");
  const sid = searchParams.get("SID");

  const [offerLink, setOfferLink] = useState("");

  useEffect(() => {
    if (!ip) {
      dispatch(fetchIP());

      const link = `${window.location.origin}/click-offer?offer_id=${
        notSupportedOffer?._id
      }&uid=${pubId}&sid=${sid}&sid2=&sid3=&sid4=&sid5=&app_id=${appId}&credits=${
        notSupportedOffer?.credits ?? 0.0
      }&ip=${ip}&offer_device=${deviceType}`;
      setOfferLink(link);
    }
  }, [dispatch, ip]);

  //   console.log("offerLink: ", offerLink);

  return (
    <div className="min-h-[100vh] flex flex-col items-center gap-4 py-12 px-4">
      <img
        src="./opinionuniverse.png"
        alt="opinionuniverse_logo"
        className="h-14"
      />

      <div
        style={{
          boxShadow:
            "rgba(0, 0, 0, 0.1) 0px 0px 5px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px",
        }}
        className="max-w-[400px] flex flex-col gap-4 p-4 rounded-[10px] items-center"
      >
        <img
          src={
            notSupportedOffer?.image_url ??
            "https://main-p.agmcdn.com/SWQw3qoYvb4WLqS4q75EpwjEj26QLLsbVQGyGQGn.gif"
          }
          alt="opinionuniverse_logo"
          className="h-14"
        />

        <h3 className="font-semibold">
          {notSupportedOffer?.name ?? ""}
          <span className="bg-[#ff5300] text-white text-[11px] rounded-[4px] px-[5px] py-[3px] ml-2">
            {notSupportedOffer.credits
              ? notSupportedOffer.credits < 1
                ? notSupportedOffer.credits.toFixed(3)
                : notSupportedOffer.credits.toFixed(2)
              : "0.00"}
          </span>
        </h3>

        <div className="flex items-center gap-4 text-[16px] font-medium">
          <span>Allowed Countries:</span>
          <span className="bg-[#ff5300] px-[0.4rem] py-[0.2rem] rounded-[3px] text-[13px] text-white">
            {notSupportedOffer?.countries ?? ""}
          </span>
        </div>

        <p className="text-center font-medium text-[15px]">
          {notSupportedOffer?.description ?? ""}
        </p>

        <span className="px-[1.3rem] py-[0.6rem] bg-transparent border border-[#ff5300] rounded-[4px] text-[#ff5300] block font-medium max-sm:text-[13px]">
          {notSupportedOffer?.browsers ?? ""}
        </span>

        <span className="text-[#ff5300] text-[14px] font-semibold text-center">
          OOPS! Your device or country is Not Supported.
        </span>
        <span className="text-[#ff5300] text-[14px] font-semibold text-center">
          {deviceType}
        </span>

        <div>
          <QRCode
            size={256}
            style={{
              height: "auto",
              maxWidth: "100%",
              width: "100%",
            }}
            value={offerLink}
            viewBox={`0 0 256 256`}
          />
        </div>

        <div className="flex border border-[#ff5300] h-[40px] rounded-[4px] overflow-hidden">
          <input
            type="email"
            id="email"
            name="email"
            className="border-none outline-none px-[0.8rem] py-0 text-[13px]"
            required=""
            placeholder="Enter email"
          />
          <input type="hidden" value="sendLink" name="action" />
          <button
            type="button"
            className="bg-[#ff5300] text-white border-none outline-none px-[0.4rem] py-0 cursor-pointer text-[14px] font-medium"
          >
            Send Email
          </button>
        </div>
      </div>
    </div>
  );
};

export default OfferNotSupportPage;
