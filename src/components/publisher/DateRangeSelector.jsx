import moment from "moment";
import { DateRangePicker } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

const DateRangeSelector = ({ show, setShow, range, handleSelect, disabled }) => {
  return (
    <div className="flex">
      <div className="bg-[#FF5300] sm:w-[296px] w-full h-[35px] rounded-[56px] flex items-center justify-between px-[18px] rounded-tr-none rounded-br-none border-r border-[#fff] relative">
        <p
          className="bg-transparent border-none outline-none sm:text-[14px] text-[11px] font-medium leading-[17.07px] text-left text-[#FFFFFF] w-full"
          onClick={() => setShow(!show)}
        >
          {`${moment(range.startDate).format("MM/DD/YYYY")} - ${moment(
            range.endDate
          ).format("MM/DD/YYYY")}`}
        </p>
        {show && (
          <div className="absolute top-full right-0 bg-white shadow-xl overflow-hidden rounded-md z-50">
            <DateRangePicker
              ranges={[range]}
              onChange={handleSelect}
              showDateDisplay={false}
              color="#fe5300"
              rangeColors={["#fe5300"]}
              moveRangeOnFirstSelection={false}
              editableDateInputs={true}
              months={1}
              direction="vertical"
              // maxDate={maxDate} // Set the maximum selectable date
              // minDate={minDate} // Set the minimum selectable date
            />
          </div>
        )}
        <img
          src="https://opinionuniverse.com/templates/opinion/opinion_images/calendar-icon.svg"
          alt="calendar-icon"
        />
      </div>
      <button
        type="submit"
        className="bg-[#ff5300] border-none outline-none text-[14px] font-medium leading-[17.07px] text-left text-[#FFFFFF] w-[100px] flex items-center justify-center rounded-tr-[22px] rounded-br-[22px]"
        disabled={disabled}
      >
        Search
      </button>
    </div>
  );
};

export default DateRangeSelector;
