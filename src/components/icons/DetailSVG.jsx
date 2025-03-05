const DetailSVG = ({color = '#200E32'}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 19 19"
      className="size-5"
      fill="currentColor"
      style={{ color }}
    >
      <path
        d="M13.3 0H5.7C2.55645 0 0 2.55645 0 5.7V18.05C0 18.302 0.100089 18.5436 0.278249 18.7218C0.456408 18.8999 0.698044 19 0.95 19H13.3C16.4436 19 19 16.4436 19 13.3V5.7C19 2.55645 16.4436 0 13.3 0ZM11.4 12.35H4.75V10.45H11.4V12.35ZM14.25 8.55H4.75V6.65H14.25V8.55Z"
      />
    </svg>
  );
};

export default DetailSVG;
