import { useEffect, useRef, useState } from "react";
import UploadSVG from "../../../components/icons/UploadSVG";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { useAddOfferwallMutation, useGetOfferwallSettingQuery } from "../../../services/publisher/offerwall-setting";
import Loading from "../../../components/Loading";
const defaultCategories = ["All", "Survey", "Live Survey", "Ads"];

const CustomizeThemeSection = () => {
  const {data: userData,  isLoading: isGetProfileLoading} = useGetOfferwallSettingQuery()
  const [addOfferwall, { isLoading: isAddOfferwallLoading }] = useAddOfferwallMutation();
  
  const [categories, setCategories] = useState([]);
  const [isCurrencyStatus, setIsCurrencyStatus] = useState(false);

  const imgRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setCategories(userData?.data.offer_categories.split(",") ?? []);
    setIsCurrencyStatus(userData?.data.currency_status === 1 ? true : false);
  }, [userData])
  

  const pickFile = (e, setFieldValue) => {
    const file = e.currentTarget.files[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      if (imgRef.current) {
        imgRef.current.src = objectUrl;
      }
      setFieldValue("offerwall_logo", file);
      fileInputRef.current.value = "";
    }
  };

  const initialValues = {
    offerwall_ratio: userData?.data.offerwall_ratio ?? "",
    offerwall_currency: userData?.data.offerwall_currency ?? "",
    primary_color: userData?.data.primary_color ?? "",
    secondary_color: userData?.data.secondary_color ?? "",
    text_color: userData?.data.text_color ?? "",
    split_currency: userData?.data.split_currency ?? "",
    offerwall_logo: "",
    currency_status: userData?.data.currency_status ?? 1,
    offer_categories: categories ?? [],
  };

  const validationSchema = Yup.object().shape({
    offerwall_ratio: Yup.number()
      .required("Offerwall ratio is required")
      .min(1, "Offerwall ratio must be at least 1")
      .max(100, "Offerwall ratio cannot exceed 100"),

    offerwall_currency: Yup.string()
      .required("Offerwall currency is required")
      .min(1, "Currency must have at least 1 character")
      .max(5, "Currency cannot exceed 5 characters"),

    primary_color: Yup.string()
      .required("Primary color is required")
      .matches(/^#[0-9A-Fa-f]{6}$/, "Primary color must be a valid hex code"),

    secondary_color: Yup.string()
      .required("Secondary color is required")
      .matches(/^#[0-9A-Fa-f]{6}$/, "Secondary color must be a valid hex code"),

    text_color: Yup.string()
      .required("Text color is required")
      .matches(/^#[0-9A-Fa-f]{6}$/, "Text color must be a valid hex code"),

    split_currency: Yup.number()
      .required("Split currency is required")
      .min(0, "Split currency cannot be less than 0")
      .max(100, "Split currency cannot exceed 100"),

    offerwall_logo: Yup.mixed()
      .nullable()
      .test(
        "fileSize",
        "File size too large",
        (value) => !value || (value && value.size <= 2000000)
      ) // 2MB
      .test(
        "fileType",
        "Unsupported file format",
        (value) =>
          !value ||
          (value &&
            ["image/jpeg", "image/png", "image/gif"].includes(value.type))
      ),

    // currency_status: Yup.string()
    //   .required('Currency status is required')
    //   .oneOf(['active', 'inactive'], 'Invalid currency status'),

    offer_categories: Yup.array()
      .min(1, "At least one category must be selected")
      .required(),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("offerwall_ratio", values.offerwall_ratio.toString());
      formData.append("offerwall_currency", values.offerwall_currency);
      formData.append("primary_color", values.primary_color);
      formData.append("secondary_color", values.secondary_color);
      formData.append("text_color", values.text_color);
      formData.append("split_currency", values.split_currency);
      formData.append("offerwall_logo", values.offerwall_logo);
      formData.append("currency_status", isCurrencyStatus ? 1 : 0);
      formData.append("offer_categories", values.offer_categories.join(","));

// for (const [key, value] of formData) {
//     console.log('key: ', key, 'value: ', value);
    
// }      

      const response = await addOfferwall(formData).unwrap();
      console.log("response: ", response);
      toast.success(response.message);
    } catch (error) {
      console.log("Error: ", error.message);
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = () => {
    setIsCurrencyStatus(!isCurrencyStatus);
  }

  if(isAddOfferwallLoading || isGetProfileLoading){
    return <Loading />
  }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      enableReinitialize={true}
    >
      {({ values, setFieldValue, errors }) => {
        console.log("errors: ", errors);

        return (
          <Form>
            <div className="flex gap-12 flex-wrap mt-8">
              <div>
                <p className="text-sm font-bold">Upload logo</p>
                <small className="text-[#FF5300]">
                  Upload the logo and the size should be 200x51
                </small>

                <div className="flex items-center gap-3 flex-wrap my-4">
                  <label
                    htmlFor="logo"
                    className="flex items-center justify-center bg-[#FFEEE5] border-2 border-[#FF5300] h-[130px] w-[200px] rounded-md cursor-pointer"
                  >
                    <input
                      type="file"
                      className="hidden"
                      id="logo"
                      onChange={(e) => pickFile(e, setFieldValue)}
                      ref={fileInputRef}
                    />
                    <div className="flex flex-col items-center gap-2 text-[#FF5300]">
                      <UploadSVG />
                      <p className="text-[12px] font-semibold text-[#FF5300]">
                        Upload you logo
                      </p>
                    </div>
                  </label>

                  <div className="border-2 border-gray-200 flex-[1_1_300px] max-w-[300px] h-[130px] rounded-md p-6 flex items-center justify-center">
                    <img
                      ref={imgRef}
                      src={userData?.data.logo}
                      alt="img-preview"
                      className="max-h-[120px]"
                    />
                  </div>
                </div>

                <div>
                  <p className="text-sm font-bold">
                    Choose your preferred categories.
                  </p>
                  <div className="flex items-center flex-wrap gap-2 mt-3">
                    {defaultCategories.map((item) => {

                      const checkboxId = item
                        .toLowerCase()
                        .replace(/\s+/g, "-");
                      return (
                        <div
                          key={item}
                          className="flex items-center gap-2 min-w-[130px]"
                        >
                          <input
                            type="checkbox"
                            name="offer_categories"
                            id={checkboxId}
                            className="rounded-sm text-[#fe5300]"
                            value={item}
                            checked={values.offer_categories?.includes(item)}
                            onChange={(e) => {
                              const { checked, value } = e.target;
                              setFieldValue(
                                "offer_categories",
                                checked
                                  ? [...values.offer_categories, value]
                                  : values.offer_categories.filter(
                                      (category) => category !== value
                                    )
                              );

                              console.log('categories: ', values.offer_categories);
                              
                            }}
                          />
                          <label
                            htmlFor={checkboxId}
                            className="text-sm font-semibold"
                          >
                            {item}
                          </label>
                        </div>
                      );
                    })}
                  </div>
                  <ErrorMessage
                    name="offer_categories"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div className="mt-12">
                  <p className="text-sm font-bold">
                    Customize Your Offerwall Theme Colour.
                  </p>
                  <div className="flex items-center flex-wrap gap-6 mt-3">
                    <div>
                      <div className="flex items-center gap-2 min-w-[150px]">
                        <Field
                          type="color"
                          name="primary_color"
                          id="primary_color"
                          className="rounded-sm h-10 w-10 border-0 outline-0 bg-none p-0"
                        />
                        <label
                          htmlFor="primary_color"
                          className="text-sm font-semibold"
                        >
                          Primary Color
                        </label>
                      </div>
                      <small>Your in-app Primary Color.</small>
                      <ErrorMessage
                        name="primary_color"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 min-w-[150px]">
                        <Field
                          type="color"
                          name="secondary_color"
                          id="secondary_color"
                          className="rounded-sm h-10 w-10 border-0 outline-0 bg-none p-0"
                        />
                        <label
                          htmlFor="secondary_color"
                          className="text-sm font-semibold"
                        >
                          Secondary Color
                        </label>
                      </div>
                      <small>Your in-app Secondary Color.</small>
                      <ErrorMessage
                        name="secondary_color"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 min-w-[150px]">
                        <Field
                          type="color"
                          name="text_color"
                          id="text_color"
                          className="rounded-sm h-10 w-10 border-0 outline-0 bg-none p-0"
                        />
                        <label
                          htmlFor="text_color"
                          className="text-sm font-semibold"
                        >
                          Text Color
                        </label>
                      </div>
                      <small>Your in-app Text Color.</small>
                      <ErrorMessage
                        name="text_color"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-y-4 gap-x-12 my-4">
                <div className="flex flex-col">
                  <label
                    htmlFor={"offerwall_ratio"}
                    className="text-[14px] font-bold"
                  >
                    USD Ratio
                  </label>
                  <Field
                    type={"number"}
                    id={"offerwall_ratio"}
                    name={"offerwall_ratio"}
                    placeholder={""}
                    className={`mt-1 border border-[#E1E1E1] w-full h-[35px] px-4 text-sm focus:outline-[#ff5300] rounded-md min-h-[40px]`}
                  />
                  <small>
                    How much in-app currency you want to give your user for
                    every $1 you earn as a Publisher.
                  </small>
                  <ErrorMessage
                    name="offerwall_ratio"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
                <div className="flex flex-col">
                  <label
                    htmlFor={"offerwall_currency"}
                    className="text-[14px] font-bold flex items-center gap-2"
                  >
                    Currency <span className="text-gray-300">(Optional)</span>
                    <label className="inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        value={isCurrencyStatus ? '1' : '0'}
                        className="sr-only peer"
                        checked={isCurrencyStatus}
                        onChange={handleToggle}
                      />
                      <div
                        className={`relative w-11 h-6 rounded-full peer peer-focus:ring-4 peer-focus:ring-orange-300 peer-checked:bg-[#FF5300] ${
                          isCurrencyStatus ? "bg-orange-600" : "bg-gray-200"
                        }`}
                      >
                        <div
                          className={`absolute top-0.5 start-[2px] bg-white border-gray-300 border rounded-full h-5 w-5 transition-all ${
                            isCurrencyStatus ? "translate-x-full" : ""
                          }`}
                        />
                      </div>
                      <span className="ms-1 text-sm font-medium text-gray-900 ">
                        {isCurrencyStatus ? "ON" : "OFF"}
                      </span>
                    </label>
                  </label>
                  <Field
                    type={"text"}
                    id={"offerwall_currency"}
                    name={"offerwall_currency"}
                    placeholder={"Points, Gem, Coins etc"}
                    className={`mt-1 border border-[#E1E1E1] w-full h-[35px] px-4 text-sm focus:outline-[#ff5300] rounded-md min-h-[40px]`}
                  />
                  <small>Your in-app currency name.</small>
                  <ErrorMessage
                    name="offerwall_currency"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
                <div className="flex flex-col">
                  <label
                    htmlFor={"split_currency"}
                    className="text-[14px] font-bold"
                  >
                    Pre-split Currency Conversion Rate
                  </label>
                  <Field
                    type={"text"}
                    id={"split_currency"}
                    name={"split_currency"}
                    placeholder={"100"}
                    className={`mt-1 border border-[#E1E1E1] w-full h-[35px] px-4 text-sm focus:outline-[#ff5300] rounded-md min-h-[40px]`}
                  />
                  <small>Your in-app Pre-split Currency Conversion Rate.</small>
                  <ErrorMessage
                    name="split_currency"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div className="border-2 border-[#C16FFF] bg-[#F2E7FD] p-4 rounded-[4px] flex items-center justify-between flex-wrap gap-3 mt-3">
                  <div className="flex flex-col items-center text-sm font-medium text-[#C16FFF]">
                    <p>Pre-Split Rate</p>
                    <span>
                      {values.split_currency
                        ? values.split_currency +
                          " " +
                          values.offerwall_currency
                        : ""}
                    </span>
                  </div>
                  <span className="text-[24px] font-bold text-[#C16FFF]">
                    X
                  </span>
                  <div className="flex flex-col items-center text-sm font-medium text-[#C16FFF]">
                    <p>Split to User</p>
                    <span>
                      {values.offerwall_ratio
                        ? values.offerwall_ratio + "%"
                        : ""}
                    </span>
                  </div>
                  <span className="text-[24px] font-bold text-[#C16FFF]">
                    =
                  </span>
                  <div className="flex flex-col items-center text-sm font-medium text-[#C16FFF]">
                    <p>An offer worth $1.00 USD credits users</p>
                    <span>
                      {values.split_currency && values.offerwall_ratio
                        ? (values.split_currency * values.offerwall_ratio) /
                            100 +
                          " " +
                          values.offerwall_currency
                        : 0.0}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center mt-8 mb-14">
              <button
                type="submit"
                className="max-w-[700px] bg-[#ff5300] text-[15px] font-medium text-white w-full h-[45px] rounded-full"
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

export default CustomizeThemeSection;
