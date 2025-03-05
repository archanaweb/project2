import { useSelector } from "react-redux";

const ReportNotFound = ({ isLoading }) => {
  const { reports: rows } = useSelector((store) => store.publisherReportCommon);

  if (rows?.length > 0 || isLoading) {
    return null; // Don't render anything if data exists or is loading
  }

  return (
    <tr>
      <td
        colSpan="100"
        className="text-center border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium"
      >
        No Record Found!
      </td>
    </tr>
  );
};

export default ReportNotFound;
