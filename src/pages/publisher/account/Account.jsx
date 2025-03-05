import React, { useState } from "react";
import accountTabs from "../../../constents/account-tabs";
import AccountInformation from "./AccountInformation";
import CompanyInformation from "./CompanyInformation";
import PaymentInformation from "./PaymentInformation";
import ChangePassword from "./ChangePassword";

const Account = () => {
  const [tab, setTab] = useState("account-information");

  const handleTab = (tab) => {
    setTab(tab);
    localStorage.setItem("account-tab", tab);
  };

  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      <div className="mb-2">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center w-full overflow-x-scroll report_tab_div">
            {accountTabs.map((item, index) => (
              <div
                key={`report-link-${item.tab}`}
                className={`p-[10px] px-4 ${
                  index === accountTabs.length - 1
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

      <div className="md:px-12 pt-4">
        {tab === "account-information" ? (
          <AccountInformation />
        ) : tab === "company-information" ? (
          <CompanyInformation />
        ) : tab === "payment-information" ? (
          <PaymentInformation />
        ) : tab === "change-password" ? (
          <ChangePassword />
        ) : null}

        {/* <div className="flex items-center justify-center mt-8 mb-14">
          <button type="button" className="max-w-[700px] bg-[#ff5300] text-[15px] font-medium text-white w-full h-[45px] rounded-full">{tab === 'account-information' ? 'Save' : 'Update'}</button>
        </div> */}
      </div>
    </div>
  );
};

export default Account;
