import { useEffect } from "react";
import Pagination from "./common/Pagination";
import RenderStatus from "./common/RenderStatus";
import ReportTable from "./common/ReportTable";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { useGetClickReportsMutation } from "../../../services/publisher/click-reports";
import { setReports, setResponseData } from "../../../features/publisher/report-common";

const columns = [
  { field: "id", headerName: "ID", classes: "" },
  { field: "offer_id", headerName: "Offer ID", classes: "" },
  { field: "offer_name", headerName: "Offer Name", classes: "" },
  { field: "date", headerName: "Date", classes: "" },
  { field: "status", headerName: "Status", classes: "" },
  {
    field: "payout",
    headerName: "Payout",
    classes: "text-[#00F890] font-semibold",
  },
];

const rows = [
  {
    id: 899,
    offer_id: 260719,
    offer_name: "Paneland Survey Worldwide",
    date: "2024-03-27",
    status: <RenderStatus status={"completed"} />,
    payout: 0.0
  },
];

const ClickReportTable = () => {
  const {selectedApp} = useSelector((store) => store.publisherAppChanger);
  const {page, responseData} = useSelector((store) => store.publisherReportCommon);
  const [getClickReports, {isLoading}] = useGetClickReportsMutation();

  const dispatch = useDispatch();

  const fetchReports = async() => {
    try {
      const response = await getClickReports({page, app_id: selectedApp?._id ?? ''}).unwrap();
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
    fetchReports()
  }, [page, selectedApp]);

  return (
    <>
      <ReportTable columns={columns} isLoading={isLoading} />
      {/* Pagination */}
      {
        responseData.data?.totalReports > 0 && (
          <Pagination response={responseData} />
        )
      }
    </>
  )
};

export default ClickReportTable;
