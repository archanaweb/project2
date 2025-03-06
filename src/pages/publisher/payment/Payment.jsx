import { useEffect, useState } from "react";
import PageHeading from "../../../components/publisher/PageHeading";
import { useGetAllPaymentsMutation, useGetPdfFileMutation } from "../../../services/publisher/payment";
import Pagination from "../reports/common/Pagination";
import RenderStatus from "../reports/common/RenderStatus";
import { toast } from "react-toastify";
import Loading from '../../../components/Loading';
import moment from "moment";

const Payment = () => {
  const [getAllPayments, {isLoading: isPaymentLoading}] = useGetAllPaymentsMutation();
  const [getPdfFile, {isLoading: isPdfLoading}] = useGetPdfFileMutation();

  const [response, setResponse] = useState(null);
  const [payments, setPayments] = useState([]);
  const [page, setPage] = useState(1);

  const fetchAllPayments = async () => {
    try {
      const res = await getAllPayments({page}).unwrap();
      console.log('res: ', res);
      setPayments(res.data?.record);
      setResponse(res);      
    } catch (error) {
      console.log('Error: ', error);
      toast.error(error.message);      
    }
  }
  useEffect(() => {
    fetchAllPayments();
  }, [page]);

  // if(isLoading){
  //   return <Loading />
  // }
  const handleExport = async(id) => {
    try {
      const values = {
        "currencySymbol" : "USD",
        "cashoutId" : id
      };
      const response = await getPdfFile(values).unwrap();
      
      const link = document.createElement('a');
      link.href = response.data; 
      link.download = response.data.split('/').pop();
      document.body.appendChild(link);
      link.target = "_blank";
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.log('Error: ', error);
    }
  } 

  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      <PageHeading headingText={"Payments"} />

      <div className="flex border-b gap-3 py-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-[45px]"
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
        >
          <path
            d="M13.7658 19.209C13.7658 19.209 13.7663 19.2087 13.7674 19.2082L13.7658 19.209ZM13.7207 20.0104L12.8485 20.4996C12.8683 20.5349 12.8897 20.5692 12.9124 20.6024C12.703 20.6625 12.4823 20.6956 12.2455 20.7016C11.8782 20.6305 11.7278 20.49 11.676 20.4182C11.6288 20.3528 11.5968 20.2574 11.646 20.0985C11.6462 20.0981 11.6463 20.0977 11.6464 20.0973L13.9713 12.7238C14.0788 12.394 14.0545 12.0351 13.9032 11.7225C13.8885 11.6922 13.8727 11.6625 13.8559 11.6335C14.1317 11.5125 14.362 11.4544 14.53 11.4453C14.8056 11.4831 14.9274 11.5926 14.9825 11.6694C15.043 11.7539 15.093 11.8983 15.0593 12.1106L12.7295 19.4707L12.7128 19.5234L12.702 19.5778C12.6395 19.8927 12.6915 20.2195 12.8485 20.4995L13.7207 20.0104ZM12.9709 12.9355C12.9725 12.9347 12.9732 12.9343 12.9733 12.9343C12.9733 12.9344 12.9725 12.9348 12.9709 12.9355ZM23.1924 4.80761C20.7544 2.36964 17.4478 1 14 1C10.5522 1 7.24558 2.36964 4.80761 4.80761C2.36964 7.24558 1 10.5522 1 14C1 17.4478 2.36964 20.7544 4.80761 23.1924C7.24558 25.6304 10.5522 27 14 27C17.4478 27 20.7544 25.6304 23.1924 23.1924C25.6304 20.7544 27 17.4478 27 14C27 10.5522 25.6304 7.24558 23.1924 4.80761ZM16.4146 7.83158C16.4146 8.01213 16.3496 8.129 16.2638 8.20807C16.1706 8.29395 16.0148 8.36747 15.7999 8.36747C15.5852 8.36747 15.4307 8.29413 15.3387 8.20906C15.2539 8.13065 15.1886 8.01367 15.1886 7.83158C15.1886 7.64949 15.2539 7.53251 15.3387 7.4541C15.4307 7.36904 15.5852 7.29569 15.7999 7.29569C16.0136 7.29569 16.1697 7.36901 16.2635 7.45534C16.3498 7.53481 16.4146 7.65178 16.4146 7.83158Z"
            fill="#FFE8DC"
            stroke="#FF5300"
            strokeWidth="2"
          />
        </svg>

        <p className="text-[15px] font-normal text-[#A5A5A5]">
          Info: A payment request will be made automatically with in a month,
          once you reach the minimum cashout amount of $50. Payments will be
          made at the completion of Payment Cycle after the Request Date. For
          e.g: Net30 = Request Date + 30 Days
        </p>
      </div>

      <div className="flex gap-3 py-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          viewBox="0 0 28 28"
          fill="none"
        >
          <path
            d="M13.7658 19.209C13.7658 19.209 13.7663 19.2087 13.7674 19.2082L13.7658 19.209ZM13.7207 20.0104L12.8485 20.4996C12.8683 20.5349 12.8897 20.5692 12.9124 20.6024C12.703 20.6625 12.4823 20.6956 12.2455 20.7016C11.8782 20.6305 11.7278 20.49 11.676 20.4182C11.6288 20.3528 11.5968 20.2574 11.646 20.0985C11.6462 20.0981 11.6463 20.0977 11.6464 20.0973L13.9713 12.7238C14.0788 12.394 14.0545 12.0351 13.9032 11.7225C13.8885 11.6922 13.8727 11.6625 13.8559 11.6335C14.1317 11.5125 14.362 11.4544 14.53 11.4453C14.8056 11.4831 14.9274 11.5926 14.9825 11.6694C15.043 11.7539 15.093 11.8983 15.0593 12.1106L12.7295 19.4707L12.7128 19.5234L12.702 19.5778C12.6395 19.8927 12.6915 20.2195 12.8485 20.4995L13.7207 20.0104ZM12.9709 12.9355C12.9725 12.9347 12.9732 12.9343 12.9733 12.9343C12.9733 12.9344 12.9725 12.9348 12.9709 12.9355ZM23.1924 4.80761C20.7544 2.36964 17.4478 1 14 1C10.5522 1 7.24558 2.36964 4.80761 4.80761C2.36964 7.24558 1 10.5522 1 14C1 17.4478 2.36964 20.7544 4.80761 23.1924C7.24558 25.6304 10.5522 27 14 27C17.4478 27 20.7544 25.6304 23.1924 23.1924C25.6304 20.7544 27 17.4478 27 14C27 10.5522 25.6304 7.24558 23.1924 4.80761ZM16.4146 7.83158C16.4146 8.01213 16.3496 8.129 16.2638 8.20807C16.1706 8.29395 16.0148 8.36747 15.7999 8.36747C15.5852 8.36747 15.4307 8.29413 15.3387 8.20906C15.2539 8.13065 15.1886 8.01367 15.1886 7.83158C15.1886 7.64949 15.2539 7.53251 15.3387 7.4541C15.4307 7.36904 15.5852 7.29569 15.7999 7.29569C16.0136 7.29569 16.1697 7.36901 16.2635 7.45534C16.3498 7.53481 16.4146 7.65178 16.4146 7.83158Z"
            fill="#FFE8DC"
            stroke="#FF5300"
            strokeWidth="2"
          />
        </svg>

        <p className="text-[15px] font-normal text-[#A5A5A5]">
          Payment Method: You can check and update your Payment Details in
          Account Settings Page
        </p>
      </div>

      <div className="overflow-x-scroll pt-4">
        <table className="min-w-[800px] w-full">
          <thead>
            <tr>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px]`}
              >
                ID
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px]`}
              >
                Request Date
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px]`}
              >
                Amount
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px]`}
              >
                Method
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px]`}
              >
                Status
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px]`}
              >
                Payment cycle
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left py-3 font-semibold text-[14px]`}
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {
              payments.map((item) => {
                return (
                  <tr key={item.id}>
                    <td
                      scope="row"
                      className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
                    >
                      <p>{item.id}</p>
                    </td>
                    <td
                      scope="row"
                      className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
                    >
                      <p>{item.date}</p>
                    </td>
                    <td
                      scope="row"
                      className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
                    >
                      <p>${item.amount.$numberDecimal ?? 0.00}</p>
                    </td>
                    <td
                      scope="row"
                      className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
                    >
                      <p>{item.method === 'paypal' ? 'Paypal' : 'Not defined'}</p>
                    </td>
                    <td
                      scope="row"
                      className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
                    >
                      {
                        item.status === 'Unpaid' ? (
                          <RenderStatus status={"completed"} />
                        ) : (
                          <RenderStatus status={"completed"} />
                        )
                      }
                    </td>
                    <td
                      scope="row"
                      className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
                    >
                      <p>{item.cycle ?? 'Net 30'}</p>
                    </td>
                    <td
                      scope="row"
                      className={`border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium`}
                    >
                      <button
                        type="button"
                        className="h-[35px] flex items-center justify-between w-[120px] border-2 border-[#BE7CEC] bg-[#F2E7FD] text-[#BE7CEC] rounded-full px-3"
                        onClick={() => handleExport(item.id)}
                      >
                        <span>Export</span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="19"
                          height="18"
                          viewBox="0 0 19 18"
                          fill="none"
                        >
                          <path
                            d="M9.0652 8.50373V17.0037M9.0652 17.0037L12.0652 14.0037M9.0652 17.0037L6.0652 14.0037M5.0652 4.03973C5.8135 4.14673 6.5067 4.49421 7.0402 5.02973M14.5652 11.0037C16.0842 11.0037 17.0652 9.77273 17.0652 8.25373C17.0651 7.65234 16.868 7.06756 16.5039 6.58893C16.1397 6.11031 15.6288 5.76424 15.0492 5.60373C14.96 4.48218 14.4952 3.42349 13.7299 2.59882C12.9646 1.77414 11.9435 1.23169 10.8317 1.05915C9.71993 0.886616 8.58246 1.09408 7.60319 1.64802C6.62392 2.20195 5.8601 3.06996 5.4352 4.11173C4.54063 3.86375 3.58418 3.9813 2.77628 4.43851C1.96837 4.89572 1.37518 5.65515 1.1272 6.54972C0.879224 7.4443 0.996772 8.40074 1.45399 9.20865C1.9112 10.0166 2.67063 10.6097 3.5652 10.8577"
                            stroke="#BE7CEC"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </td>
                  </tr>
                )
              })
            }

            {
              payments.length == 0 && !isPaymentLoading && (
                <tr>
                  <td className="text-center py-3 text-[14px] font-medium last:border-b-0" colSpan="100">
                    Data not Found!
                  </td>
                </tr>
              )
            }

            {
              isPaymentLoading && (
                <PaymentsSkeletonLoading />
              )
            }
          </tbody>
        </table>
      </div>


      {/* Pagination */}
      {/* <Pagination response={response} /> */}

    </div>
  );
};

export default Payment;


const PaymentsSkeletonLoading = () => {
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
