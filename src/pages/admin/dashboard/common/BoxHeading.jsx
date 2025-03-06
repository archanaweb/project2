
const BoxHeading = ({iconClr, headingText}) => {
  return (
    <h4 className="text-[20px] font-semibold leading-[23px] text-left m-0 text-[#302d43] flex items-center gap-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 25 25"
        fill={iconClr}
        stroke={iconClr}
        className={`size-6`}
      >
        <path d="M25 25H0V22.2222H25V25ZM6.94444 0H1.38889V19.4444H6.94444V0ZM15.2778 4.16667H9.72222V19.4444H15.2778V4.16667ZM23.6111 9.72222H18.0556V19.4444H23.6111V9.72222Z" />
      </svg>
      <span>{headingText}</span>
    </h4>
  );
};

export default BoxHeading;
