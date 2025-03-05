import { Field, Formik, Form } from "formik";
import FormControl from "../../../components/publisher/FormControl";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { useCreatePaymentMutation } from "../../../services/publisher/campaign";
import Loading from "../../../components/Loading";

const CampaignPaymentModal = ({ isOpen, toggleModal }) => {
  if (!isOpen) return null;

  const [createPayment, { isLoading }] = useCreatePaymentMutation();

  const initialValues = {
    ads_credit: '',
    currency: "USD"
  };

  const validationSchema = Yup.object().shape({
    ads_credit: Yup.number()
      .moreThan(0, 'Payment must be greater than 0')
      .positive('Payment must be a positive number')
      .required('Ads credit is required'),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    setSubmitting(true);
    try {
      const response = await createPayment(values).unwrap();
      console.log('response: ', response);
      toast.success(response.message);
      toggleModal();
    } catch (error) {
      console.log('Error: ', error.message);
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  if(isLoading){
    return <Loading />
  }

  return (
    <div
      className="relative z-10"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      {/* Background backdrop */}
      <div
        className="fixed inset-0 bg-gray-600 bg-opacity-75 transition-opacity ease-out duration-300"
        aria-hidden="true"
        onClick={toggleModal}
      ></div>

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          {/* Modal panel */}
          <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, errors, values }) => (
                <Form>
                  <div className="bg-white">
                    {/* Modal Header */}
                    <div className="flex items-center justify-between px-4 border-b">
                      <p className="text-[18px] font-semibold">Add Payment</p>
                      <span
                        className="cursor-pointer p-3 rounded-full hover:bg-gray-100"
                        onClick={toggleModal}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="h-6 w-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"
                          />
                        </svg>
                      </span>
                    </div>

                    {/* Modal Body */}
                    <div className="px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                      <Field
                        component={FormControl}
                        label="Enter Payment"
                        placeholder="Enter amount"
                        id="ads_credit"
                        name="ads_credit"
                        type="number"
                        className="rounded-md min-h-[40px]"
                      />
                    </div>
                  </div>

                  {/* Modal Footer */}
                  <div className="px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                    <button
                      type="submit"
                      className="inline-flex w-full justify-center rounded-md bg-[#ff5300] px-3 py-2 text-sm font-semibold text-white shadow-sm sm:ml-3 sm:w-auto"
                      disabled={isSubmitting}
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                      onClick={toggleModal}
                    >
                      Cancel
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignPaymentModal;
