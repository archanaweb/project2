import { Form, Formik, Field } from "formik";
import FormControl from "../../../components/publisher/FormControl";
import FormSelect from "../../../components/publisher/FormSelect";
import * as Yup from "yup";
import {
  useUpdateCompanyDetailMutation,
} from "../../../services/publisher/account-setting";
import { toast } from "react-toastify";
import Loading from "../../../components/Loading";
import { useEffect, useState } from "react";
import { updateObjectValue } from "../../../hooks/update-object-value";
import { useDispatch } from "react-redux";
import { setUserData } from "../../../features/publisher/user-detail";

// Currency Type Options
const currencyTypeOptions = [
  { id: "in-app", text: "In App / Dashboard" },
  { id: "invoice-payment", text: "Invoice Payment" },
];

// Currency Options
const currencyOptions = [
  { id: "EUR", text: "€ EUR" },
  { id: "USD", text: "$ USD" },
  { id: "JPY", text: "¥ JPY" },
  { id: "BGN", text: "лв. BGN" },
  { id: "CZK", text: "Kč CZK" },
  { id: "DKK", text: "kr. DKK" },
  { id: "GBP", text: "£ GBP" },
  { id: "HUF", text: "Ft HUF" },
  { id: "PLN", text: "zł PLN" },
  { id: "RON", text: "RON RON" },
  { id: "SEK", text: "kr SEK" },
  { id: "CHF", text: "CHF CHF" },
  { id: "ISK", text: "ISK ISK" },
  { id: "NOK", text: "kr NOK" },
  { id: "TRY", text: "₺ TRY" },
  { id: "AUD", text: "$ AUD" },
  { id: "BRL", text: "R$ BRL" },
  { id: "CAD", text: "$ CAD" },
  { id: "CNY", text: "¥ CNY" },
  { id: "HKD", text: "HK$ HKD" },
  { id: "IDR", text: "Rp IDR" },
  { id: "ILS", text: "₪ ILS" },
  { id: "INR", text: "₹ INR", selected: true }, // Selected option
  { id: "KRW", text: "₩ KRW" },
  { id: "MXN", text: "$ MXN" },
  { id: "MYR", text: "RM MYR" },
  { id: "NZD", text: "$ NZD" },
  { id: "PHP", text: "₱ PHP" },
  { id: "SGD", text: "$ SGD" },
  { id: "THB", text: "฿ THB" },
  { id: "ZAR", text: "R ZAR" },
];

// Validation Schema using Yup
const validationSchema = Yup.object().shape({
  c_first_name: Yup.string().required("First Name is required"),
  c_last_name: Yup.string().required("Last Name is required"),
  company_name: Yup.string().required("Company Name is required"),
  c_tax_number: Yup.string().required("Tax Number is required"),
  // c_country: Yup.string().required("Country is required"),
  // c_city: Yup.string().required("City is required"),
  // c_zip: Yup.string().required("Zip Code is required"),
  c_telegram: Yup.string().required("Telegram handle is required"),
  c_phone: Yup.string().required("Phone number is required"),
  currency: Yup.string().required("Currency is required"),
  currency_type: Yup.string().required("Currency Type is required"),
});

