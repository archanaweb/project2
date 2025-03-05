import { useEffect, useRef, useState } from "react";
import BlockSVG from "../../../components/icons/BlockSVG";
import ComputerDesktopSVG from "../../../components/icons/ComputerDesktopSVG";
import DeleteSVG from "../../../components/icons/DeleteSVG";
import EditSVG from "../../../components/icons/EditSVG";

const CampaginTableRow = ({ campaign, handleCampaignEdit }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const toggleDropdown = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <tr key={campaign._id}>
      <td
        className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
      >
        {campaign._id}
      </td>
      <td
        className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
      >
        {campaign.title}
      </td>
      <td
        className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
      >
        {campaign.no_of_views}
      </td>
      <td
        className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
      >
        {campaign.duration}
      </td>
      <td
        className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
      >
        {campaign.status === 1 ? (
          <span
            className={`border border-[#00F890] bg-[#EEFFF8] text-[#00F890] text-[14px] font-semibold w-full md:min-w-[72px] md:max-w-fit flex items-center px-4 capitalize h-[35px] rounded-full`}
          >
            {"Active"}
          </span>
        ) : campaign.status === 2 ? (
          <span
            className={`border border-[#FF3E3E] bg-[#FFF5F5] text-[#FF3E3E] text-[14px] font-semibold w-full md:min-w-[72px] md:max-w-fit flex items-center px-4 capitalize h-[35px] rounded-full`}
          >
            {"Blocked"}
          </span>
        ) : null}
      </td>
      <td
        className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
      >
        {campaign.views}
      </td>
      <td
        className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
      >
        {campaign?.views_amount?.$numberDecimal || "0.00"}
      </td>
      <td
        className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
      >
        {campaign.payout?.$numberDecimal || "0.00"}
      </td>
      <td
        className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
      >
        {campaign.per_click_value?.$numberDecimal ?? "0.00"}
      </td>
      <td
        className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
      >
        <div className="relative inline-block text-left" ref={dropdownRef}>
          <div>
            <button
              type="button"
              onClick={toggleDropdown}
              className="inline-flex justify-center w-full rounded-md px-4 py-2 text-sm font-medium text-gray-700"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                />
              </svg>
            </button>
          </div>
          {isOpen && (
            <div
              className="absolute right-0 z-10 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none transition ease-out duration-100 transform opacity-100 scale-100"
              role="menu"
              aria-orientation="vertical"
            >
              <div className="py-1">
                <button
                  className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                  role="menuitem"
                  onClick={() => handleCampaignEdit(campaign)}
                >
                  <span>
                    <EditSVG />
                  </span>
                  <span>Edit</span>
                </button>

                <button
                  className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                  role="menuitem"
                >
                  <span>
                    <DeleteSVG />
                  </span>
                  <span>Delete</span>
                </button>
                {campaign.status === 1 ? (
                  <button
                    className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                    role="menuitem"
                  >
                    <span>
                      <BlockSVG />
                    </span>
                    <span>Block</span>
                  </button>
                ) : (
                  <button
                    className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 text-sm text-gray-700 w-full text-left"
                    role="menuitem"
                  >
                    <span>
                      <ComputerDesktopSVG />
                    </span>
                    <span>Active</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
};

export default CampaginTableRow;
