import { useDispatch, useSelector } from "react-redux";
import { setPage } from "../../features/publisher/offers";

const Pagination = ({ record, responseData }) => {
  const { page } = useSelector((store) => store.publisherOffers);
  const dispatch = useDispatch();
  const totalPages = responseData.totalPages;

  if (record.length === 0 || totalPages < 1) return null;

  console.log('responseData: ', page);
  

  return (
    <div className="flex items-center justify-between py-6 max-md:flex-wrap max-md:gap-4 max-md:justify-center">
      <div className="text-[14px] font-medium flex items-center sm:gap-6 gap-2 sm:flex-nowrap flex-wrap sm:justify-start justify-center">
        <span>
          Displaying <strong>{(page - 1) * responseData.limit + 1}</strong> to{" "}
          <strong>{Math.min(page * responseData.limit, responseData.totalOffers)}</strong>
        </span>
        <span>
          Total <strong>{responseData.totalOffers}</strong> Results
        </span>
      </div>

      <div className="flex items-center gap-3 text-[13px] font-semibold">
        {/* Prev Button */}
        <button
          type="button"
          className={`${page === 1 ? "text-[#CCCCCC] cursor-not-allowed" : ""}`}
          disabled={page === 1}
          onClick={() => dispatch(setPage(page - 1))}
        >
          Prev
        </button>

        {/* Page Numbers */}
        {page > 2 && totalPages > 3 && (
          <>
            <button
              type="button"
              className="h-8 w-8 rounded-lg border border-[#F1F1F1] bg-white transition ease hover:bg-[#F1F1F1]"
              onClick={() => dispatch(setPage(1))}
            >
              1
            </button>
            {page > 3 && <span>...</span>}
          </>
        )}

        {/* Current & Next Pages */}
        {[page - 1, page, page + 1].map((p) => (
          p > 0 && p <= totalPages && (
            <button
              key={p}
              type="button"
              className={`h-8 w-8 rounded-lg border transition ease ${
                p === page
                  ? "border-[#2F80ED] bg-[#2F80ED] text-white hover:bg-blue-700 hover:border-blue-700"
                  : "border-[#F1F1F1] bg-white hover:bg-[#F1F1F1]"
              }`}
              onClick={() => dispatch(setPage(p))}
            >
              {p}
            </button>
          )
        ))}

        {/* Ellipsis & Last Page */}
        {page + 1 < totalPages && (
          <>
            {page + 2 < totalPages && <span>...</span>}
            <button
              type="button"
              className="h-8 w-8 rounded-lg border border-[#F1F1F1] bg-white transition ease hover:bg-[#F1F1F1]"
              onClick={() => dispatch(setPage(totalPages))}
            >
              {totalPages}
            </button>
          </>
        )}

        {/* Next Button */}
        <button
          type="button"
          className={`${page === totalPages ? "text-[#CCCCCC] cursor-not-allowed" : ""}`}
          disabled={page === totalPages}
          onClick={() => dispatch(setPage(page + 1))}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
