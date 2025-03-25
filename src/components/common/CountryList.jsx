import { useState } from "react";
import { useSelector } from "react-redux";

const CountryList = ({ countriesArray}) => {
  const [showCountryBox, setShowCountryBox] = useState(false);
  const { offerDetailModal } = useSelector((store) => store.publisherOffers);
  const { notSupportedOffer } = useSelector((store) => store.offerwall);

  return (
    <div className="flex items-center max-sm:flex-wrap gap-2 relative">
      {countriesArray[0] === "All" ? (
        <img src="./global.png" alt="Global" style={{ height: "30px" }} />
      ) : (
        countriesArray.slice(0, 2).map((countryItem, index) => (
          <img
            key={`${index}_${countryItem}`}
            src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${countryItem}.svg`}
            alt={countryItem}
            style={{ height: "15px" }}
          />
        ))
      )}

      {countriesArray.length > 2 && (
          <div
            className="min-w-fit h-[20px] flex items-center justify-center rounded-2xl border border-[#BE7CEC] bg-[#BE7CEC0D] text-[14px] font-semibold text-[#BE7CEC] px-1 cursor-pointer relative"
            onMouseEnter={() => setShowCountryBox(true)}
            onMouseLeave={() => setShowCountryBox(false)}
          >
            <span>+ {countriesArray.length - 2}</span>

            {
              ((offerDetailModal || notSupportedOffer) && showCountryBox) && (
                <div className="bg-[#ff5300] px-[0.4rem] py-[0.2rem] rounded-[3px] text-[13px] text-white absolute bottom-[20px] right-0 w-[200px]  max-h-[100px] overflow-x-hidden overflow-y-scroll">
                  {countriesArray.join(" | ")}
                </div>
              )
            } 
          </div>
      )}
    </div>
  );
};

export default CountryList;
