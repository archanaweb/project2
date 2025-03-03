import {
  getCities,
  getCountries,
  getStatesByShort,
} from "countrycitystatejson";
import NextPreviousBtns from "./NextPreviousBtns";
import { useEffect, useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { useSignupStepTwoMutation } from "../../../services/publisher/signup";
import { useDispatch, useSelector } from "react-redux";
import { setUserDetails } from "../../../features/publisher/signup/signup-details";
import { nextStep } from "../../../features/web/stepperSlice";
import Loading from "../../../components/Loading";
import { toast } from "react-toastify";

const PersonalDetails = () => {
  const [signupStepTwo, { isLoading, isSuccess, isError }] = useSignupStepTwoMutation();
  const { userDetails } = useSelector((store) => store.publisherSignup);
  const dispatch = useDispatch();

  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  useEffect(() => {
    setCountries(getCountries());
    if(userDetails){
      const fetchedStates = getStatesByShort(userDetails?.country);
      setStates(fetchedStates || []);
      setCities([]); 
      const fetchedCities = getCities(userDetails?.country, userDetails?.state);
      setCities(fetchedCities || []);
    }
  }, []);

  const handleCountryChange = (e, setFieldValue) => {
    const countryShortName = e.target.value;
    setFieldValue('country', countryShortName); // Update Formik's country field
    const fetchedStates = getStatesByShort(countryShortName);
    setStates(fetchedStates || []);
    setCities([]); 
  };

  const handleStatesChange = (e, setFieldValue, selectedCountry) => {
    const stateName = e.target.value;
    setFieldValue('state', stateName); // Update Formik's state field
    const fetchedCities = getCities(selectedCountry, stateName);
    setCities(fetchedCities || []);
  };

  const personalValidationSchema = Yup.object().shape({
    country: Yup.string().required("Country is required"),
    state: Yup.string().required("State is required"),
    city: Yup.string().required("City is required"),
    zip: Yup.string().required("Zip is required"),
    address: Yup.string().required("Street Address is required"),
  });

  const initialValues = {
    country: userDetails?.country ?? "",
    state: userDetails?.state ?? "",
    city: userDetails?.city ?? "",
    zip: userDetails?.zip ?? "",
    address: userDetails?.address ??"",
    email_address: userDetails?.email_address
  };

  const handlePersonalDetails = async (values, { setSubmitting }) => {
    setSubmitting(false);
    try {
      const response = await signupStepTwo(values).unwrap();
      dispatch(setUserDetails(response.data));
      dispatch(nextStep());
      toast.success(response.message);
    } catch (error) {
      toast.error(error);
      console.error("Error during signup:", error);
    } finally {
      setSubmitting(true);
    }
  };

  if (isLoading) {
    return <Loading />
  }


  return (
    <div id="section_address" className="progress_section">
      <h2 className="text-[20px] font-bold my-[20px] text-center">
        Personal Details
      </h2>
      <h3 className="text-[13px] font-normal text-[#666] mb-[20px] text-center">
        Tell us something more about you
      </h3>

      <Formik
        initialValues={initialValues}
        validationSchema={personalValidationSchema}
        onSubmit={handlePersonalDetails}
      >
        {({ isSubmitting, setFieldValue, values }) => {
          return (
            <>
              <Form>
                <div className="mt-4">
                  <div className="w-full">
                    <label
                      htmlFor="country"
                      className="text-[#777777] text-[13px] font-semibold flex"
                    >
                      Country
                    </label>
                    <Field
                      as="select"
                      name="country"
                      id="country"
                      className="web_input"
                      onChange={(e) => handleCountryChange(e, setFieldValue)}
                    >
                      <option value="">Select Country</option>
                      {countries?.map((item) => (
                        <option key={`country-${item.shortName}`} value={item.shortName}>
                          {item.name}
                        </option>
                      ))}
                    </Field>
                    <ErrorMessage
                      name="country"
                      className="text-red-500 text-sm"
                      component={"p"}
                    />
                  </div>
                </div>

                <div className="flex items-start flex-wrap">
                  <div className="md:pr-3 mt-6 md:w-1/2 w-full">
                    <label
                      htmlFor="state"
                      className="text-[#777777] text-[13px] font-semibold flex"
                    >
                      State
                    </label>
                    <Field
                      as="select"
                      name="state"
                      id="state"
                      className="web_input"
                      onChange={(e) => handleStatesChange(e, setFieldValue, values.country)}
                    >
                      <option value="">Select State</option>
                      {states?.map((item) => (
                        <option key={`state-${item}`} value={item}>
                          {item}
                        </option>
                      ))}
                    </Field>
                    <ErrorMessage
                      name="state"
                      className="text-red-500 text-sm"
                      component={"p"}
                    />
                  </div>
                  <div className="md:pl-3 mt-6 md:w-1/2 w-full">
                    <label
                      htmlFor="city"
                      className="text-[#777777] text-[13px] font-semibold flex"
                    >
                      City
                    </label>
                    <Field
                      as="select"
                      name="city"
                      id="city"
                      className="web_input"
                    >
                      <option value="">Select City</option>
                      {cities?.map((item) => (
                        <option key={`city-${item}`} value={item}>
                          {item}
                        </option>
                      ))}
                    </Field>
                    <ErrorMessage
                      name="city"
                      className="text-red-500 text-sm"
                      component={"p"}
                    />
                  </div>
                </div>

                <div className="flex items-center flex-wrap">
                  <div className="md:pr-3 md:w-1/2 w-full mt-6">
                    <label
                      htmlFor="zip"
                      className="text-[#777777] text-[13px] font-semibold flex"
                    >
                      Zip
                    </label>
                    <Field
                      type="text"
                      id="zip"
                      name="zip"
                      className="web_input"
                    />
                    <ErrorMessage
                      name="zip"
                      className="text-red-500 text-sm"
                      component={"p"}
                    />
                  </div>
                  <div className="md:pl-3 md:w-1/2 w-full mt-6">
                    <label
                      htmlFor="address"
                      className="text-[#777777] text-[13px] font-semibold flex"
                    >
                      Street Address
                    </label>
                    <Field
                      type="text"
                      id="address"
                      name="address"
                      className="web_input"
                    />
                    <ErrorMessage
                      name="address"
                      className="text-red-500 text-sm"
                      component={"p"}
                    />
                  </div>
                </div>

                <NextPreviousBtns disabled={isSubmitting} />
              </Form>
            </>
          );
        }}
      </Formik>
    </div>
  );
};

export default PersonalDetails;
