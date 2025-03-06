import Button from "../../../components/admin/Button";
import Pagination from "../../../components/admin/Pagination";
import TableHeading from "../../../components/admin/TableHeading";
import TableSearch from "../../../components/admin/TableSearch";
import MessageSVG from "../../../components/icons/MessageSVG";
import PrivateMessageSVG from "../../../components/icons/PrivateMessageSVG";
import SendMessageToAllSVG from "../../../components/icons/SendMessageToAllSVG";
import SendSVG from "../../../components/icons/SendSVG";

const Messages = () => {
  return (
    <div className="w-full">
      <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
        <div className="flex justify-between items-center w-full">
          <TableHeading
            icon={""}
            iconClr="#00F890"
            headingText="Message Center"
          />
          <div className="flex items-center gap-4">
            <Button type="button" text="User Private Messages" variant="dark" icon={<PrivateMessageSVG />} />
            <Button type="button" text="Send Messages" variant="success" icon={<SendSVG />} />
            <Button type="button" text="Send Message To All Users" variant="primary" icon={<SendMessageToAllSVG />} />
          </div>
        </div>

      </div>

      <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
        <div className="flex justify-between items-center w-full">
          <TableHeading
            icon={<MessageSVG />}
            iconClr="#BE7CEC"
            headingText="Messages"
          />

          <div className="flex items-center gap-4">
            <TableSearch />
          </div>
        </div>

        <div className="overflow-x-scroll mt-4">
          <table className="min-w-[550px] w-full">
            <thead>
              <tr>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left py-3 pr-3 font-semibold text-[14px] w-[100px]`}
                >
                  <input type="checkbox" name="" id="" />
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  SENDER
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  SUBJECT
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  DATE
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium whitespace-nowrap">
                  <input type="checkbox" name="" id="" />
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                anandsmart368@gmail.com
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                  Paypal
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                April 7, 2024, 6:00 pm
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <Pagination />
      </div>
    </div>
  )
}

export default Messages