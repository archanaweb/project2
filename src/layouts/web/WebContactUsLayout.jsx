import { Outlet } from "react-router-dom"
import Hearder from "../../components/web/Header"
import ContactFooter from "../../components/web/ContactFooter"

const WebContactUsLayout = () => {
  return (
    <>
      <Hearder />
      <Outlet />
      <ContactFooter />
    </>
  )
}

export default WebContactUsLayout