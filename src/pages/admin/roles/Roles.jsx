import Button from "../../../components/admin/Button";
import Pagination from "../../../components/admin/Pagination";
import TableHeading from "../../../components/admin/TableHeading";
import TableSearch from "../../../components/admin/TableSearch";
import UserSVG from "../../../components/icons/UserSVG";

const Roles = () => {
  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      <div className="flex justify-between items-center w-full">
        <TableHeading
          icon={<UserSVG />}
          iconClr="#FF5300"
          headingText="Roles"
        />

        <div className="flex items-center gap-2">
          <TableSearch />
          <Button
            text="Create Role"
            type="primary"
            onClick={() => console.log("Clicked!")}
          />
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
                ID
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]`}
              >
                Name
              </th>
              <th
                scope="col"
                className={`border-b border-[#ECECEC] p-3 font-semibold text-[14px] w-[220px]`}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border-b border-[#ECECEC] py-3 pr-3 text-[14px] font-medium">
                899
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium">
                Name
              </td>
              <td className="border-b border-[#ECECEC] p-3 text-[14px] font-medium text-center">
                <div className="flex items-center gap-2">
                  <Button
                    text="View"
                    variant="success"
                    onClick={() => console.log("Clicked!")}
                  />
                  <Button
                    text="Delete"
                    variant="danger"
                    onClick={() => console.log("Clicked!")}
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <Pagination />
    </div>
  );
};

export default Roles;
