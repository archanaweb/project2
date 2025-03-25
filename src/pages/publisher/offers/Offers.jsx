import { useEffect, useState } from "react";
import countryList from "../../../constents/countries";
import Dropdown from "../../../components/publisher/Dropdown";
import {
  useGetAllOffersMutation,
  useSearchOffersMutation,
} from "../../../services/publisher/offers";
import TableRowItem from "./TableRowItem";
import { useDispatch, useSelector } from "react-redux";
import OfferDetailModal from "./OfferDetailModal";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { useLocation } from "react-router-dom";
import Pagination from "../../../components/publisher/Pagination";
import { setPage } from "../../../features/publisher/offers";
import AppSelection from "./AppSelection";

// const categories = ["Sweepstakes", "Survey", "CPE", "CPI", "CPV"];
// const devices = ["iPad", "iPhone", "Android"];

const Offers = () => {
  const { offerDetailModal, page } = useSelector(
    (store) => store.publisherOffers
  );
  const { userData } = useSelector(
    (store) => store.publisherUserData
  );

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  const [getAllOffers, { isLoading: isAllOffersLoading }] =
    useGetAllOffersMutation();
  const [searchOffers, { isLoading: isSearchOffersLoading }] =
    useSearchOffersMutation();

  const dispatch = useDispatch();

  const [selectedCountries, setSelectedCountries] = useState([]);
  const categories = userData.categories ?? [];
  const devices = userData.devices ?? [];
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedDevices, setSelectedDevices] = useState([]);
  const [search, setSearch] = useState(queryParams.get('search') ?? '');

  const [offers, setOffers] = useState([]);
  const [responseData, setResponseData] = useState({});
  const [filterCleared, setFilterCleared] = useState(false);
  const [appSelection, setAppSelection] = useState('');

  const fetchOffers = async () => {
    setOffers([]);
    
    const filters = {};

    // Add the 'search' parameter if it exists
    if (search) {
      filters.search = search;
      setSearch(filters.search);
    }
    if(appSelection){
      filters.app_id = appSelection;
    }

    // Add 'countries' parameter if selectedCountries has values
    if (selectedCountries.length > 0) {
      filters.countries = selectedCountries.map(country => country.code);
      filters.countries = filters.countries.concat('All');
    }

    // Add 'categories' parameter if selectedCategories has values
    if (selectedCategories.length > 0) {
      filters.categories = selectedCategories;
    }

    // Add 'devices' parameter if selectedDevices has values
    if (selectedDevices.length > 0) {
      filters.browsers = selectedDevices;
    }

    filters.page = page;
    const response = await searchOffers(filters).unwrap();
    console.log('response: ', response);
    
    setResponseData(response.data);
    setOffers(response.data.offers);
    setFilterCleared(false);
  };

  useEffect(() => {
    if(appSelection || appSelection != ''){
      fetchOffers();
    }
  }, [page, filterCleared, appSelection]);

  const handleCategorySelect = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [category, ...prev]
    );
  };

  const handleCountrySelect = (country) => {
    setSelectedCountries((prev) =>
      prev.includes(country)
        ? prev.filter((c) => c !== country)
        : [country, ...prev]
    );
  };

  const handleDeviceSelect = (device) => {
    setSelectedDevices((prev) =>
      prev.includes(device)
        ? prev.filter((c) => c !== device)
        : [device, ...prev]
    );
  };

  // if (isSearchOffersLoading || isAllOffersLoading) {
  //   return <Loading />;
  // }

  const validationSearchSchema = Yup.object().shape({
    search: Yup.string().nullable(),
  });

  const initialValues = {
    search: search ?? "",
    countries: "",
    categories: "",
    browsers: "",
  };

  const handleSearchSubmit = async (values, { setSubmitting }) => {
    setSubmitting(true);
    const filters = {};

    dispatch(setPage(1));

    // Add the 'search' parameter if it exists
    if (values.search) {
      filters.search = values.search;
      setSearch(filters.search);
    }

    if(appSelection){
      filters.app_id = appSelection;
    }

    // Add 'countries' parameter if selectedCountries has values
    if (selectedCountries.length > 0) {
      filters.countries = selectedCountries.map(country => country.code);
      filters.countries = filters.countries.concat('All');
    }

    // Add 'categories' parameter if selectedCategories has values
    if (selectedCategories.length > 0) {
      filters.categories = selectedCategories;
    }

    // Add 'devices' parameter if selectedDevices has values
    if (selectedDevices.length > 0) {
      filters.browsers = selectedDevices;
    }

    filters.page = page;
    console.log("values: ", values, "filters: ", filters);

    try {
      setOffers([]);
      const response = await searchOffers(filters).unwrap();

      console.log("response: ", response);

      setResponseData(response.data);
      setOffers(response.data.offers);
    } catch (error) {
      console.log("Error: ", error);
      toast.error("Error, while searching");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClearFilter = (setFieldValue) => {
    // Reset form values
    setSearch('');
    setFieldValue("search", ""); 
    setSelectedCountries([]); 
    setSelectedCategories([]); 
    setSelectedDevices([]); 
    dispatch(setPage(1));
    setFilterCleared(true);
  };

  if(!appSelection || appSelection == ''){
    return (<AppSelection  setAppSelection={setAppSelection}/>);
  }



  return (
    <>
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      {/* filters */}
      <Formik
        initialValues={initialValues}
        validationSchema={validationSearchSchema}
        onSubmit={handleSearchSubmit}
      >
        {({ isSubmitting, setFieldValue }) => {
          return (
            <Form>
              <div className="mb-3 flex items-center gap-3 xl:flex-nowrap flex-wrap">
                <Dropdown
                  items={countryList}
                  selectedItems={selectedCountries}
                  onItemSelect={handleCountrySelect}
                  itemLabel="name"
                  label="Countries"
                  searchPlaceholder="Search countries..."
                />
                <Dropdown
                  items={categories}
                  selectedItems={selectedCategories}
                  onItemSelect={handleCategorySelect}
                  label="Categories"
                  searchPlaceholder="Search categories..."
                />
                <Dropdown
                  items={devices}
                  selectedItems={selectedDevices}
                  onItemSelect={handleDeviceSelect}
                  label="Devices"
                  searchPlaceholder="Search devices..."
                />
                <div className="flex items-center bg-gray-100 h-8 px-3 rounded-full flex-[1_1_290px]">
                  <Field
                    type="text"
                    className="bg-transparent border-0 outline-0 text-sm flex-1"
                    placeholder="Search"
                    name="search"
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
                <button
                  type="submit"
                  className="h-8 min-w-[116px] flex items-center justify-center bg-[#5C5C5C] rounded-full text-white text-sm"
                  disabled={isSubmitting}
                >
                  Search
                </button>
                <button
                  type="button"
                  className="h-8 min-w-[116px] flex items-center justify-center bg-[#FF5300] rounded-full text-white text-sm"
                  onClick={() => handleClearFilter(setFieldValue)}
                >
                  Clear Filter
                </button>
              </div>
            </Form>
          );
        }}
      </Formik>
      {/* table  */}
      <div className="overflow-x-scroll">
        <table className="min-w-[800px] w-full">
          <thead>
            <tr>
              <th
                scope="col"
                className="border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]"
              >
                ID
              </th>
              <th
                scope="col"
                className="border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]"
              >
                Offer
              </th>
              <th
                scope="col"
                className="border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]"
              >
                Countries
              </th>
              <th
                scope="col"
                className="border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]"
              >
                Devices
              </th>
              <th
                scope="col"
                className="border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]"
              >
                Categories
              </th>
              <th
                scope="col"
                className="border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]"
              >
                Payout
              </th>
              <th
                scope="col"
                className="border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]"
              >
                EPC
              </th>
              <th
                scope="col"
                className="border-b border-[#ECECEC] text-left p-3 font-semibold text-[14px]"
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {offers?.map((item) => {
              return <TableRowItem key={item._id} item={item} />;
            })}

            {
              (isSearchOffersLoading || isAllOffersLoading) ? (
                <OffersSkeletonLoading />
              ) : offers.length === 0 ? (
                <tr>
                  <td className="text-center py-3 text-[14px] font-medium last:border-b-0" colSpan="100">
                    Data not Found!
                  </td>
                </tr>
              ) : null
            }

          </tbody>
        </table>
      </div>
      {/* pagination */}
      <Pagination record={offers} responseData={responseData} />

    </div>
    {offerDetailModal && <OfferDetailModal appId={appSelection}/>}
    </>
  );
};

export default Offers;


const OffersSkeletonLoading = () => {
  return (
    <>
      <tr>
        <td colSpan={'100'}>
          <div className="flex flex-col gap-4 py-4">
            <div role="status" className="animate-pulse flex gap-4">
                <div className="h-6 bg-gray-200 w-[50px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[100px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
            </div>
            <div role="status" className="animate-pulse flex gap-4">
                <div className="h-6 bg-gray-200 w-[50px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[100px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
            </div>
            <div role="status" className="animate-pulse flex gap-4">
                <div className="h-6 bg-gray-200 w-[50px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[100px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
            </div>
            <div role="status" className="animate-pulse flex gap-4">
                <div className="h-6 bg-gray-200 w-[50px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[100px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
                <div className="h-6 bg-gray-200 w-[150px] rounded-md"></div>
            </div>
          </div>
        </td>
      </tr>
    </>
  );
}
