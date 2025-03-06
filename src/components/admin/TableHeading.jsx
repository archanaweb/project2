import React from "react";

const TableHeading = ({ iconClr = '', icon = '', headingText }) => {
  const styledIcon = icon ? React.cloneElement(icon, { color: iconClr }) : null;

  return (
    <h4 className="text-[15px] font-semibold text-[#1E1E1E] capitalize flex items-center">
      {styledIcon && <span className="mr-2">{styledIcon}</span>}
      {headingText}
    </h4>
  );
};

export default TableHeading;
