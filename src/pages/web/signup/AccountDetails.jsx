// import { useEffect, useState } from "react";
import NextPreviousBtns from "./NextPreviousBtns";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { useSignupStepOneMutation } from "../../../services/publisher/signup";
import { useDispatch, useSelector } from "react-redux";
import { nextStep } from "../../../features/web/stepperSlice";
// import ReCAPTCHA from "react-google-recaptcha";
import { setUserDetails } from "../../../features/publisher/signup/signup-details";
import { toast } from "react-toastify";
// import { Riple } from "react-loading-indicators";
import Loading from "../../../components/Loading";

// ----------------------------------------------------------------------

const currencyOptions = [
  { value: "EUR", label: "€ EUR" },
  { value: "USD", label: "$ USD" },
  { value: "JPY", label: "¥ JPY" },
  { value: "BGN", label: "лв. BGN" },
  { value: "CZK", label: "Kč CZK" },
  { value: "DKK", label: "kr. DKK" },
  { value: "GBP", label: "£ GBP" },
  { value: "HUF", label: "Ft HUF" },
  { value: "PLN", label: "zł PLN" },
  { value: "RON", label: "RON RON" },
  { value: "SEK", label: "kr SEK" },
  { value: "CHF", label: "CHF CHF" },
  { value: "ISK", label: "ISK ISK" },
  { value: "NOK", label: "kr NOK" },
  { value: "TRY", label: "₺ TRY" },
  { value: "AUD", label: "$ AUD" },
  { value: "BRL", label: "R$ BRL" },
  { value: "CAD", label: "$ CAD" },
  { value: "CNY", label: "¥ CNY" },
  { value: "HKD", label: "HK$ HKD" },
  { value: "IDR", label: "Rp IDR" },
  { value: "ILS", label: "₪ ILS" },
  { value: "INR", label: "₹ INR" },
  { value: "KRW", label: "₩ KRW" },
  { value: "MXN", label: "$ MXN" },
  { value: "MYR", label: "RM MYR" },
  { value: "NZD", label: "$ NZD" },
  { value: "PHP", label: "₱ PHP" },
  { value: "SGD", label: "$ SGD" },
  { value: "THB", label: "฿ THB" },
  { value: "ZAR", label: "R ZAR" },
];

const currencyTypeOptions = [
  { value: "dashboard_payment", label: "In App / Dashboard" },
  { value: "invoice_payment", label: "Invoice Payment" },
];

