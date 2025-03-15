import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import PageHeading from "../../../components/publisher/PageHeading";
import { useDispatch, useSelector } from "react-redux";
import { usePlacementCurrenrySettingMutation } from "../../../services/publisher/placement";
import { toast } from "react-toastify";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { setPlacementDetail } from "../../../features/publisher/placements";

// Define validation schema using Yup
const validationSchema = Yup.object().shape({
  currency: Yup.string()
    .max(6, "Currency must be 6 characters or less")
    .required("Currency is required"),
  split_currency: Yup.number()
    .required("Pre-split currency conversion rate is required")
    .positive("Must be a positive number"),
  ratio: Yup.number()
    .required("USD ratio is required")
    .positive("Must be a positive number")
    .min(1, "Ratio must be at least 1")
    .max(100, "Ratio cannot be more than 100"),
  decimal_points: Yup.string().required('Currency Rounding is requried')
});


const CurrencyPlacement = () => {
  const [placementCurrenrySetting, {isLoading}] = usePlacementCurrenrySettingMutation();
  const {placementDetail} = useSelector((store) => store.publisherPlacements);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if(!placementDetail._id){
      navigate('/placements');
    }
  }, [isLoading])


  // Form submission handler
const handleSubmit = async (values, {setSubmitting}) => {
  setSubmitting(true);
  try {
    const response = await placementCurrenrySetting(values);
    console.log("response: ", response);
    toast.success(response.data?.message);
    dispatch(setPlacementDetail(response.data.data));
  } catch (error) {
    console.error("Error submitting form:", error);
    toast.error(error.message);
  } finally {
    setSubmitting(false);
  }
};


  return (
    <div>
      <PageHeading headingText={"Currency"} />
      <p className="text-sm">
        Let us know which virtual currency you would like to reward your users
        with. You can upload your currency icon under the Design tab.
      </p>

      <Formik
        initialValues={{
          appId: placementDetail._id,
          currency: placementDetail.currency ?? "",
          split_currency: placementDetail.split_currency ?? "1000",
          ratio: placementDetail.ratio ?? "80",
          decimal_points: placementDetail?.decimal_points ?? '1'
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize={true}
      >
        {({ isSubmitting, values }) => (
          <Form className="grid grid-cols-1 gap-y-4 gap-x-12 my-4">
            <div className="">
              <label htmlFor={"currency"} className="text-[14px] font-bold">
                Currency - (Max: 6 Characters)
              </label>
              <Field
                type="text"
                id="currency"
                name="currency"
                placeholder={"Points, Gem, Coins etc"}
                className="mt-1 border border-[#E1E1E1] w-full h-[35px] px-4 text-sm focus:outline-[#ff5300] rounded-md min-h-[40px]"
              />
              <small>Your in-app currency name.</small>
              <ErrorMessage
                name="currency"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div className="">
              <label
                htmlFor={"split_currency"}
                className="text-[14px] font-bold"
              >
                Pre-split Currency Conversion Rate
              </label>
              <Field
                type="number"
                id="split_currency"
                name="split_currency"
                placeholder={"100"}
                className="mt-1 border border-[#E1E1E1] w-full h-[35px] px-4 text-sm focus:outline-[#ff5300] rounded-md min-h-[40px]"
              />
              <small>Your in-app Pre-split Currency Conversion Rate.</small>
              <ErrorMessage
                name="split_currency"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div className="">
              <label htmlFor={"ratio"} className="text-[14px] font-bold">
                USD Ratio <span className="text-red-600">(Note: Set the usd ratio from 1-100 percentage.)</span>
              </label>
              <Field
                type="number"
                id="ratio"
                name="ratio"
                placeholder={""}
                className="mt-1 border border-[#E1E1E1] w-full h-[35px] px-4 text-sm focus:outline-[#ff5300] rounded-md min-h-[40px]"
              />
              <small>
                How much in-app currency you want to give your user for every $1
                you earn as a Publisher.
              </small>
              <ErrorMessage
                name="ratio"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div className="">
              <label htmlFor={"decimal_points"} className="text-[14px] font-bold">
                Currency Reward Rounding
              </label>

              <Field as={'select'} name="decimal_points" id="decimal_points" className="mt-1 border border-[#E1E1E1] w-full h-[35px] px-4 text-sm focus:outline-[#ff5300] rounded-md min-h-[40px]">
                  <option disabled>Select</option>
                  <option value="1">Round decimal points upto one place (0.1)</option>
                  <option value="2" selected="">Round decimal points upto two places (0.01)</option>
                  <option value="3">Round decimal points upto three places (0.001)</option>
                  <option value="4">Round decimal points upto four place (0.0001)</option>
              </Field>
              <small>
                Currency Reward Rounding after decimals.
              </small>
              <ErrorMessage
                name="decimal_points"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div className="border-2 border-[#FF5300] bg-[#FFF3EC] p-4 rounded-[4px] flex items-center justify-between flex-wrap gap-3 mt-3">
              <div className="flex flex-col items-center text-sm font-medium">
                <p className="text-[#FF5300] font-semibold">Pre-Split Rate</p>
                <span className="text-2xl">
                  {values.split_currency
                    ? values.split_currency + " " + values.currency
                    : ""}
                </span>
              </div>
              <span className="text-[24px] font-bold">X</span>
              <div className="flex flex-col items-center text-sm font-medium">
                <p className="text-[#FF5300] font-semibold">Split to User</p>
                <span className="text-2xl">{values.ratio ? values.ratio + "%" : ""}</span>
              </div>
              <span className="text-[24px] font-bold">=</span>
              <div className="flex flex-col items-center text-sm font-medium">
                <p className="text-[#FF5300] font-semibold">An offer worth $1.00 USD credits users:</p>
                <span className="text-2xl">
                  {values.split_currency && values.ratio
                    ? (values.split_currency * values.ratio) / 100 +
                      " " +
                      values.currency
                    : 0.0}
                </span>
              </div>
            </div>

            <div className="flex items-center flex-wrap gap-3 justify-end my-6">
              <button
                type="button"
                className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex w-full justify-center rounded-md bg-[#ff5300] px-3 py-2 text-sm font-semibold text-white shadow-sm sm:ml-3 sm:w-auto"
                disabled={isSubmitting}
              >
                Save
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CurrencyPlacement;
