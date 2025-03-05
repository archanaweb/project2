import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import FormControl from "../../../components/publisher/FormControl";
import { toast } from "react-toastify";
import { useTestPostbackMutation } from "../../../services/publisher/postback";

const TestPostbackModal = ({ isTestModal, toggleModal }) => {
  const [testPostback, { isLoading }] = useTestPostbackMutation();

  const initialValues = {
    offerId: '',
    sid: '',
    sid2: '',
    // "sid3" : "3",
    // "sid4" : "4",
    // "sid5" : "5",
    status: '',
    payout: '',
  };

  const validationSchema = Yup.object().shape({
    offerId: Yup.string().required("Offer ID is required"),
    sid: Yup.string().required("Subid is required"),
    sid2: Yup.string(), 
    payout: Yup.number()
      .required("Payout is required")
      .positive("Payout must be a positive number")
      .typeError("Payout must be a number"),
    status: Yup.number()
      .oneOf([1, 2], "Status must be either 1 (Completed) or 2 (Reversal)")
      .required("Status is required")
      .typeError("Status must be a number"),
  });
  

  const handleTestPostback = async (values, { setSubmitting }) => {
    // console.log('values: ', values);
    setSubmitting(true);
    try {
      const response = await testPostback(values).unwrap();
      console.log("response: ", response);
      toast.success("Postback Test successfull.");
    } catch (error) {
      console.log("Error: ", error);
      toast.error("Error, while Testing postback.");
    } finally {
      setSubmitting(false);
    }
  };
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

      <div className="fixed inset-0 z-10 overflow-y-auto flex justify-center">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0 md:w-[700px] max-md:w-[90%]">
          {/* Modal panel */}

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleTestPostback}
          >
            {() => {
              return (
                <Form className="w-full">
                  <div
                    className={`relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all ${
                      isTestModal
                        ? "ease-out duration-300 opacity-100 translate-y-0 sm:scale-100"
                        : "ease-in duration-200 opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                    } sm:my-8`}
                  >
                    <div className="bg-white">
                      <div className="flex items-center justify-between px-4 border-b">
                        <p className="text-[18px] font-semibold">Add New App</p>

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
                            className="size-6"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                            />
                          </svg>
                        </span>
                      </div>

                      <div className="px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                        <Field
                          component={FormControl}
                          label={"Offer ID"}
                          placeholder={"Offer ID"}
                          id={"offerId"}
                          name={"offerId"}
                          type={"text"}
                          classes={`rounded-md min-h-[40px] w-full`}
                        />
                        <Field
                          component={FormControl}
                          label={"Subid (Your unique user id)"}
                          placeholder={""}
                          id={"sid"}
                          name={"sid"}
                          type={"text"}
                          classes={`rounded-md min-h-[40px] w-full`}
                        />
                        <Field
                          component={FormControl}
                          label={"Sid2 (Optional)"}
                          placeholder={""}
                          id={"sid2"}
                          name={"sid2"}
                          type={"text"}
                          classes={`rounded-md min-h-[40px] w-full`}
                        />
                        <Field
                          component={FormControl}
                          label={"Payout"}
                          placeholder={"0.00"}
                          id={"payout"}
                          name={"payout"}
                          type={"number"}
                          classes={`rounded-md min-h-[40px] w-full`}
                        />
                        <Field
                          component={FormControl}
                          label={"Status"}
                          placeholder={""}
                          id={"status"}
                          name={"status"}
                          type={"number"}
                          classes={`rounded-md min-h-[40px] w-full`}
                        />

                        <div className="mt-1 flex items-center gap-1 text-gray-500 text-sm">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="flex-shrink-0 h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                              clipRule="evenodd"
                            ></path>
                          </svg>
                          <span>( 1 = Completed, 2 = Reversal )</span>
                        </div>
                      </div>
                    </div>
                    <div className="px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                      <button
                        type="submit"
                        className="inline-flex w-full justify-center rounded-md bg-[#ff5300] px-3 py-2 text-sm font-semibold text-white shadow-sm sm:ml-3 sm:w-auto"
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
                  </div>
                </Form>
              );
            }}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default TestPostbackModal;
