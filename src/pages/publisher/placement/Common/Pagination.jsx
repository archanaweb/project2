import { useDispatch } from "react-redux";
import { setPage } from "../../../../features/publisher/report-common";

const Pagination = ({ response }) => {
  const dispatch = useDispatch();
  // console.log("response: ", response);

  return (
    response.data?.apps.length > 0 ?? (
      <div className="flex items-center justify-between py-6 max-md:flex-wrap max-md:gap-4 max-md:justify-center">
        <div className="text-[14px] font-medium flex items-center sm:gap-6 gap-2 sm:flex-nowrap flex-wrap sm:justify-start justify-center">
          <span>
            Displaying <strong>{response.data?.page}</strong> to{" "}
            <strong>{response.data?.page * response.data?.limit}</strong>
          </span>
          <span>
            Total <strong>{response.data?.totalApps}</strong> Results
          </span>
        </div>

        <div className="flex items-center gap-2 text-[13px] font-semibold">
          <button
            type="button"
            className="outline-0 flex items-center justify-center h-8 w-8 rounded-md border border-[#D4D4D4] bg-white transition ease disabled:bg-gray-200 hover:bg-[#F1F1F1]"
            disabled={Boolean(response.data?.page === 1)}
            onClick={() => dispatch(setPage(response.data?.page - 1))}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="8"
              height="13"
              viewBox="0 0 8 13"
              fill="none"
            >
              <path
                d="M0.286914 6.00023L6.29691 12.0102L7.71191 10.5972L3.11191 6.00023L7.71191 1.40423L6.29791 -0.00976569L0.286914 6.00023Z"
                fill="#1F384C"
              />
            </svg>
          </button>
          <button
            type="button"
            className="h-8 w-8 rounded-lg border border-[#FF5300] bg-[#FFE8DC] transition ease text-[#FF5300] hover:bg-[#FF5300] hover:text-white"
            onClick={() => dispatch(setPage(response.data?.page))}
          >
            {response.data?.page}
          </button>
          {response.data?.page + 1 <= response.data?.totalPages && (
            <button
              type="button"
              className="h-8 w-8 rounded-md bg-[#F9F9F9] transition ease hover:bg-[#F1F1F1]"
              onClick={() => dispatch(setPage(response.data?.page + 1))}
            >
              {response.data?.page + 1}
            </button>
          )}
          {response.data?.page + 2 <= response.data?.totalPages && (
            <button
              type="button"
              className="h-8 w-8 rounded-md bg-[#F9F9F9] transition ease hover:bg-[#F1F1F1]"
              onClick={() => dispatch(setPage(response.data?.page + 2))}
            >
              {response.data?.page + 2}
            </button>
          )}
          {response.data?.page + 3 <= response.data?.totalPages && (
            <button
              type="button"
              className="h-8 w-8 rounded-md bg-[#F9F9F9] transition ease hover:bg-[#F1F1F1]"
              onClick={() => dispatch(setPage(response.data?.page + 3))}
            >
              {response.data?.page + 3}
            </button>
          )}
          {response.data?.page + 4 <= response.data?.totalPages && (
            <button
              type="button"
              className="h-8 w-8 rounded-md bg-[#F9F9F9] transition ease hover:bg-[#F1F1F1]"
              onClick={() => dispatch(setPage(response.data?.page + 4))}
            >
              {response.data?.page + 4}
            </button>
          )}
          <button
            type="button"
            className="outline-0 flex items-center justify-center h-8 w-8 rounded-md border border-[#D4D4D4] bg-white transition ease disabled:bg-gray-200 hover:bg-[#F1F1F1]"
            disabled={Boolean(
              response.data?.page === response.data?.totalPages
            )}
            onClick={() => dispatch(setPage(response.data?.page - 1))}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="8"
              height="13"
              viewBox="0 0 8 13"
              fill="none"
            >
              <path
                d="M7.71309 6.00023L1.70309 12.0102L0.288086 10.5972L4.88809 6.00023L0.288086 1.40423L1.70209 -0.00976569L7.71309 6.00023Z"
                fill="#1F384C"
              />
            </svg>
          </button>
        </div>
      </div>
    )
  );
};

export default Pagination;
