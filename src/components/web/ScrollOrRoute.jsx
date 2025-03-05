import { Link } from "react-scroll";
import { Link as RouteLink, useLocation } from 'react-router-dom';
import { useEffect, useState } from "react";

const ScrollOrRoute = (props) => {
  const { href, link } = props;
  const [isHomePage, setIsHomePage] = useState(false);
  const location = useLocation();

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
      {isHomePage ? (
        <Link
          to={href}
          smooth={true}
          offset={-100}
          duration={500}
          className="text-base font-medium text-[#1E1E1E] font-montserrat cursor-pointer"
        >
          {link}
        </Link>
      ) : (
        <RouteLink
          to={href === 'home' ? '/' : href}
          className="text-base font-medium text-[#1E1E1E] font-montserrat"
        >
          {link}
        </RouteLink>
      )}
    </>
  );
};

export default ScrollOrRoute;