const AccountDetails = () => {
  const [signupStepOne, { isLoading, isSuccess, isError }] =
    useSignupStepOneMutation();
  const { userDetails } = useSelector((store) => store.publisherSignup);
  const dispatch = useDispatch();

  const accountVaidationSchema = Yup.object().shape({
    firstname: Yup.string().required("Please enter a first name"),
    lastname: Yup.string().required("Please enter a last name"),
    company_name: Yup.string().required("Please enter a company name"),
    email_address: Yup.string()
      .email("Invalid email format")
      .required("Please enter an email"),
    password: Yup.string()
      .min(6, "Password should be at least 6 characters")
      .required("Please enter a password"),
    password_confirm: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Please confirm your password"),
    account_type: Yup.string(),
    registeration_number: Yup.string().when("account_type", {
      is: (val) => {
        return val === "company";
      },
      then: () => Yup.string().required("Registeration is required"),
      otherwise: () => Yup.string(),
    }),
    // agreed: Yup.bool().oneOf(
    //   [true],
    //   "You must agree to the terms and conditions"
    // ),
  });

  const initialValues = {
    account_type: userDetails?.account_type ?? "individual",
    registeration_number: userDetails?.registeration_number ?? "",
    company_name: userDetails?.company_name ?? "",
    firstname: userDetails?.firstname ?? "",
    lastname: userDetails?.lastname ?? "",
    email_address: userDetails?.email_address ?? "",
    currency_type: userDetails?.currency_type ?? "dashboard_payment",
    currency: userDetails?.currency ?? "EUR",
    password: "",
    password_confirm: "",
  };

  const handleAccountDetail = async (values, { setSubmitting }) => {
    setSubmitting(false);
    try {
      const response = await signupStepOne(values).unwrap();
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
    <div id="section_account_detail" className="progress_section">
      <h2 className="text-[20px] font-bold my-[20px] text-center">
        ACCOUNT DETAILS
      </h2>
      <h3 className="text-[13px] font-normal text-[#666] mb-[20px]">
        Choose account type from the given options
      </h3>

      <Formik
        initialValues={initialValues}
        validationSchema={accountVaidationSchema}
        onSubmit={handleAccountDetail}
      >
        {({ isSubmitting, values }) => {
          return (
            <Form>
              <div className="flex items-center flex-wrap gap-4">
                <div className="flex items-center gap-4 md:w-1/4 w-full pl-2">
                  <Field
                    type="radio"
                    id="account_individual"
                    name="account_type"
                    className="rounded-md shadow-sm border-gray-300 focus:border-primary focus:ring focus:ring-orange-300 focus:ring-opacity-50"
                    checked={
                      values?.account_type === "individual" ? true : false
                    }
                    value="individual"
                  />
                  <label
                    htmlFor="account_individual"
                    className="block font-semibold text-gray-600"
                  >
                    Individual{" "}
                  </label>
                </div>
                <div className="flex items-center gap-4 md:w-1/4 w-full pl-2">
                  <Field
                    type="radio"
                    id="account_company"
                    name="account_type"
                    className="rounded-md shadow-sm border-gray-300 focus:border-primary focus:ring focus:ring-orange-300 focus:ring-opacity-50"
                    value="company"
                    checked={values?.account_type === "company" ? true : false}
                  />
                  <label
                    htmlFor="account_company"
                    className="block font-semibold text-gray-600"
                  >
                    Company
                  </label>
                </div>

                <div className="mt-4 w-full" id="registeration_box">
                  {values?.account_type === "company" && (
                    <div className="mb-6">
                      <label
                        htmlFor="registeration_number"
                        className="text-[#777777] text-[13px] font-semibold flex"
                      >
                        Registration Number
                      </label>
                      <Field
                        type="text"
                        id="registeration_number"
                        name="registeration_number"
                        className="web_input pl-0"
                      />
                      <ErrorMessage
                        name="registeration_number"
                        className="text-red-500 text-sm"
                        component="p"
                      />
                    </div>
                  )}
                  <label
                    htmlFor="company_name"
                    className="text-[#777777] text-[13px] font-semibold flex"
                  >
                    Company Name
                  </label>
                  <Field
                    type="text"
                    id="company_name"
                    name="company_name"
                    className="web_input pl-0"
                  />
                  <ErrorMessage
                    name="company_name"
                    className="text-red-500 text-sm"
                    component={"p"}
                  />
                </div>
              </div>

              <div className="flex items-center flex-wrap">
                <div className="md:pr-3 mt-6 md:w-1/2 w-full">
                  <label
                    htmlFor="firstname"
                    className="text-[#777777] text-[13px] font-semibold flex"
                  >
                    First Name
                  </label>
                  <Field
                    type="text"
                    id="firstname"
                    name="firstname"
                    className="web_input"
                    placeholder="Type your First Name"
                  />
                  <ErrorMessage
                    name="firstname"
                    className="text-red-500 text-sm"
                    component={"p"}
                  />
                </div>

                <div className="md:pl-3 mt-6 md:w-1/2 w-full">
                  <label
                    htmlFor="lastname"
                    className="text-[#777777] text-[13px] font-semibold flex"
                  >
                    Last Name
                  </label>
                  <Field
                    type="text"
                    id="lastname"
                    name="lastname"
                    className="web_input"
                    placeholder="Type your Last Name"
                  />
                  <ErrorMessage
                    name="lastname"
                    className="text-red-500 text-sm"
                    component={"p"}
                  />
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="email_address"
                  className="text-[#777777] text-[13px] font-semibold flex"
                >
                  Email
                </label>
                <Field
                  type="email"
                  id="email_address"
                  name="email_address"
                  className="web_input"
                  placeholder="Type your Email"
                />
                <ErrorMessage
                  name="email_address"
                  className="text-red-500 text-sm"
                  component={"p"}
                />
              </div>

              <div className="flex items-start flex-wrap">
                <div className="md:pr-3 mt-6 md:w-1/2 w-full">
                  <label
                    htmlFor="password"
                    className="text-[#777777] text-[13px] font-semibold flex"
                  >
                    Password
                  </label>
                  <Field
                    type="password"
                    id="password"
                    name="password"
                    className="web_input"
                    placeholder="Type your Password"
                  />
                  <ErrorMessage
                    name="password"
                    className="text-red-500 text-sm"
                    component={"p"}
                  />
                </div>

                <div className="md:pl-3 mt-6 md:w-1/2 w-full">
                  <label
                    htmlFor="password_confirm"
                    className="text-[#777777] text-[13px] font-semibold flex"
                  >
                    Confirm Password
                  </label>
                  <Field
                    type="password"
                    id="password_confirm"
                    name="password_confirm"
                    className="web_input"
                    placeholder="Confirm your Password"
                  />
                  <ErrorMessage
                    name="password_confirm"
                    className="text-red-500 text-sm"
                    component={"p"}
                  />
                </div>
              </div>

              <div className="flex items-start flex-wrap">
                <div className="md:pr-3 mt-6 md:w-1/2 w-full">
                  <label
                    htmlFor="currency_type"
                    className="text-[#777777] text-[13px] font-semibold flex"
                  >
                    Currency Type
                  </label>
                  <Field
                    as="select"
                    name="currency_type"
                    id="currecny_type"
                    className="web_input"
                  >
                    {currencyTypeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage
                    name="currency_type"
                    className="text-red-500 text-sm"
                    component={"p"}
                  />
                </div>
                <div className="md:pl-3 mt-6 md:w-1/2 w-full">
                  <label
                    htmlFor="currency"
                    className="text-[#777777] text-[13px] font-semibold flex"
                  >
                    Select Currency
                  </label>
                  <Field
                    as="select"
                    name="currency"
                    id="currency"
                    className="web_input"
                  >
                    {currencyOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage
                    name="currency"
                    className="text-red-500 text-sm"
                    component={"p"}
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="items-center flex ">
                  <input
                    type="checkbox"
                    name="agreed"
                    value="1"
                    className="p-2 rounded-md shadow-sm border-gray-300 focus:border-primary focus:ring focus:ring-orange-300 focus:ring-opacity-50"
                  />
                  <span className="ml-3">
                    I have read and agreed to the{" "}
                    <a
                      href="#"
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal"
                      className="font-semibold text-orange-500 hover:text-orange-400 transition-one"
                    >
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a
                      href="#"
                      data-bs-toggle="modal"
                      data-bs-target="#exampleModal1"
                      className="font-semibold text-orange-500 hover:text-orange-400 transition-one"
                    >
                      Privacy Policy
                    </a>{" "}
                    of <span className="font-bold">OpinionUniverse</span>
                  </span>
                </label>
                <ErrorMessage
                  name="agreed"
                  className="text-red-500 text-sm"
                  component={"p"}
                />
              </div>

              <div className="mt-6 flex justify-center recaptchaDiv">
                {/* <ReCAPTCHA
                  sitekey={import.meta.env.VITE_GOOGLE_RECAPTCHA_SITE_KEY}
                  onChange={(capValue) => {
                    console.log("capValue: ", capValue);
                  }}
                /> */}
              </div>

              <NextPreviousBtns disabled={isSubmitting} />
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default AccountDetails;
