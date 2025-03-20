import { useDispatch, useSelector } from "react-redux";
import CloseSVG from "../../../components/icons/CloseSVG";
import { handleOfferDetailModal } from "../../../features/publisher/offers";
import EventItem from "../../web/offerwall/common/EventItem";
import DeviceIcon from "./DeviceIcon";
import CopySVG from "../../../components/icons/CopySVG";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

const OfferDetailModal = () => {
  const { offerDetails } = useSelector((store) => store.publisherOffers);
  const { userData } = useSelector((store) => store.publisherUserData);
  const dispatch = useDispatch();

  const splitString = offerDetails?.offer_requirements
    ?.split("Confirms")
    .map((str) => str.replace(/^"|"$/g, "").trim());


  const [events, setEvents] = useState([]);

  console.log('userData: ', userData);

  const offerLink = `${window.location.origin}/click-offer?offer_id=${
    offerDetails.offer_id
  }&uid=${userData.user?.uid}&sid=[SID]&sid2=[SID2]`;

  useEffect(() => {
    if (
      offerDetails.offer_events == "undefined" ||
      offerDetails?.offer_events == "0" ||
      offerDetails.offer_events == "NULL"
    ) {
      setEvents([]);
    } else {
      setEvents(offerDetails?.offer_events ?? []);
    }
  }, []);

  const countriesArray = offerDetails?.countries?.split("|");

  const textRef = useRef(null);

  const handleCopyText = () => {
    const textToCopy = textRef.current.textContent;
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        toast.success("Text copied to clipboard");
      })
      .catch((err) => {
        toast.error("Failed to copy");
        console.error("Failed to copy");
      });
  };

  const handleOfferPreviewURL = () => {
    if (offerDetails.offer_preview_url !== "NULL") {
      window.open(offerDetails.offer_preview_url, "_blank");
      return true;
    }

    toast.error("Url not found.");
  };

  console.log("events: ", events);

  return (
    <div className="fixed top-0 left-0 backdrop-sepia-0 bg-white/50 backdrop-blur h-full w-full offerwall_modal_scroll">
      <div className="m-[1.5rem_auto] max-w-[70%] bg-white border border-[#D2D2D266] shadow-[0_4px_9px_0_#0000000F] rounded-[10px] p-6 relative max-sm:m-[1.5rem_10px] max-sm:max-w-full max-sm:px-3">
        <button
          type="button"
          className="absolute right-4 top-4 bg-[#E5E5E5] border-none outline-none min-w-[30px] min-h-[30px] rounded-full flex items-center justify-center"
          onClick={() => dispatch(handleOfferDetailModal())}
        >
          <CloseSVG classes={"size-4"} />
        </button>

        <div className="pt-6 flex gap-6 max-sm:gap-2 ">
          <div className="min-w-[140px] h-[140px] rounded-[8px] overflow-hidden max-w-[140px] max-sm:min-w-[73px] max-sm:h-[73px] max-sm:max-w-[73px]">
            <img
              src={
                offerDetails?.preview ??
                "https://main-p.agmcdn.com/pkH1Igx62ickU12WRcNiyPtZX8zlz8YQ3WBlx42i.gif"
              }
              className="w-full object-fit"
              alt=""
            />
          </div>

          <div className="flex flex-col gap-[10px] w-full">
            <h3 className="text-[20px] font-bold font-montserrat leading-[24.38px] max-sm:text-[16px] max-sm:leading-[19.5px] m-0">
              {offerDetails?.name ?? "Donald&#039;s Empire"}
            </h3>
            <p className="text-[15px] font-montserrat font-normal leading-[18.29px] m-0 text-[#54595E] max-sm:text-[12px] max-sm:leading-[12.63px]">
              {offerDetails?.description ?? "No description found!"}
            </p>

            <div className="flex items-center gap-4 max-sm:hidden">
              <button className="bg-[#FFF3EC] border border-[#ff5300] rounded-[4px] px-2 h-10 max-sm:h-7 text-sm text-[#ff5300]">
                ID: <strong>{offerDetails.offer_id}</strong>
              </button>
              <button className="border-[#4FCF77] bg-[#EBFDEF] border rounded-[4px] px-2 h-10 max-sm:h-7 text-sm text-[#4FCF77]">
                Payout:{" "}
                <strong>
                  {offerDetails.credits
                    ? offerDetails.credits < 1
                      ? offerDetails.credits.toFixed(3)
                      : offerDetails.credits.toFixed(2)
                    : "0.00"}
                </strong>
              </button>

              <div className="flex items-center gap-2">
                {countriesArray.slice(0, 2).map((countryItem) => {
                  return (
                    <img
                      key={offerDetails?._id + "_" + countryItem}
                      src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${countryItem}.svg`}
                      alt=""
                      style={{ height: "20px" }}
                    />
                  );
                })}
                {countriesArray.length > 2 && (
                  <span className="w-[32px] h-[20px] flex items-center justify-center rounded-2xl border-[1px] border-[#BE7CEC] bg-[#BE7CEC0D] text-[14px] font-semibold text-[#BE7CEC]">
                    + {countriesArray.length}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-4 sm:hidden mt-2">
          <button className="bg-[#FFF3EC] border border-[#ff5300] rounded-[4px] px-2 h-10 max-sm:h-7 text-sm text-[#ff5300]">
            ID: <strong>376629</strong>
          </button>
          <button className="border-[#4FCF77] bg-[#EBFDEF] border rounded-[4px] px-2 h-10 max-sm:h-7 text-sm text-[#4FCF77]">
            Payout: <strong>376629</strong>
          </button>

          <div className="flex items-center gap-2">
            {countriesArray.slice(0, 2).map((countryItem, index) => {
              return (
                <img
                  key={offerDetails?._id + "_" + index}
                  src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${countryItem}.svg`}
                  alt=""
                  style={{ height: "20px" }}
                />
              );
            })}
            {countriesArray.length > 2 && (
              <span className="w-[32px] h-[20px] flex items-center justify-center rounded-2xl border-[1px] border-[#BE7CEC] bg-[#BE7CEC0D] text-[14px] font-semibold text-[#BE7CEC]">
                + {countriesArray.length}
              </span>
            )}
          </div>
        </div>

        <div className="block w-full h-[1px] bg-[#E7E7E7] my-[1.5rem]"></div>

        <div className="flex flex-col relative">
          <div className="bg-[#FFA5A5] flex items-center p-[0.8rem] px-[2rem] gap-[1rem] absolute top-0 left-[-25px] right-[-25px] text-[#FF2F2F] max-sm:text-[12px] max-sm:p-[0.8rem_1rem] max-sm:gap-1 max-sm:left-[-13px] max-sm:right-[-13px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="23"
              height="20"
              viewBox="0 0 23 20"
              fill="none"
            >
              <path
                d="M21.7894 16.4089L13.1599 1.22205C12.9443 0.849982 12.6364 0.541479 12.2669 0.327123C11.8973 0.112767 11.4789 0 11.0531 0C10.6273 0 10.2089 0.112767 9.83937 0.327123C9.46982 0.541479 9.16197 0.849982 8.94633 1.22205L0.316832 16.4089C0.109345 16.7688 0 17.1781 0 17.5949C0 18.0117 0.109345 18.421 0.316832 18.7809C0.529713 19.1552 0.837039 19.4654 1.20727 19.6796C1.57751 19.8938 1.99732 20.0044 2.42363 19.9999H19.6826C20.1086 20.004 20.528 19.8933 20.8979 19.6791C21.2677 19.4649 21.5747 19.1549 21.7874 18.7809C21.9952 18.4212 22.1049 18.012 22.1053 17.5952C22.1056 17.1784 21.9966 16.769 21.7894 16.4089ZM10.2637 7.99999C10.2637 7.78782 10.3469 7.58433 10.4949 7.43431C10.643 7.28428 10.8438 7.2 11.0531 7.2C11.2625 7.2 11.4633 7.28428 11.6113 7.43431C11.7594 7.58433 11.8426 7.78782 11.8426 7.99999V11.9999C11.8426 12.2121 11.7594 12.4156 11.6113 12.5656C11.4633 12.7157 11.2625 12.7999 11.0531 12.7999C10.8438 12.7999 10.643 12.7157 10.4949 12.5656C10.3469 12.4156 10.2637 12.2121 10.2637 11.9999V7.99999ZM11.0531 16.7999C10.8189 16.7999 10.59 16.7295 10.3952 16.5977C10.2005 16.4658 10.0487 16.2784 9.95912 16.0591C9.86949 15.8399 9.84604 15.5986 9.89173 15.3658C9.93742 15.133 10.0502 14.9192 10.2158 14.7514C10.3814 14.5836 10.5924 14.4693 10.8221 14.423C11.0518 14.3767 11.2899 14.4004 11.5063 14.4913C11.7227 14.5821 11.9076 14.7359 12.0377 14.9332C12.1678 15.1306 12.2373 15.3626 12.2373 15.5999C12.2373 15.9182 12.1125 16.2234 11.8904 16.4484C11.6684 16.6735 11.3672 16.7999 11.0531 16.7999Z"
                fill="#FF2F2F"
              ></path>
            </svg>
            <span>Don’t use VPN or any other BOT</span>
          </div>

          <div className="flex items-center justify-between flex-wrap mt-[70px] mb-4">
            <h4 className="text-[15px] font-bold leading-[24.75px] pl-4 before:content-[''] before:block before:h-[8px] before:w-[8px] before:bg-[#FF5300] before:rounded-full before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 max-sm:text-[13px] relative">
              Requirement:
            </h4>
            <div className="flex items-center flex-wrap gap-4 max-sm:gap-2">
              <button className="border-[#4FCF77] bg-[#EBFDEF] border rounded-[4px] px-2 h-10 max-sm:h-7 text-sm text-[#4FCF77]">
                EPC:{" "}
                <strong>
                  {offerDetails.credits
                    ? offerDetails.credits < 1
                      ? offerDetails.credits.toFixed(3)
                      : offerDetails.credits.toFixed(2)
                    : "0.00"}
                </strong>
              </button>
              <button className="border-[#4FCF77] bg-[#EBFDEF] border rounded-[4px] px-2 h-10 max-sm:h-7 text-sm text-[#4FCF77]">
                Categories: <strong>{offerDetails.categories}</strong>
              </button>

              {offerDetails.browsers === "Android" ? (
                <DeviceIcon icon={"android"} />
              ) : offerDetails.browsers === "iPad" ||
                offerDetails.browsers === "iPhone" ||
                offerDetails.browsers === "iPad|iPhone" ||
                offerDetails.browsers === "iPhone|iPad" ||
                offerDetails.browsers === "iOS" ||
                offerDetails.browsers === "IOS" ? (
                <DeviceIcon icon={"ios"} />
              ) : (
                <DeviceIcon />
              )}
            </div>
          </div>

          <p className="text-[15px] font-normal leading-[19.29px] m-0 max-sm:text-[12px]">
          {splitString[0] != "NULL" && splitString[1] != "NULL" && (
            <>
              {splitString != null && (
                <p className="text-[15px] font-normal leading-[19.29px] m-0 max-sm:text-[12px]">
                  {splitString[0] && splitString[0].trim()}
                  {splitString[1] && (
                    <strong className="text-[#ff5300]">
                      {` "Confirms ${splitString[1]}"`}
                    </strong>
                  )}
                </p>
              )}
            </>
          )}

          </p>

          {events?.map((item) => {
            return <EventItem key={item._id} eventDetail={item} />;
          })}

          <div className="block w-full h-[1px] bg-[#E7E7E7] my-[1.5rem]"></div>

          <h4 className="text-[15px] font-bold leading-[24.75px] pl-4 before:content-[''] before:block before:h-[8px] before:w-[8px] before:bg-[#FF5300] before:rounded-full before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 max-sm:text-[13px] relative mb-2">
            Offer URL
          </h4>

          <div className="mb-8 flex items-center justify-between min-h-[45px] gap-3 bg-[#fbfbfb] rounded-[24.5px] px-4 py-0">
            <p className="text-sm" ref={textRef}>
              {offerLink}
            </p>

            <span
              className="text-[#ff5300] cursor-pointer"
              onClick={handleCopyText}
            >
              <CopySVG />
            </span>
          </div>

          <button
            type="button"
            className="w-full h-[45px] border-2 border-transparent rounded-full text-white bg-[#ff5300] border-[#ff5300] flex justify-center items-center"
            onClick={handleOfferPreviewURL}
          >
            Offer Preview URL
          </button>
        </div>
      </div>
    </div>
  );
};

export default OfferDetailModal;
