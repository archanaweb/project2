import { useState } from "react";
import { useGetPlacementsQuery } from "../../../services/publisher/placement";
import * as Yup from "yup";

const AppSelection = ({ setAppSelection }) => {
  const { data: placements } = useGetPlacementsQuery();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const validationSchema = Yup.object().shape({
    app_id: Yup.string().required("Looking for offers, Select app."),
  });

  const handleChange = (e) => {
    setValue(e.target.value);
    setError(""); 
  };

  const handleGetOffers = async () => {
    try {
      await validationSchema.validate({ app_id: value });
      setError(""); 
      setAppSelection(value);
    } catch (err) {
      setError(err.message); 
    }
  };

  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      <div className="flex items-center justify-between pb-4 border-b">
        <p className="text-[18px] font-semibold">App / Placements</p>
      </div>

      <div className="px-4 pb-4 pt-5 sm:p-6 sm:pb-4 max-w-md">
        <div className="mb-4">
          <label htmlFor="app_id" className="text-[14px] font-bold">
            Select App
          </label>
          <select
            id="app_id"
            name="app_id"
            onChange={handleChange}
            className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300] appearance-none"
          >
            <option value="">Select an App</option>
            {placements?.data.apps?.map((item) => (
              <option key={item.unique_id} value={item.unique_id}>
                {item.app_name}
              </option>
            ))}
          </select>
          {error && <div className="text-red-500 text-sm mt-1">{error}</div>}
        </div>

        <button
          type="button"
          onClick={handleGetOffers}
          className="flex w-full justify-center rounded-full bg-[#ff5300] px-3 py-2 text-sm font-semibold text-white shadow-sm sm:w-auto"
        >
          Get Offers
        </button>
      </div>
    </div>
  );
};

export default AppSelection;
