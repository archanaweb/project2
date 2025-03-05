import { useNavigate } from "react-router-dom";
import PageHeading from "../../../components/publisher/PageHeading";
import { useGetCampaignsQuery } from "../../../services/publisher/campaign";
import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { setCampaignDetail } from "../../../features/publisher/campaign";
import CampaignStats from "../../../components/publisher/stats/CampaignStats";
import CampaignPaymentModal from "./CampaignPaymentModal";
import CampaginTableRow from "./CampaginTableRow";


const Campaign = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useGetCampaignsQuery(); 

  // const [isOpen, setIsOpen] = useState(false);
  const [isOpenCampaignPayment, setIsOpenCampaignPayment] = useState(false);
  // const dropdownRef = useRef(null);
  const dispatch = useDispatch();

  // if (isLoading) {
  //   return <Loading />;
  // }
  const toggleModalCampaignPayment = () => {
    setIsOpenCampaignPayment(!isOpenCampaignPayment);
  };
  
  const handleCampaignEdit = (campaign) => {
    dispatch(setCampaignDetail(campaign));
    navigate(`/campaigns/edit`);  
  }
  
  // const toggleDropdown = () => setIsOpen((prev) => !prev);

  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      <div className="flex items-center justify-between lg:flex-nowrap flex-wrap gap-4">
        <PageHeading headingText={"Campaign History"} />

        <div className="flex items-center sm:gap-4 gap-2 sm:flex-nowrap flex-wrap">
          <button
            type="button"
            className="flex items-center md:gap-4 gap-2 min-h-[32px] border-2 px-4 rounded-full text-sm font-medium border-[#21B5FF] text-[#21B5FF] bg-[#21B5FF0D]"
            onClick={toggleModalCampaignPayment}
          >
            <img src="./publisher/paypal.png" alt="paypal" />
            <span>Pay to Paypal</span>
          </button>
          {/* <button
            type="button"
            className="flex items-center md:gap-4 gap-2 min-h-[32px] border-2 px-4 rounded-full text-sm font-medium border-[#6676E9] text-[#6676E9] bg-[#6676E90D]"
          >
            <img src="./publisher/stripe.png" alt="stripe" />
            <span>Pay to Stripe</span>
          </button> */}
          <button
            type="button"
            className="flex items-center md:gap-4 gap-2 min-h-[32px] px-4 rounded-full text-sm font-medium text-white bg-[#FF5300]"
            onClick={() => navigate('/campaigns/add')}
          >
            {/* Add Campaign Button SVG */}
            <span>Add Campaign</span>
          </button>
        </div>
      </div>

      <CampaignStats campaignStats={data} />

      <div className="overflow-x-scroll pt-4">
        <table className="min-w-[800px] w-full">
          <thead>
            <tr>
              <th scope="col" className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] min-w-[100px]`}>ID</th>
              <th scope="col" className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] min-w-[200px]`}>Title</th>
              <th scope="col" className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] min-w-[100px]`}>No of Views</th>
              <th scope="col" className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] min-w-[100px]`}>Duration</th>
              <th scope="col" className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] min-w-[150px]`}>Status</th>
              <th scope="col" className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] min-w-[100px]`}>View</th>
              <th scope="col" className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] min-w-[100px]`}>Spent</th>
              <th scope="col" className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] min-w-[100px]`}>Remaining</th>
              <th scope="col" className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] min-w-[180px]`}>Per Click Value</th>
              <th scope="col" className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px] min-w-[100px]`}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data && data.campaigns?.map((campaign) => (
              <CampaginTableRow key={campaign._id} campaign={campaign} handleCampaignEdit={handleCampaignEdit} />
            ))}

            {
              isLoading ? (
                <CampaignsSkeletonLoading />
              ) : ( data.campaigns?.length === 0) && (
                <tr>
                  <td className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium text-center`} colSpan={'100'}>
                    No Record Found!
                  </td>
                </tr>
              )
            }
          </tbody>
        </table>
      </div>


      <CampaignPaymentModal isOpen={isOpenCampaignPayment} toggleModal={toggleModalCampaignPayment} />

    </div>
  );
};

export default Campaign;


const CampaignsSkeletonLoading = () => {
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
