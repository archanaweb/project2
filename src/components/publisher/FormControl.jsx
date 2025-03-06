import { ErrorMessage } from "formik";

const FormControl = ({
  field,
  type,
  label,
  placeholder,
  id,
  classes = "",
  disabled = false,
  readOnly = false,
}) => {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="text-[14px] font-bold">
        {label}
      </label>
      <input
        {...field} 
        type={type}
        id={id}
        placeholder={placeholder}
        className={`mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300] ${classes}`}
        disabled={disabled}
        readOnly={readOnly} 
      />
      {/* ErrorMessage to show validation errors */}
      <ErrorMessage
        name={field.name}
        component="div"
        className="text-red-500 text-sm mt-1"
      />
    </div>
  );
};

export default FormControl;
