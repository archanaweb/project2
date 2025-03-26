import { useDispatch, useSelector } from "react-redux";
import RenderStatus from "./common/RenderStatus";
import ReportTable from "./common/ReportTable";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { useGetConversionReportsMutation } from "../../../services/publisher/conversion-reports";
import Pagination from "./common/Pagination";
import { setReports, setResponseData } from "../../../features/publisher/report-common";

const columns = [
  { field: "date", headerName: "Date", classes: "min-w-[100px]" },
  { field: "sid", headerName: "Sid", classes: "min-w-[70px]" },
  { field: "sid2", headerName: "Sid2", classes: "min-w-[70px]" },
  { field: "sid3", headerName: "Sid3", classes: "min-w-[70px]" },
  { field: "sid4", headerName: "Sid4", classes: "min-w-[70px]" },
  { field: "sid5", headerName: "Sid5", classes: "min-w-[70px]" },
  { field: "ip", headerName: "IP", classes: "min-w-[100px]" },
  { field: "offer_id", headerName: "Offer Id", classes: "min-w-[100px]" },
  { field: "offer_name", headerName: "Offer Name", classes: "min-w-[200px]" },
  {
    field: "revenue",
    headerName: "Payout",
    classes: "text-[#00F890] font-semibold min-w-[100px]",
  },
  { field: "status", headerName: "Status", classes: "min-w-[150px]" },
  { field: "event_detail", headerName: "Event Detail", classes: "min-w-[100px]" },
];

const rows = [
  {
    date: "2024-03-27",
    sid: 899,
    sid2: 899,
    sid3: 899,
    sid4: 899,
    sid5: 899,
    ip: "192.168.10,1",
    offer_id: 899,
    offer_name: "Hungry Shredder",
    payout: 0.0,
    status: <RenderStatus status={'completed'} />,
    event_detail: 'Event Detail',
  },
];

const ConversionReportTable = () => {
  const {page, responseData} = useSelector((store) => store.publisherReportCommon);
  const {selectedApp} = useSelector((store) => store.publisherAppChanger);
  const [getConversionReports, {isLoading}] = useGetConversionReportsMutation();
  const dispatch = useDispatch();

  const fetchReports = async() => {
    try {
      const response = await getConversionReports({page, app_id: selectedApp?._id}).unwrap();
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
  }, [page, selectedApp])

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

export default ConversionReportTable;
