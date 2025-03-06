import { useDispatch, useSelector } from "react-redux"
import { docLinks } from "../../constents/get-docs-links"
import { setActiveSection } from "../../features/getdocs/docsSlice";

const GetDocsSidebar = (props) => {
  const {docSidebar} = props
  const {activeSection} = useSelector((store) => store.getDocs) 
  const dispatch = useDispatch();

  return (
    <div className={`lg:max-h-[510px] w-[270px] ring-[#DADADA] ring-1 bg-white px-4 py-8 rounded-2xl max-lg:fixed max-lg:top-[168px] max-lg:left-0 max-lg:w-full max-lg:rounded-s-none max-lg:rounded-e-none ${docSidebar ? 'lg:block max-h-[350px] overflow-y-auto': 'max-lg:hidden'} sidebar_scrollbar`}>
      <div className="flex flex-col">
        {
          docLinks.map((item) => {
            return (
                item.type === 'heading' ? (
                    <h4 key={`docs-${item.id}`} href="/" className="font-bold text-[15px] leading-[18.29px] text-[#1E1E1E] uppercase my-4 px-4">{item.title}</h4>
                  ) : item.type === 'link' ? (<p key={`docs-${item.id}`} className={`font-normal text-[15px] leading-[18.29px] px-4 cursor-pointer h-[30px] flex items-center ${item.title === activeSection ? ' shadow-[-3px_2px_5px_0px_#FF641A33] border-2 border-[#FF5300] bg-[#FFF3EC] text-[#FF5300] rounded-[5px]' : 'text-[#1E1E1E]' }`} onClick={() => dispatch(setActiveSection(item.title))}>{item.title}</p>) : ''
                )
          })
        }
      </div>
    </div>
  )
}

export default GetDocsSidebar