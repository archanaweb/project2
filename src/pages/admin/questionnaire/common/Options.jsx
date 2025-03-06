import { useState } from 'react';
import PlusSVG from '../../../../components/icons/PlusSVG';
import MinusSVG from '../../../../components/icons/MinusSVG';

const Options = () => {
  const [options, setOptions] = useState([{ id: Date.now(), value: '' }]);

  // Add a new option
  const handleAddOption = () => {
    setOptions([...options, { id: Date.now(), value: '' }]);
  };

  // Remove an option
  const handleRemoveOption = (id) => {
    setOptions(options.filter((option) => option.id !== id));
  };

  // Handle input change
  const handleInputChange = (id, value) => {
    setOptions(
      options.map((option) =>
        option.id === id ? { ...option, value } : option
      )
    );
  };

  return (
    <div className='max-h-80 overflow-y-scroll offerwall_modal_scroll'>
      <label htmlFor="Options" className="text-[14px] font-bold block mb-2 text-[#BBBBBB]">
        Options
      </label>
      {options.map((option, index) => (
        <div key={option.id} className="flex items-center gap-4 mb-4">
          <input
            type="text"
            name="options"
            id={`option-${option.id}`}
            className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
            placeholder={`Option ${index + 1}`}
            value={option.value}
            onChange={(e) => handleInputChange(option.id, e.target.value)}
          />
          {index === 0 && (
            <button
              type="button"
              className="bg-[#EBFDEF] text-white transition-all h-[35px] w-[35px] flex items-center justify-center text-sm font-medium rounded-[50%]"
              onClick={handleAddOption}
            >
              <PlusSVG color="#4FCF77" />
            </button>
          )}
          {index !== 0 && (
            <button
              type="button"
              className="bg-[#FFE4D7] text-white transition-all h-[35px] w-[35px] flex items-center justify-center text-sm font-medium rounded-[50%]"
              onClick={() => handleRemoveOption(option.id)}
            >
              <MinusSVG color="#FF2A1D" />
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default Options;
