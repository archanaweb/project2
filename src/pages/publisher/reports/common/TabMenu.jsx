import React from "react";

const TabMenu = ({ reportMenu, tab, handleTab }) => {
  return (
    <div className="mb-2">
      <div className="flex justify-between items-center w-full">
        <div className="flex items-center w-full overflow-x-scroll report_tab_div">
          {reportMenu.map((item, index) => (
            <div
              key={`report-link-${item.tab}`}
              className={`p-[10px] px-4 ${
                index === reportMenu.length - 1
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
  );
};

export default TabMenu;
