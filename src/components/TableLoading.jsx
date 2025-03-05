import { Riple } from "react-loading-indicators"

const TableLoading = () => {
  return (
    <tr>
        <td className="text-center py-3 text-[14px] font-medium last:border-b-0" colSpan={'100'}>
        <div className="flex items-center h-52 w-full justify-center">
            <Riple color="#ff5300" size="large" text="" textColor="" />
        </div>
        </td>
    </tr>
  )
}

export default TableLoading