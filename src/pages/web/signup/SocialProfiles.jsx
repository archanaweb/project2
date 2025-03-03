import { ErrorMessage, Field, Form, Formik } from "formik";
import NextPreviousBtns from "./NextPreviousBtns";
import { useSignupStepThreeMutation } from "../../../services/publisher/signup";
import { setUserDetails } from "../../../features/publisher/signup/signup-details";
import { nextStep } from "../../../features/web/stepperSlice";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { toast } from "react-toastify";
import Loading from "../../../components/Loading";

const SocialProfiles = () => {
  const [signupStepThree, { isLoading, isSuccess, isError }] =
    useSignupStepThreeMutation();
  const { userDetails } = useSelector((store) => store.publisherSignup);
  const dispatch = useDispatch();

  const socialProfileValidationSchema = Yup.object().shape({
    website: Yup.string().url("Invalid URL").required("Website is required"),
    hearby: Yup.string().required("Instant Messenger is required"),
    promotional_methods: Yup.string().required("Promotional Method is required"),
  });

  const initialValues = {
    email_address: userDetails?.email_address,
    website: userDetails?.website ?? "",
    hearby: userDetails?.hearby ?? "",
    promotional_methods: userDetails?.promotional_methods ?? "",
    payment_cycle: userDetails?.payment_cycle ?? ""
  };

  const handleSocialProfile = async (values, { setSubmitting }) => {
    setSubmitting(false);
    try {
      const response = await signupStepThree(values).unwrap();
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
    <div id="section_social_profiles" className="progress_section">
      <h2 className="text-[20px] font-bold my-[20px] text-center">
        Social Profiles
      </h2>
      <h3 className="text-[13px] font-normal text-[#666] mb-[20px] text-center">
        Your presence on the social network
      </h3>

      <Formik
        initialValues={initialValues}
        validationSchema={socialProfileValidationSchema}
        onSubmit={handleSocialProfile}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="w-full mt-6">
              <label
                htmlFor="website"
                className="text-[#777777] text-[13px] font-semibold flex"
              >
                Website
              </label>
              <Field
                type="text"
                id="website"  // Changed to match initialValues
                name="website"  // Changed to match initialValues
                className="web_input"
              />
              <ErrorMessage
                name="website"
                className="text-red-500 text-sm"
                component="p"
              />
            </div>

            <div className="w-full mt-6">
              <label
                htmlFor="hearby"
                className="text-[#777777] text-[13px] font-semibold flex"
              >
                Instant Messenger (Skype, WhatsApp, etc)
              </label>
              <Field
                type="text"
                id="hearby"
                name="hearby"
                className="web_input"
              />
              <ErrorMessage
                name="hearby"
                className="text-red-500 text-sm"
                component="p"
              />
            </div>

            <div className="w-full mt-6">
              <label
                htmlFor="promotional_methods"  // Changed to match initialValues
                className="text-[#777777] text-[13px] font-semibold flex"
              >
                Promotional Method(s)
              </label>
              <Field
                type="text"
                id="promotional_methods"  // Changed to match initialValues
                name="promotional_methods"  // Changed to match initialValues
                className="web_input"
              />
              <ErrorMessage
                name="promotional_methods"
                className="text-red-500 text-sm"
                component="p"
              />
            </div>

            <NextPreviousBtns disabled={isSubmitting} />
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default SocialProfiles;
