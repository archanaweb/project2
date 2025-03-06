const Button = ({ text, type = "button", variant = "primary", onClick, disabled = false, icon = null }) => {
  const getButtonStyles = (variant) => {
    switch (variant) {
      case "secondary":
        return "bg-gray-500 text-white hover:bg-gray-600";
      case "outline":
        return "border border-[#FF5300] text-[#FF5300] bg-white hover:bg-[#FF5300] hover:text-white";
      case "danger":
        return "bg-[#FF3326] text-white hover:bg-[#E02518]";
      case "primary":
        return "bg-[#FF5300] text-white hover:bg-[#FF6B33]";
      case "success":
        return "bg-[#50FFA0] hover:bg-[#3CE58C] text-white";
      case "dark":
        return "bg-[#200E32] hover:bg-[#2E163F] text-white";
      case "blue":
        return "bg-[#0069E3] hover:bg-[#3383EC] text-white";
      default:
        return "bg-[#FF5300] text-white hover:bg-[#FF6B33]";
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`min-w-[100px] h-[35px] rounded-full text-sm font-medium flex items-center justify-center gap-2 px-6 ${getButtonStyles(
        variant
      )} ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      <span className="whitespace-nowrap">{text}</span>
    </button>
  );
};

export default Button;
