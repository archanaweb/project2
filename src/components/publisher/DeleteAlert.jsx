import { useSelector } from "react-redux";
import { useDeletePlacementMutation } from "../../services/publisher/placement";
import { toast } from "react-toastify";
import Loading from "../Loading";

const DeleteAlertModal = ({ isOpen, toggleModal }) => {
  const {idToDelete} = useSelector((store) => store.publisherDeleteAlert);
  const [deletePlacement, {isLoading}] = useDeletePlacementMutation();

  const handleDeleteApp = async() => {
    try {
      const response = await deletePlacement({appId: idToDelete}).unwrap();
      console.log('response: ', response);
      toast.success(response.message);
      toggleModal();
    } catch (error) {
      console.log('Error: ', error.message);
      toast.error(error.message);
    }
  }

  if(isLoading){
    return <Loading />
  }

  return (
    <>
      {isOpen && (
        <div
          className="relative z-10"
          aria-labelledby="modal-title"
          role="dialog"
          aria-modal="true"
        >
          {/* Background backdrop */}
          <div
            className="fixed inset-0 bg-gray-600 bg-opacity-75 transition-opacity ease-out duration-300"
            aria-hidden="true"
            onClick={toggleModal}
          ></div>

          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
              {/* Modal panel */}
              <div
                className={`relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all ${
                  isOpen
                    ? "ease-out duration-300 opacity-100 translate-y-0 sm:scale-100"
                    : "ease-in duration-200 opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                } sm:my-8 sm:w-full sm:max-w-lg`}
              >
                <div className="bg-white">
                  <div className="flex items-center justify-between px-4 border-b">
                    <p className="text-[18px] font-semibold">Delete Alert</p>

                    <span
                      className="cursor-pointer p-3 rounded-full hover:bg-gray-100"
                      onClick={toggleModal}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="size-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                        />
                      </svg>
                    </span>
                  </div>

                  <div className="px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                    <p>Are you sure you want to delete ?</p>
                  </div>
                </div>
                <div className="px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                  <button
                    type="button"
                    className="inline-flex w-full justify-center rounded-md bg-[#ff5300] px-3 py-2 text-sm font-semibold text-white shadow-sm sm:ml-3 sm:w-auto"
                    onClick={handleDeleteApp}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                    onClick={toggleModal}
                  >
                    No
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DeleteAlertModal;
