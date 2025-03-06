import { Field, Form, Formik } from "formik";
import FormControl from "../../../components/publisher/FormControl";
import Loading from "../../../components/Loading";
import { toast } from "react-toastify";
import * as Yup from 'yup';
import { useEditPlacementMutation } from "../../../services/publisher/placement";
import { useSelector } from "react-redux";

const EditPlacement = ({ isOpen, toggleModal }) => {
  const {placementDetail} = useSelector((store) => store.publisherPlacements);
  const [editPlacement, {isLoading}] = useEditPlacementMutation();

  
  const initialValues = {
    appId: placementDetail?._id ?? "",
    app_name: placementDetail?.app_name ?? "",
    website_url: placementDetail?.website_url ?? "",
  };

  const validationSchema = Yup.object().shape({
    app_name: Yup.string().required("App Name is required"),
    website_url: Yup.string()
      .url("Enter a valid URL")
      .required("Website URL is required"),
  });

  const handleEditPlacement = async (values, {setSubmitting}) => {
    setSubmitting(true);
    try {
      const response = await editPlacement(values).unwrap();
      console.log('response: ', response);
      
      toast.success('Placement added successully');
    } catch (error) {
      console.log('Error: ', error);
      toast.error('Error, While creating placement.');
    } finally {
      setSubmitting(false);
      toggleModal();
    }
  };

  if (isLoading) {
    return <Loading />
  }

  return (
    <>
      {isOpen && (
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
              <div
                className={`relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all ${
                  isOpen
                    ? "ease-out duration-300 opacity-100 translate-y-0 sm:scale-100"
                    : "ease-in duration-200 opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                } sm:my-8 sm:w-full sm:max-w-lg`}
              >
                <Formik
                  initialValues={initialValues}
                  validationSchema={validationSchema}
                  onSubmit={handleEditPlacement}
                >
                  {(isSubmitting) => {
                    return (
                      <Form>
                        <div className="bg-white">
                          <div className="flex items-center justify-between px-4 border-b">
                            <p className="text-[18px] font-semibold">
                              Edit App
                            </p>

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
                              label={"App Name"}
                              placeholder={"Enter app name"}
                              id={"app_name"}
                              name={"app_name"}
                              type={"text"}
                              classes={`rounded-md min-h-[40px]`}
                            />
                            <Field
                              component={FormControl}
                              label={"Website Url"}
                              placeholder={"Enter website url"}
                              id={"website_url"}
                              name={"website_url"}
                              type={"url"}
                              classes={`rounded-md min-h-[40px]`}
                            />
                          </div>
                        </div>
                        <div className="px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                          <button
                            type="submit"
                            className="inline-flex w-full justify-center rounded-md bg-[#ff5300] px-3 py-2 text-sm font-semibold text-white shadow-sm sm:ml-3 sm:w-auto"
                            disabled={!isSubmitting}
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
                    );
                  }}
                </Formik>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EditPlacement;
