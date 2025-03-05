import { useDispatch, useSelector } from "react-redux"
import { setPage } from "../../features/publisher/offers";

const Pagination = ({record, responseData}) => {
  const { page } = useSelector((store) => store.publisherOffers);
  const dispatch = useDispatch();

  return (
    record.length > 0 && (
      <div className="flex items-center justify-between py-6 max-md:flex-wrap max-md:gap-4 max-md:justify-center">
            <div className="text-[14px] font-medium flex items-center sm:gap-6 gap-2 sm:flex-nowrap flex-wrap sm:justify-start justify-center">
              <span>
                Displaying <strong>{page}</strong> to{" "}
                <strong>{page * responseData.limit}</strong>
              </span>
              <span>
                Total <strong>{responseData?.totalOffers}</strong> Results
              </span>
            </div>

            <div className="flex items-center gap-3 text-[13px] font-semibold">
              <button
                type="button"
                className={`${page < 2 && "text-[#CCCCCC]"}`}
                disabled={page < 2}
                onClick={() => dispatch(setPage(page - 1))}
              >
                Prev
              </button>

              {page === responseData.totalPages ? (
                <button
                  type="button"
                  className="h-8 w-8 rounded-lg border border-[#F1F1F1] bg-white transition ease hover:bg-[#F1F1F1]"
                  onClick={() => dispatch(setPage(1))}
                >
                  1
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="h-8 w-8 rounded-lg border border-[#2F80ED] bg-[#2F80ED] transition ease text-[white] hover:bg-blue-700 hover:border-blue-700"
                    onClick={() => dispatch(setPage(page))}
                  >
                    {page}
                  </button>
                  <button
                    type="button"
                    className="h-8 w-8 rounded-lg border border-[#F1F1F1] bg-white transition ease hover:bg-[#F1F1F1]"
                    onClick={() => dispatch(setPage(page + 1))}
                  >
                    {page + 1}
                  </button>
                  <button
                    type="button"
                    className="h-8 w-8 rounded-lg border border-[#F1F1F1] bg-white transition ease hover:bg-[#F1F1F1]"
                    onClick={() => dispatch(setPage(page + 2))}
                  >
                    {page + 2}
                  </button>
                </>
              )}
              {
                responseData.totalPages !== page || page + 2 < responseData.totalPages && (
                  <span>...</span>
                ) 
              }
              <button
                type="button"
                className={`h-8 w-8 rounded-lg border ${
                  page === responseData.totalPages
                    ? "border-[#2F80ED] bg-[#2F80ED] hover:bg-blue-700 hover:border-blue-700 text-white"
                    : "border-[#F1F1F1] bg-white hover:bg-[#F1F1F1]"
                } transition ease`}
                onClick={() => dispatch(setPage(responseData.totalPages))}
              >
                {responseData.totalPages}
              </button>
              <button
                type="button"
                className={`${
                  page === responseData.totalPages && "text-[#CCCCCC]"
                }`}
                disabled={page === responseData.totalPages}
                onClick={() => dispatch(setPage(page + 1))}
              >
                Next
              </button>
            </div>
          </div>
    ) 
  )
}

export default Pagination