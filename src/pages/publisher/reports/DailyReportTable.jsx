import { useDispatch, useSelector } from "react-redux";
import ReportTable from "./common/ReportTable";
import { useEffect } from "react";
import { toast } from "react-toastify";
import Pagination from "./common/Pagination";
import { useGetDailyReportsMutation } from "../../../services/publisher/daily-reports";
import { setReports, setResponseData } from "../../../features/publisher/report-common";

const DailyReportColumns = [
    { field: 'date', headerName: 'Date', classes: '' },
    { field: 'clicks', headerName: 'Clicks', classes: '' },
    { field: 'conversions', headerName: 'Conversions', classes: '' },
    { field: 'revenue', headerName: 'Revenue', classes: 'text-[#00F890] font-semibold' }
  ];
  
  // const DailyReportRows = [
  //   { date: '2024-03-27', clicks: 899, conversions: 0, revenue: 0.00 },
  //   { date: '2024-03-29', clicks: 300, conversions: 0, revenue: 0.00 }
  // ]

const DailyReportTable = () => {
  const {selectedApp} = useSelector((store) => store.publisherAppChanger);
  const {page, responseData} = useSelector((store) => store.publisherReportCommon);
  const [getDailyReports, {isLoading}] = useGetDailyReportsMutation();

  const dispatch = useDispatch();

  const fetchReports = async(appId) => {
    try {
      const response = await getDailyReports({page, app_id: appId}).unwrap();
      console.log('response: ', response);
      dispatch(setResponseData(response));
      dispatch(setReports(response.data.reports));
      // toast.success(response.message);
    } catch (error) {
      console.log('Error: ', error.message);
      toast.error(error.message);
    } 
  }
  
  useEffect(() => {
    dispatch(setReports([]));
    fetchReports(selectedApp?._id)
  }, [page, selectedApp]);
  
  return (
    <>
      <ReportTable columns={DailyReportColumns} isLoading={isLoading} />
      {/* Pagination */}
      {
        responseData.data?.totalReports > 0 && (
          <Pagination response={responseData} />
        )
      }
    </>
  )
}

export default DailyReportTable