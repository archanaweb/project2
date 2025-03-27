import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Header from "../../components/web/Header";
import Footer from "../../components/web/Footer";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import FooterNew from "../../components/web/FooterNew";

const WebLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {token} = useSelector((store) => store.publisherUserData);

  const [isHomePage, setIsHomePage] = useState(false);

  useEffect(() => {
    if (token && location.pathname === '/login') {
      navigate('/dashboard');
    }
  }, [location.pathname]);


  useEffect(() => {
    setIsHomePage(location.pathname === '/' ? true : false);
  }, [location.pathname]);

  useEffect(() => {
    if (isHomePage) {
      window.scrollTo(0, 0);
    }
  }, [isHomePage]);
  
  return (
    <>
    <div
    //  style={{backgroundImage: 'linear-gradient(to right bottom, rgba(255, 255, 255, 1), rgba(255, 241, 234, 1), rgba(255, 255, 255, 1))'}}
    >
      <Header isHomePage={isHomePage}/>
      <Outlet />
      {/* <Footer isHomePage={isHomePage}/> */}
      <FooterNew />
    </div>
    </>
  );
};

export default WebLayout;
