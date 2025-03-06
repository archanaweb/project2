import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router-dom"
import useMediaQuery from "../../hooks/use-media-query";
import { setIsMobileSidebar, setIsSidebarSmall, setPageTitle } from "../../features/admin/common";
import Sidebar from "../../components/admin/Sidebar";
import sidebarLinks from "../../constents/get-admin-sidebar-links";
import Navbar from "../../components/admin/Navbar";
import BreadCrumb from "../../components/admin/BreadCrumb";

const AdminLayout = () => {
  const {isMobileSidebar, isSidebarSmall} = useSelector((store) => store.adminCommon);
  const {adminToken} = useSelector((store) => store.adminUserData);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // -------------------------------------------------------

  useEffect(() => {
    console.log('adminToken: ', adminToken);
    if (!adminToken) {
      navigate('/admin');
    }
  }, [location.pathname]);

  const media991px = useMediaQuery("(max-width: 991px)");

  useEffect(() => {
    if(media991px) dispatch(setIsSidebarSmall(false));
    
    dispatch(setPageTitle(sidebarLinks.find(item => item.route === location.pathname)?.title || null));
  }, [media991px]);

  const handleSidebar = () => {
    if(media991px){
      dispatch(setIsMobileSidebar(!isMobileSidebar));
    }else{
      dispatch(setIsSidebarSmall(!isSidebarSmall));
    }
  }
  return (
    <div className="bg-[#f9f9f9] relative">
        <Sidebar handleSidebar={handleSidebar}/>
        <div className={`overflow-hidden max-w-full flex-1 ${isSidebarSmall ? 'pl-[80px]': media991px ? 'pl-0' : 'pl-[300px]'}`}>
          <div className={`flex flex-col px-8 max-lg:px-0 gap-4 min-h-screen`}>
              <Navbar handleSidebar={handleSidebar}/>
              <BreadCrumb classes={'sm:hidden px-3'} />
              <div className="flex lg:px-0 md:px-8 px-3">
                <Outlet  />
              </div>
          </div>
        </div>
    </div>
  )
}

export default AdminLayout