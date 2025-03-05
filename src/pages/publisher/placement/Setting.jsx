import React, { useState } from "react";
import settingTabs from "../../../constents/placement-setting-tabs";
import GeneralPlacement from "./GeneralPlacement";
import CurrencyPlacement from "./CurrencyPlacement";
import PostbackPlacement from "./PostbackPlacement";
import DesignPlacement from "./DesignPlacement";
import ApiPlacement from "./ApiPlacement";

const Setting = () => {
  const [tab, setTab] = useState(
    localStorage.getItem("placement-setting-tab") ?? "general"
  );

  const handleTab = (tab) => {
    setTab(tab);
    localStorage.setItem("placement-setting-tab", tab);
  };

  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      <div className="mb-2">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center w-full overflow-x-scroll report_tab_div">
            {settingTabs.map((item, index) => (
              <div
                key={`report-link-${item.tab}`}
                className={`p-[10px] px-4 ${
                  index === settingTabs.length - 1
                    ? ""
                    : "border-r border-[#ECECEC]"
                } flex-1 flex items-center justify-center`}
              >
                <button
                  className={`outline-none flex items-center justify-center gap-[10px] min-w-fit min-h-[35px] text-[14px] font-medium rounded-[60px] px-[14px] whitespace-nowrap ${
                    item.tab === tab
                      ? "text-[#BE7CEC] border border-[#BE7CEC] bg-[#F2E7FD]"
                      : "text-[#1E1E1E] bg-transparent border-none"
                  }`}
                  onClick={() => handleTab(item.tab)}
                >
                  {React.cloneElement(item.icon, {
                    color: item.tab === tab ? "#BE7CEC" : "#1E1E1E",
                  })}
                  <span>{item.title}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="border-b border-gray-100 mb-4" />

      <div className="pt-4">
        {tab === "general" ? (
          <GeneralPlacement />
        ) : tab === "currency" ? (
          <CurrencyPlacement />
        ) : tab === "postback" ? (
          <PostbackPlacement />
        ) : tab === "design" ? (
          <DesignPlacement />
        ) : tab === "api" ? (
          <ApiPlacement />
        ) : null}

        {/* <div className="flex items-center justify-end my-6">
          <button
            type="button"
            className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
          >
            Cancel
          </button>
          <button
            type="button"
            className="inline-flex w-full justify-center rounded-md bg-[#ff5300] px-3 py-2 text-sm font-semibold text-white shadow-sm sm:ml-3 sm:w-auto"
          >
            Save
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default Setting;
