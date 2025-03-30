import { useEffect } from "react";
import Pagination from "./common/Pagination";
import RenderStatus from "./common/RenderStatus";
import ReportTable from "./common/ReportTable";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { useGetPostbackReportsMutation } from "../../../services/publisher/postback-reports";
import { setReports, setResponseData } from "../../../features/publisher/report-common";

const columns = [
    { field: 'postback_default_id', headerName: 'Postback ID', classes: 'min-w-[130px]' },
    { field: 'offer_id', headerName: 'Offer ID', classes: 'min-w-[100px]' },
    { field: 'url', headerName: 'Postback URL', classes: '' },
    { field: 'status', headerName: 'Status', classes: 'min-w-[150px]' },
    { field: 'date', headerName: 'Date', classes: 'min-w-[120px] text-nowrap' },
    { field: 'pb_response_status', headerName: 'Code', classes: 'min-w-[80px] text-nowrap' },
    { field: 'postback_action', headerName: 'Action', classes: 'min-w-[100px]' }
  ];
  
  const rows = [
    { 
      postback_id: '292917', 
      offer_id: 899, 
      postback_url: `https://opiniontrue.com/tools/pts/66_f72a510e681589a.php?user_id=bilalSheikh&status=1&payout=1225`, 
      status: <RenderStatus status={'completed'} />, 
      date: '2023-04-22', 
      action: 'View'
    }
  ]

const PostbackReportTable = () => {
  const {selectedApp} = useSelector((store) => store.publisherAppChanger);
  const {page, responseData} = useSelector((store) => store.publisherReportCommon);
  const [getPostbackReports, {isLoading}] = useGetPostbackReportsMutation();

  const dispatch = useDispatch();

  const fetchReports = async() => {
    try {
      const response = await getPostbackReports({page, app_id: selectedApp?._id ?? ''}).unwrap();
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
}

export default PostbackReportTable