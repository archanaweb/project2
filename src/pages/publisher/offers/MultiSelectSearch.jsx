import { useState } from "react";

const MultiSelectSearch = ({ options }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [filteredOptions, setFilteredOptions] = useState(options);
  const [showOptions, setShowOptions] = useState(false); // New state for showing options

  // Handle search input change
  const handleSearchChange = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    // Filter options based on the search query
    setFilteredOptions(
      options.filter((option) =>
        option.label.toLowerCase().includes(query)
      )
    );
  };

  // Handle option selection
  const handleOptionClick = (option) => {
    if (!selectedOptions.includes(option)) {
      setSelectedOptions([...selectedOptions, option]);
    } else {
      setSelectedOptions(selectedOptions.filter((selected) => selected !== option));
    }
  };

  // Show options when input is focused
  const handleFocus = () => {
    setShowOptions(true);
  };

  // Hide options when input loses focus
  const handleBlur = (e) => {
    // Check if focus is lost on related elements to avoid closing the dropdown when selecting
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setShowOptions(false);
    }
  };

  return (
    <div
      className="multi-select-search w-72 mx-auto p-4 border border-gray-300 rounded-lg bg-gray-100 shadow-lg"
      onBlur={handleBlur} // Handle blur on the whole container
    >
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search..."
        value={searchQuery}
        onChange={handleSearchChange}
        onFocus={handleFocus} // Show options on focus
        className="w-full p-2 border border-gray-300 rounded-md mb-2"
      />

      {/* Filtered Options */}
      {showOptions && (
        <div className="options-list max-h-40 overflow-y-auto border border-gray-200 rounded-md bg-white">
          {filteredOptions.map((option) => (
            <div
              key={option.value}
              onClick={() => handleOptionClick(option)}
              className={`option-item p-2 cursor-pointer transition-colors duration-200 ${
                selectedOptions.includes(option)
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}

      {/* Selected Options */}
      <div className="selected-options mt-4">
        <h4 className="font-semibold mb-2">Selected Options:</h4>
        {selectedOptions.length > 0 ? (
          selectedOptions.map((option) => (
            <span
              key={option.value}
              className="inline-block p-2 mb-1 mr-1 bg-blue-500 text-white rounded-full"
            >
              {option.label}
            </span>
          ))
        ) : (
          <p>No options selected</p>
        )}
      </div>
    </div>
  );
};

export default MultiSelectSearch;
