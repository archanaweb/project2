import { Outlet } from "react-router-dom"
import OfferwallHeader from "../../pages/web/offerwall/common/OfferwallHeader"

const WebOfferwallLayout = () => {
  return (
    <div>
        <OfferwallHeader />
        <Outlet />
    </div>
  )
}

export default WebOfferwallLayout