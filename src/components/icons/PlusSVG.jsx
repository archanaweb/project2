const PlusSVG = ({ color = "#FF5300" }) => {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 16 16"
        className="size-4"
      >
        <path
          fill={color} 
          fillRule="evenodd"
          clipRule="evenodd"
          d="M8 0C7.55817 0 7.2 0.358173 7.2 0.8V7.2H0.8C0.358172 7.2 0 7.55817 0 8C0 8.44183 0.358172 8.8 0.8 8.8H7.2V15.2C7.2 15.6418 7.55817 16 8 16C8.44183 16 8.8 15.6418 8.8 15.2V8.8H15.2C15.6418 8.8 16 8.44183 16 8C16 7.55817 15.6418 7.2 15.2 7.2H8.8V0.8C8.8 0.358172 8.44183 0 8 0Z"
        />
      </svg>
    );
  };
  
  export default PlusSVG;
  