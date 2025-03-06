import { useSelector } from "react-redux"

const BreadCrumb = ({classes}) => {
  const {pageTitle} = useSelector((store) => store.adminCommon);

  // ----------------------------------------------------------------------------- 

  return (
    <div className={classes}>
        <p className="text-[16px] font-medium">{pageTitle}</p>
    </div>
  )
}

export default BreadCrumb