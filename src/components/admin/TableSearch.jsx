import SearchSVG from "../icons/SearchSVG"

const TableSearch = () => {
  return (
    <div className="bg-[#EFEFEF] md:w-[470px] flex items-center h-[35px] overflow-hidden rounded-full">
        <input type="text" className="bg-inherit border-none outline-none pl-4 text-sm" placeholder="Search" style={{width: 'calc(100% - 40px)'}} />
        <button type="button" className="text-[#5C5C5C] flex items-center justify-center w-10">
            <SearchSVG />
        </button>
    </div>
  )
}

export default TableSearch