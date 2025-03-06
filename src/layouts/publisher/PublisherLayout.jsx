import { useEffect } from "react";
import Navbar from "../../components/publisher/Navbar";
import Sidebar from "../../components/publisher/Sidebar";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import useMediaQuery from '../../hooks/use-media-query';
import BreadCrumb from "../../components/publisher/BreadCrumb";
import sidebarLinks from "../../constents/get-publisher-sidebar-links";
import { useDispatch, useSelector } from "react-redux";
import { setIsMobileSidebar, setIsSidebarSmall, setPageTitle } from "../../features/publisher/commonSlice";


const PublisherLayout = () => {
  const {isMobileSidebar, isSidebarSmall} = useSelector((store) => store.publisherCommon);
  const {token} = useSelector((store) => store.publisherUserData);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // -------------------------------------------------------

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [location.pathname])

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

export default PublisherLayout