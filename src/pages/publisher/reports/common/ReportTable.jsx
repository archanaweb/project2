import { useSelector } from "react-redux";
import ReportNotFound from "./ReportNotFound";

const ReportTable = ({ columns, isLoading }) => {
  const { reports: rows } = useSelector((store) => store.publisherReportCommon);

  return (
    <div className="overflow-x-scroll pt-4">
      <table className="min-w-[800px] w-full">
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={`column-${column.field}`}
                scope="col"
                className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] ${column.classes}`}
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
                {columns.map((column, columnIndex) => {
                  let value = row[column.field];
                  value =
                    column.field === "revenue" ||
                    column.field === "payout" ||
                    column.field === "amount"
                      ? `$${value}`
                      : value;

                  return (
                    <td
                      key={`${column.offer_id}-${columnIndex}`}
                      scope="row"
                      className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium ${
                        rowIndex === rows.length - 1 ? "last:border-b-0" : ""
                      } ${column.classes}`}
                    >
                      <p>{value}</p>
                    </td>
                  );
                })}
              </tr>
            );
          })}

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
