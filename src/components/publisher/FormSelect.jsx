import { ErrorMessage } from "formik";

const FormSelect = ({ field, label, id, name, onChange, options }) => {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="text-[14px] font-bold">
        {label}
      </label>
      <select
        {...field} // Pass Formik's field props like value, onChange, and onBlur
        id={id}
        name={name}
        onChange={onChange}
        className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300] appearance-none"
      >
        {options?.map((item) => (
          <option key={item.id} value={item.id}>
            {item.text}
          </option>
        ))}
      </select>
      {/* ErrorMessage to handle validation errors */}
      <ErrorMessage name={field.name} component="div" className="text-red-500 text-sm mt-1" />
    </div>
  );
};

export default FormSelect;
