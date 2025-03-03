import { ErrorMessage, Field, Form, Formik } from "formik";
import SignatureComponent from "../../../components/web/SignatureComponent ";
import NextPreviousBtns from "./NextPreviousBtns";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { useSignupStepFiveMutation } from "../../../services/publisher/signup";
import { useRef } from "react";
import { toast } from "react-toastify";
import { setPublisherRegister } from "../../../features/publisher/signup/signup-details";

const DigitalSignature = () => {
  const signaturePadRef = useRef(null);
  const [signupStepFive, { isLoading, isSuccess, isError }] =
    useSignupStepFiveMutation();
  const { userDetails } = useSelector((store) => store.publisherSignup);
  const dispatch = useDispatch();

  const initialValues = {
    email_address: userDetails.email_address ?? '',
    user_designation: "",
    signature_image: {},
  };

  const signatureValidationSchema = Yup.object().shape({
    email_address: Yup.string()
      .email("Invalid email format")
      .required("Please enter an email"),
    user_designation: Yup.string().required("Destination is required"),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    const dataURL = signaturePadRef.current.toDataURL();
    const blob = await dataURLtoBlob(dataURL);

    const formData = new FormData();
    formData.append("email_address", values.email_address);
    formData.append("user_designation", values.user_designation);
    formData.append("signature_image", blob, "signature.png");

    for (let [key, value] of formData.entries()) {
      console.log(`${key}: ${value}`);
    }

    console.log("values: ", values);

    setSubmitting(false);
    try {
      const response = await signupStepFive(formData).unwrap();
      dispatch(setPublisherRegister(true));
      toast.success(response.message);
    } catch (error) {
      toast.error(error);
      console.error("Error during signup:", error);
    } finally {
      setSubmitting(true);
    }
  };

  const dataURLtoBlob = async(dataURL) => {
    const arr = dataURL.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    
    return new Blob([u8arr], { type: mime });
  };

  return (
    <div id="section_setup" className="progress_bar active">
      <h2 className="text-[20px] font-bold my-[20px] text-center">
        Social Profiles
      </h2>
      <h3 className="text-[13px] font-normal text-[#666] mb-[20px] text-center">
        Please sign here below
      </h3>

      <Formik
        initialValues={initialValues}
        validationSchema={signatureValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, errors }) => {          
          console.log('errors: ', errors);
          
          return (
            <Form>
              <div>
                <SignatureComponent ref={signaturePadRef}/>
              </div>

              <div className="my-3">
                <label
                  htmlFor="user_designation"
                  className="text-[#777777] text-[13px] font-semibold flex"
                >
                  Designation
                </label>
                <Field
                  name="user_designation"
                  type="text"
                  id="user_designation"
                  className="web_input"
                />
                <ErrorMessage
                  name="user_designation"
                  className="text-red-500 text-sm"
                  component="p"
                />
              </div>

              <NextPreviousBtns disabled={isSubmitting}/>
            </Form>
          )
        }}
      </Formik>
    </div>
  );
};

export default DigitalSignature;
