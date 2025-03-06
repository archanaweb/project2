import { Outlet } from "react-router-dom";
import GetDocsSidebar from "../../components/web/GetDocsSidebar";
import Header from "../../components/web/Header";
import { CiMenuFries } from "react-icons/ci";
import { RxCross2 } from "react-icons/rx";
import { useState } from "react";

const DocsLayout = () => {
  const [docSidebar, setDocSidebar] = useState(false);

  return (
    <div
      style={{
        backgroundImage:
          "linear-gradient(to right bottom, rgba(255, 255, 255, 1), rgba(255, 241, 234, 1), rgba(255, 255, 255, 1))",
      }}
    >
      <Header isHomePage={false} />
      <div className="border-y-[1px] border-gray-100 h-12 flex items-center bg-white px-4 sticky top-[120px] left-0 z-10 lg:hidden">
        <button
          type="button"
          className="flex items-center gap-2"
          onClick={() => setDocSidebar(!docSidebar)}
        >
          {docSidebar ? (
            <RxCross2 />
          ) : (
            <>
              <CiMenuFries />
              <span>Menu</span>
            </>
          )}
        </button>
      </div>
      <div className="flex justify-between px-20 py-8 max-md:px-4 mx-auto mt-2 min-h-[100vh] gap-8 relative">
        <GetDocsSidebar docSidebar={docSidebar} />
        <div className={`doc_content`}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DocsLayout;