const CompanyInformation = () => {
  const dispatch = useDispatch();
  const [updateCompanyDetail, { isLoading }] = useUpdateCompanyDetailMutation();

  const [accountDetails, setAccountDetails] = useState(JSON.parse(localStorage.getItem('userData')).user ?? {});

  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    setAccountDetails(JSON.parse(localStorage.getItem('userData')).user ?? {});        
  }, [refresh]);

  // Initial values for form fields
  const initialValues = {
    c_first_name: accountDetails?.c_first_name ?? "",
    c_last_name: accountDetails?.c_last_name ?? "",
    company_name: accountDetails?.company_name ?? "",
    c_tax_number: accountDetails?.c_tax_number ?? "",
    c_country: accountDetails?.c_country ?? "",
    c_city: accountDetails?.c_city ?? "",
    c_zip: accountDetails?.c_zip ?? "",
    c_telegram: accountDetails?.c_telegram ?? "",
    c_phone: accountDetails?.c_phone ?? "",
    currency: accountDetails?.currency ?? "PKR",
    currency_type: accountDetails?.currency_type ?? "Invoice Payment",
  };

  const handleCompanyInformation = async (values, { setSubmitting }) => {
    setSubmitting(true);
    try {
      const response = await updateCompanyDetail(values).unwrap();
      const newValue = updateObjectValue(accountDetails, 'user', response.data); 
      localStorage.setItem('userData', JSON.stringify(newValue));

      dispatch(setUserData(newValue));

      setRefresh(!refresh);
      
      toast.success("Company detail updated successfully.");
    } catch (error) {
      console.log("Error: ", error);
      toast.error("Error, while updating company information.");
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleCompanyInformation}
      enableReinitialize={true}
    >
      {({ isSubmitting }) => {
        return (
          <Form>
            <div className="grid md:grid-cols-2 grid-cols-1 gap-y-4 gap-x-12">
              <Field
                component={FormControl}
                label={"First Name"}
                placeholder={"John"}
                id={"c_first_name"}
                name={"c_first_name"}
                type={"text"}
              />
              <Field
                component={FormControl}
                label={"Last Name"}
                placeholder={"Doe"}
                id={"c_last_name"}
                name={"c_last_name"}
                type={"text"}
              />
              <Field
                component={FormControl}
                label={"Company Name"}
                placeholder={"Opinion Universe"}
                id={"c_last_name"}
                name={"company_name"}
                type={"text"}
              />
              <Field
                component={FormControl}
                label={"Tax Number"}
                placeholder={"09090909090"}
                id={"c_tax_number"}
                name={"c_tax_number"}
                type={"text"}
              />
              <Field
                component={FormControl}
                label={"Instant Messenger (Skype, WhatsApp, etc)"}
                placeholder={"https://web.whatsapp.com"}
                id={"c_instant_message"}
                name={"c_instant_message"}
                type={"text"}
              />
              <Field
                component={FormControl}
                label={"Country"}
                placeholder={"USA"}
                id={"c_country"}
                name={"c_country"}
                type={"text"}
                readOnly={true}
              />
              {/* State */}
              <div className="">
                <label htmlFor="state" className="text-[14px] font-bold">
                  State
                </label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  placeholder="Uttar Pradesh"
                  value={accountDetails?.state ?? ""}
                  className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300]"
                  readOnly={true}
                />
              </div>
              <div className="grid md:grid-cols-2 grid-cols-1 gap-x-6 gap-y-4">
                <Field
                  component={FormControl}
                  label={"City"}
                  placeholder={"BBC"}
                  id={"c_city"}
                  name={"c_city"}
                  type={"text"}
                  readOnly={true}
                />
                <Field
                  component={FormControl}
                  label={"ZipCode"}
                  placeholder={"221122"}
                  id={"c_zip"}
                  name={"c_zip"}
                  type={"text"}
                  readOnly={true}
                />
              </div>
              <Field
                component={FormControl}
                label={"Telegram"}
                placeholder={"Telegram"}
                id={"c_telegram"}
                name={"c_telegram"}
                type={"text"}
              />
              <Field
                component={FormControl}
                label={"Phone"}
                placeholder={"0011223344"}
                id={"c_phone"}
                name={"c_phone"}
                type={"text"}
              />
              <Field
                component={FormSelect}
                label={"Currency Type"}
                id={"currency_type"}
                name={"currency_type"}
                options={currencyTypeOptions}
                onChange={(e) => {
                  console.log(e.target.value);
                }}
              />
              <Field
                component={FormSelect}
                label={"Currency"}
                id={"currency"}
                name={"currency"}
                options={currencyOptions}
                onChange={(e) => {
                  console.log(e.target.value);
                }}
              />
            </div>
            <div className="flex items-center justify-center mt-8 mb-14">
              <button
                type="submit"
                className="max-w-[700px] bg-[#ff5300] text-[15px] font-medium text-white w-full h-[45px] rounded-full"
                disabled={isSubmitting}
              >
                Update
              </button>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};

export default CompanyInformation;
