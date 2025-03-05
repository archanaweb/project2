import sidebarLinks from "../../../constents/get-publisher-sidebar-links";
import { useEffect, useRef, useState } from "react";
import TabMenu from "./common/TabMenu";
import HeadingBar from "./common/HeadingBar";
import Pagination from "./common/Pagination";
import DailyReportTable from "./DailyReportTable";
import ConversionReportTable from "./ConversionReportTable";
import AdsConversionReportTable from "./AdsConversionReportTable";
import ReversalReportTable from "./ReversalReportTable";
import ClickReportTable from "./ClickReportTable";
import PostbackReportTable from "./PostbackReportTable";
import UserQuestionnaireReportTable from "./UserQuestionnaireReportTable";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { setReports } from "../../../features/publisher/report-common";
import AppChanger from "../../../components/publisher/AppChanger";


const Reports = () => {
  const {pageTitle} = useSelector((store) => store.publisherCommon);
  const location = useLocation();
  const dispatch = useDispatch();

  // ---------------------------------------------------------------

  const [tab, setTab] = useState(
    localStorage.getItem("report-tab") ?? "daily-reports"
  );
  const [reportMenu, setReportMenu] = useState([]);
  const [exportBtn, setExportBtn] = useState(false);
  const [calenderSearch, setCalenderSearch] = useState(false);


  useEffect(() => {
    const reportsMenu = sidebarLinks.find((item) => item.id === "reports")?.subMenuLinks || [];
    setReportMenu(reportsMenu);
    setTab(localStorage.getItem('report-tab'));
    
    switch (tab) {
      case "daily-reports":
        setExportBtn(true);
        setCalenderSearch(true);
        break;
      case "conversion-reports":
        setExportBtn(true);
        setCalenderSearch(true);
        break;
      case "ads-conversion-reports":
        setExportBtn(false);
        setCalenderSearch(true);
        break;
      case "reversal-reports":
        setExportBtn(true);
        setCalenderSearch(true);
        break;
      case "click-reports":
        setExportBtn(false);
        setCalenderSearch(true);
        break;
      case "postback-reports":
        setExportBtn(true);
        setCalenderSearch(true);
        break;
      case "user-questionnaire-reports":
        setExportBtn(false);
        setCalenderSearch(false);
        break;
      default:
        setExportBtn(false);
        break;
    }
  }, [tab, location]);

  const handleTab = (tab) => {
    dispatch(setReports([]));
    setTab(tab);
    localStorage.setItem("report-tab", tab);
  };

  return (
    <div className="flex flex-col w-full gap-6">
      {/* App chnager */}
      <AppChanger />
      
      <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
        {/* Tab Menu */}
        <TabMenu reportMenu={reportMenu} tab={tab} handleTab={handleTab}/>

        <hr className="border-b border-gray-100 mb-4" />

        {/* Heading bar */}
        <HeadingBar tab={tab} exportBtn={exportBtn} calenderSearch={calenderSearch}/>

        {/* Table */}
        {
          tab === 'daily-reports' ? (
            <DailyReportTable />
          ) : tab === 'conversion-reports' ? (
            <ConversionReportTable />
          ) : tab === 'ads-conversion-reports' ? (
            <AdsConversionReportTable />
          ) : tab === 'reversal-reports' ? (
            <ReversalReportTable />
          ) : tab === 'click-reports' ? (
            <ClickReportTable />
          ) : tab === 'postback-reports' ? (
            <PostbackReportTable />
          ) : tab === 'user-questionnaire-reports' ? (
            <UserQuestionnaireReportTable />
          ) : null
        }

        {/* Pagination
        <Pagination /> */}
      </div>
    </div>
  );
};

export default Reports;
