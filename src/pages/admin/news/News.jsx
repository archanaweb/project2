import Button from "../../../components/admin/Button";
import Pagination from "../../../components/admin/Pagination";
import TableHeading from "../../../components/admin/TableHeading";
import TableSearch from "../../../components/admin/TableSearch";
import AddPersonSVG from "../../../components/icons/AddPersonSVG";
import DeleteSVG from "../../../components/icons/DeleteSVG";
import NewsSVG from "../../../components/icons/NewsSVG";

const News = () => {
  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
        <div className="flex justify-between items-center w-full">
          <TableHeading
            icon={<NewsSVG />}
            iconClr="#FF5300"
            headingText="News"
          />

          <div className="flex items-center gap-4">
            <TableSearch />

            <Button type="button" text={'Create News'} variant="dark" icon={<AddPersonSVG />} />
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
                  DATETIME
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
                >
                  HEADLINE
                </th>
                <th
                  scope="col"
                  className={`border-b border-[#ECECEC] p-3 font-semibold text-[14px] w-[220px]`}
                >
                  ACTION
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium whitespace-nowrap">
                  <input type="checkbox" name="" id="" />
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium whitespace-nowrap">
                April 7, 2024, 6:00 pm
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                hassan@opinionuniverse.com
                </td>
                <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium text-center">
                    <button type="button" className="text-sm font-medium text-[#200E32] inline-flex items-center gap-3">
                        <DeleteSVG />
                        <span>Delete</span>
                    </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <Pagination />
      </div>
  )
}

export default News