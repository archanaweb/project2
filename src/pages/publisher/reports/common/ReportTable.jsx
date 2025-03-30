import { useSelector } from "react-redux";
import ReportNotFound from "./ReportNotFound";
import RenderStatus from "./RenderStatus";
import PostbackViewButton from "./PostBackViewButton";
import EventDetailsViewButton from "./EventDetailsViewButton";

const ReportTable = ({ columns, isLoading }) => {
  const { reports: rows, responseData: response} = useSelector((store) => store.publisherReportCommon);

  return (
    <div className="overflow-x-scroll pt-4">
      <table className="min-w-[800px] w-full">
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th
                key={`column-${column.field}`}
                scope="col"
                className={`border-b border-[#ECECEC] text-left ${index === 0 ? 'pl-0 py-3 pr-3' : 'p-3'} 'selection:'} font-semibold text-[14px] ${column.classes}`}
              >
                {column.headerName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {
            isLoading && (
              <ReportsSkeletonLoading />
            )
          }

          {rows?.map((row, rowIndex) => {
            return (
              <tr key={`row-${row.date}`}>
                {columns?.map((column, columnIndex) => {
                  let value = row[column.field];
                  if (
                    column.field === "revenue" ||
                    column.field === "payout" ||
                    column.field === "amount"
                  ) {
                    value = `$${value}`;
                  }

                  if(column.field === 'postback_action'){
                    value = <PostbackViewButton data={row} />
                  }

                  if(column.field === 'event_detail'){
                    value = row?.events.length > 0 ? (<EventDetailsViewButton data={row} />) : '';
                  }
                  
                  if (column.field === "status") {
                    value = <RenderStatus status={value ? value.toLowerCase() : 'Cancelled'} />;
                  }
                  return (
                    <td
                      key={`${column.offer_id}-${columnIndex}`}
                      scope="row"
                      className={`border-b border-[#ECECEC] ${columnIndex === 0 ? 'pl-0 py-3 pr-3' : 'p-3'} text-[14px] font-medium ${column.classes} ${column.field == 'pb_response_status' ? value === 200 ?  'bg-green-200 text-center' : 'bg-red-200 text-center' : ''}`}
                    >
                      {value}
                    </td>
                  );
                })}
              </tr>
            );
          })}

          {
            !isLoading && (localStorage.getItem('report-tab') === 'daily-reports' && response.data) &&(
              <tr>
                    <td scope="row" className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-bold`}>
                      Total
                    </td>
                    <td scope="row" className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}>
                      {response.data.totalClicks}
                    </td>
                    <td scope="row" className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}>
                      {response.data.totalConversions}
                    </td>
                    <td scope="row" className={`border-b border-[#ECECEC] text-[#00F890] py-3 pr-3 text-[14px] font-medium`}>
                      ${response.data.totalRevenue}
                    </td>
              </tr>
            ) 
          }

          <ReportNotFound isLoading={isLoading} />
        </tbody>
      </table>
    </div>
  );
};

export default ReportTable;


const ReportsSkeletonLoading = () => {
  return (
    <>
      <tr>
        <td colSpan={'100'}>
          <div className="flex flex-col gap-4 py-4">
            <div role="status" className="animate-pulse flex gap-4">
                <div className="h-6 bg-gray-200 w-[50px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[100px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
            </div>
            <div role="status" className="animate-pulse flex gap-4">
                <div className="h-6 bg-gray-200 w-[50px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[100px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
            </div>
            <div role="status" className="animate-pulse flex gap-4">
                <div className="h-6 bg-gray-200 w-[50px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[100px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
            </div>
            <div role="status" className="animate-pulse flex gap-4">
                <div className="h-6 bg-gray-200 w-[50px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[100px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
            </div>
          </div>
        </td>
      </tr>
    </>
  );
}
