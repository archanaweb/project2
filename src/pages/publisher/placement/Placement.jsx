import PageHeading from "../../../components/publisher/PageHeading";
import EditSVG from '../../../components/icons/EditSVG'
import DeleteSVG from '../../../components/icons/DeleteSVG'
import SettingSVG from '../../../components/icons/SettingSVG'
import TableThreeDotDropdown from "../../../components/publisher/TableThreeDotDropdown";
import Pagination from "./Common/Pagination";
import NewPlacement from "./NewPlacement";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import EditPlacement from "./EditPlacement";
import { useGetPlacementsQuery } from "../../../services/publisher/placement";
import Loading from "../../../components/Loading";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import { setPlacementDetail } from "../../../features/publisher/placements";
import DeleteAlertModal from "../../../components/publisher/DeleteAlert";
import { setIdToDelete } from "../../../features/publisher/DeleteAlert";

const items = [
    { label: "Edit", icon: <EditSVG /> },
    { label: "Delete", icon: <DeleteSVG /> },
    { label: "Settings", icon: <SettingSVG /> },
];

const Placement = () => {
  const {data: placements, isLoading:isPlacementLoading} = useGetPlacementsQuery();
  const {idToDelete} = useSelector((store) => store.publisherDeleteAlert);
  
  const dispatch = useDispatch(); 
  const navigate = useNavigate();
  const [isOpenAddPlacement, setIsOpenAddPlacement] = useState(false);
  const [isOpenEditPlacement, setIsOpenEditPlacement] = useState(false);
  const [isOpenDeletePlacement, setIsOpenDeletePlacement] = useState(false);

  // console.log('placements: ', placements);
  
  const handleSelect = (item, itemId) => {
    var placement = placements?.data.apps.find((item) => item._id === itemId);
    
    switch (item.label) {
      case 'Settings':
        dispatch(setPlacementDetail(placement));
        navigate('settings');
        break;
      case 'Edit':
        dispatch(setPlacementDetail(placement));
        toggleModalEditPlacement();
        break;
      case 'Delete':
        dispatch(setIdToDelete(itemId));
        toggleModalDeletePlacement();
        break;
      default:
        break;
    }
  };

  const toggleModalAddPlacement = () => {
    setIsOpenAddPlacement(!isOpenAddPlacement);
  };
  const toggleModalEditPlacement = () => {
    setIsOpenEditPlacement(!isOpenEditPlacement);
  };
  const toggleModalDeletePlacement = () => {
    setIsOpenDeletePlacement(!isOpenDeletePlacement);
    if (!isOpenDeletePlacement && idToDelete) {
      handleDeletePlacement(idToDelete);
    }
  };

  const handleDeletePlacement = () => {
    console.log('handleDeletePlacement');
    
  }

  // if(isPlacementLoading){
  //   return <Loading />
  // }

  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      <div className="flex items-center justify-between lg:flex-nowrap flex-wrap gap-4">
        <PageHeading headingText={"Apps / Placement"} />

        <div className="flex items-center sm:gap-4 gap-2 sm:flex-nowrap flex-wrap">
          <button
            type="button"
            className="flex items-center md:gap-4 gap-2 min-h-[32px] px-4 rounded-full text-sm font-medium text-white bg-[#FF5300]"
            onClick={() => toggleModalAddPlacement()}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M4.3339 0.312131C8.08849 -0.104044 11.8776 -0.104044 15.6321 0.312131C17.711 0.545134 19.3881 2.18222 19.632 4.26833C20.0774 8.07645 20.0774 11.9235 19.632 15.7316C19.3881 17.8177 17.711 19.4548 15.6321 19.6878C11.8776 20.1041 8.08848 20.1041 4.3339 19.6878C2.25508 19.4548 0.57794 17.8177 0.334015 15.7316C-0.111338 11.9239 -0.111338 8.07726 0.334015 4.26955C0.457394 3.25607 0.91941 2.31395 1.64518 1.59589C2.37096 0.877824 3.31795 0.425894 4.33269 0.313344M9.98302 3.94067C10.2244 3.94067 10.4559 4.03656 10.6266 4.20725C10.7973 4.37794 10.8932 4.60945 10.8932 4.85084V9.0898H15.1322C15.3735 9.0898 15.6051 9.18569 15.7757 9.35638C15.9464 9.52707 16.0423 9.75858 16.0423 9.99997C16.0423 10.2414 15.9464 10.4729 15.7757 10.6436C15.6051 10.8142 15.3735 10.9101 15.1322 10.9101H10.8932V15.1491C10.8932 15.3905 10.7973 15.622 10.6266 15.7927C10.4559 15.9634 10.2244 16.0593 9.98302 16.0593C9.74163 16.0593 9.51013 15.9634 9.33944 15.7927C9.16875 15.622 9.07285 15.3905 9.07285 15.1491V10.9101H4.83389C4.5925 10.9101 4.36099 10.8142 4.1903 10.6436C4.01961 10.4729 3.92372 10.2414 3.92372 9.99997C3.92372 9.75858 4.01961 9.52707 4.1903 9.35638C4.36099 9.18569 4.5925 9.0898 4.83389 9.0898H9.07285V4.85084C9.07285 4.60945 9.16875 4.37794 9.33944 4.20725C9.51013 4.03656 9.74163 3.94067 9.98302 3.94067Z"
                fill="#FDFDFD"
              ></path>
            </svg>
            <span>Add Placement</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-scroll pt-4">
        <table className="min-w-[800px] w-full">
          <thead>
            <tr>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] min-w-[100px]`}
              >
                Apps / Placement
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] min-w-[200px]`}
              >
                Create Date
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] min-w-[100px]`}
              >
                Total Revenue
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] min-w-[100px]`}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {
              placements?.data.apps.map((item) => {
                return (
                  <tr key={item._id}>
                    <td
                      scope="row"
                      className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="bg-[#ff5300] text-white p-2 rounded-full">
                          <svg
                            aria-hidden="true"
                            focusable="false"
                            className="h-[20px]"
                            data-prefix="fal"
                            data-icon="globe"
                            role="img"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 512 512"
                          >
                            <path
                              fill="currentColor"
                              d="M256 0C397.4 0 512 114.6 512 256C512 397.4 397.4 512 256 512C114.6 512 0 397.4 0 256C0 114.6 114.6 0 256 0zM256 480C272.7 480 296.4 465.6 317.9 422.7C327.8 402.9 336.1 378.1 341.1 352H170C175.9 378.1 184.2 402.9 194.1 422.7C215.6 465.6 239.3 480 256 480V480zM164.3 320H347.7C350.5 299.8 352 278.3 352 256C352 233.7 350.5 212.2 347.7 192H164.3C161.5 212.2 160 233.7 160 256C160 278.3 161.5 299.8 164.3 320V320zM341.1 160C336.1 133 327.8 109.1 317.9 89.29C296.4 46.37 272.7 32 256 32C239.3 32 215.6 46.37 194.1 89.29C184.2 109.1 175.9 133 170 160H341.1zM379.1 192C382.6 212.5 384 233.9 384 256C384 278.1 382.6 299.5 379.1 320H470.7C476.8 299.7 480 278.2 480 256C480 233.8 476.8 212.3 470.7 192H379.1zM327.5 43.66C348.5 71.99 365.1 112.4 374.7 160H458.4C432.6 105.5 385.3 63.12 327.5 43.66V43.66zM184.5 43.66C126.7 63.12 79.44 105.5 53.56 160H137.3C146.9 112.4 163.5 71.99 184.5 43.66V43.66zM32 256C32 278.2 35.24 299.7 41.28 320H132C129.4 299.5 128 278.1 128 256C128 233.9 129.4 212.5 132 192H41.28C35.24 212.3 32 233.8 32 256V256zM458.4 352H374.7C365.1 399.6 348.5 440 327.5 468.3C385.3 448.9 432.6 406.5 458.4 352zM137.3 352H53.56C79.44 406.5 126.7 448.9 184.5 468.3C163.5 440 146.9 399.6 137.3 352V352z"
                            ></path>
                          </svg>
                        </span>
                        <div>
                          <p className="font-bold">{item.app_name ?? ''}</p>
                          <p>ID: {item.unique_id ?? ''}</p>
                        </div>
                      </div>
                    </td>
                    <td
                      scope="row"
                      className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
                    >
                      <p>{item.datetime ? moment(item.datetime).format('MMMM D, YYYY') : ''}</p>
                    </td>
                    <td
                      scope="row"
                      className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
                    >
                      <p>$4.40</p>
                    </td>
                    <td
                      scope="row"
                      className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
                    >
                      <TableThreeDotDropdown items={items} onSelect={handleSelect} itemId={item._id} />
                    </td>
                  </tr>
                )
              })
            }
            {
              isPlacementLoading && (
                <PlacementsSkeletonLoading />
              )
            }

            {
              placements?.data.apps.length == 0 && (
                <tr>
                    <td
                      colSpan="100"
                      className="text-center border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium"
                    >
                      No Record Found!
                    </td>
                </tr>
              )
            }
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {
        placements && (
          <Pagination response={placements} />
        )
      }

      <NewPlacement isOpen={isOpenAddPlacement} toggleModal={toggleModalAddPlacement} />
      <EditPlacement isOpen={isOpenEditPlacement} toggleModal={toggleModalEditPlacement} />
      <DeleteAlertModal isOpen={isOpenDeletePlacement} toggleModal={toggleModalDeletePlacement} />
    </div>
  );
};

export default Placement;


const PlacementsSkeletonLoading = () => {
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
