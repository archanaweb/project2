import { escapeSelector } from 'jquery';
import { useState, useRef, useEffect } from 'react';

const Dropdown = ({
  items = [],
  selectedItems = [],
  onItemSelect,
  itemLabel = 'name', // Default label for object arrays
  searchPlaceholder = 'Search...',
  label
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const searchInputRef = useRef(null);
  const dropdownRef = useRef(null); // Ref for the dropdown container

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsDropdownOpen(false); // Close dropdown if clicking outside
      setSearchTerm('');
    }
  };

  useEffect(() => {
    if (isDropdownOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }

    // Add event listener for clicks outside the dropdown
    document.addEventListener('mousedown', handleClickOutside);

    // Clean up the event listener when component unmounts or dropdown closes
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  const handleItemClick = (item) => {
    onItemSelect(item);
  };

  // Get item label for objects or directly use for strings
  const getItemLabel = (item) => {
    return typeof item === 'object' ? item[itemLabel] : item;
  };

  // Filter items based on search term
  const filteredItems = items.filter((item) =>
    getItemLabel(item).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const remainingItems = filteredItems.filter(
    (item) => !selectedItems.includes(item)
  );

  return (
    <div className="relative flex-[1_1_180px] min-w-[180px] max-w-full" ref={dropdownRef}>
      <div
        className="h-8 w-full flex items-center justify-between bg-gray-100 rounded-full px-3 cursor-pointer"
        onClick={toggleDropdown}
      >
        <p className="text-[14px] font-medium">{label}</p>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
        >
          <path
            d="M10 13.0942L15.0084 8.08591L13.8309 6.90674L10 10.7401L6.17003 6.90674L4.9917 8.08507L10 13.0942Z"
            fill="#5C5C5C"
          />
        </svg>
      </div>

      <div
        className={`absolute top-8 left-0 z-10 bg-white p-3 shadow-md rounded-md transition-all duration-300 ease-in-out transform ${
          isDropdownOpen
            ? 'opacity-100 scale-100'
            : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between border border-gray-100 p-2 rounded-sm">
          <input
            type="text"
            placeholder={searchPlaceholder}
            className="h-full border-0 outline-0 text-sm"
            ref={searchInputRef}
            tabIndex={-1}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
              clipRule="evenodd"
            ></path>
          </svg>
        </div>

        <ul className="mt-2 overflow-y-scroll max-h-48 offer_search_scroll_0">
          {selectedItems.map((item) => (
            <li key={getItemLabel(item)}>
              <div
                className="py-2 px-2 flex items-center justify-between cursor-pointer bg-[#FF641A] text-white"
                onClick={() => handleItemClick(item)}
              >
                <span className="text-sm">{getItemLabel(item)}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-5"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </div>
            </li>
          ))}

          {remainingItems.map((item) => (
            <li key={getItemLabel(item)}>
              <div
                className="py-2 px-2 flex items-center justify-between cursor-pointer"
                onClick={() => handleItemClick(item)}
              >
                <span className="text-sm">{getItemLabel(item)}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dropdown;
