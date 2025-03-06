import { Link } from "react-router-dom"


const NewDocsHeader = () => {
  return (
    <div className="">
        {/* logo */}
        <div className="">
            <img src="/src/assets/images/opinionuniverse_logo.png" className="h-14 min-w-[200px]" />
        </div>

        {/* right side */}
        <div>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/contact-us">Help</Link>

            {/* search box */}
            <div>
                <svg style="mask-image:url(https://ka-p.fontawesome.com/releases/v6.6.0/svgs/regular/magnifying-glass.svg?v=1&amp;token=a463935e93);mask-repeat:no-repeat;mask-position:center" className="gb-icon shrink-0 size-4"></svg>

                <input type="text" />
            </div>
        </div>
    </div>
  )
}

export default NewDocsHeader