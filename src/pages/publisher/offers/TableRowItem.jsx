import { useDispatch } from "react-redux";
import DeviceIcon from "./DeviceIcon";
import { handleOfferDetailModal, setOfferDetails } from "../../../features/publisher/offers";

const TableRowItem = ({ item }) => {
  const dispatch = useDispatch();
  const countriesArray = item.countries?.split("|");
  const handleOfferView = () => {
    dispatch(setOfferDetails(item));
    dispatch(handleOfferDetailModal(true));    
  };
  return (
    <tr key={item._id}>
      <td
        scope="row"
        className="border-b border-[#ECECEC] p-3 text-[14px] font-medium"
      >
        <p>{item.offer_id ?? ""}</p>
      </td>
      <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
        <div className="flex items-center gap-3">
          <img
            src={item.preview ? item.preview : "./publisher/offers/offer1.png"}
            alt="offer-1-img"
            className="w-auto h-auto max-w-[3rem] max-h-[3rem] rounded-[3px]"
          />
          <strong>{item.name ?? ""}</strong>
        </div>
      </td>
      <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
        <div className="flex items-center gap-2">
          {
            countriesArray == 'All' ? (
              <img
                src={`./global.png`}
                alt=""
                style={{ height: "30px" }}
              />
            ) : countriesArray.slice(0, 2).map((countryItem) => {
              return (
                <img
                  key={item._id + "_" + countryItem}
                  src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${countryItem}.svg`}
                  alt=""
                  style={{ height: "15px" }}
                />
              );
            })
          }
          {countriesArray.length > 2 && (
            <span className="min-w-[32px] h-[20px] flex items-center justify-center rounded-2xl border-[1px] border-[#BE7CEC] bg-[#BE7CEC0D] text-[14px] font-semibold text-[#BE7CEC] px-1">
              + {countriesArray.length}
            </span>
          )}
        </div>
      </td>
      <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
        <div className="flex items-center gap-2">
          {item.browsers === "iPhone" || item.browsers === "iPad" || item.browsers === "iPhone|iPad" || item.browsers === "iPad|iPhone" ? (
            <DeviceIcon icon={"ios"} />
          ) : item.browsers === "Android" ? (
            <DeviceIcon icon={"android"} />
          ) : (
            <DeviceIcon />
          )}
        </div>
      </td>
      <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
        {item.categories ?? ""}
      </td>
      <td className="border-b border-[#ECECEC] py-3 text-[14px] fnt-medium min-w-[70px]">
        <p className="text-green-700 font-semibold">
          ${item.credits?.toFixed(2) ?? 0.0}
        </p>
      </td>
      <td className="border-b border-[#ECECEC] py-3 text-[14px] fnt-medium min-w-[70px]">
        {item.epc?.toFixed(2) ?? 0.0}
      </td>
      <td className="border-b border-[#ECECEC] py-3 text-[14px] font-medium min-w-[70px]">
        <p
          className="underline text-medium text-[#FF5300] cursor-pointer"
          onClick={handleOfferView}
        >
          View
        </p>
      </td>
    </tr>
  );
};

export default TableRowItem;
