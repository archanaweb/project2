import { ErrorMessage, Field, Form, Formik } from "formik";
import { useSearchParams } from "react-router-dom";
import * as Yup from "yup";
import { useSendComplaintMutation } from "../../../services/web/offerwall";
import { toast } from "react-toastify";

const Complaint = () => {
  const [sendComplaint, { isLoading }] = useSendComplaintMutation();
  const [searchParams] = useSearchParams();

  const pubId = searchParams.get("pubId");
  const appId = searchParams.get("appId");
  const sid = searchParams.get("SID");

  const initialValues = {
    first_name: "",
    last_name: "",
    email: "",
    subject: "",
    message: "",
    complaint_section_type: "Reward is missing?",
    pubid: pubId ?? "",
    sid: sid ?? "",
    app_id: appId ?? "",
    complaint_file: "",
  };
  const validationSchema = Yup.object().shape({
    first_name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string()
      .required("Email is required")
      .email("Provide valid email"),
    subject: Yup.string().required("Subject is required"),
    message: Yup.string().required("Message is required"),
    complaint_section_type: Yup.string().required(
      "Complaints Type is required"
    ),
    pubid: Yup.string().required(""),
    sid: Yup.string().required("Username is required"),
    app_id: Yup.string().required("AppId is required"),
  });
  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    setSubmitting(true);
    try {
      const response = await sendComplaint(values).unwrap();
      resetForm();
      toast.success(response.message);
    } catch (error) {
      console.log("Error: ", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-[900px] mx-auto px-4 max-sm:px-2 relative">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize={true}
      >
        {({ isSubmitting, setFieldValue, errors }) => {
          console.log("errors: ", errors);
          console.log("isSubmitting: ", isSubmitting);
          return (
            <Form>
              <div className="p-8 bg-white shadow-md my-12 rounded-md">
                <h3 className="text-[30px] font-semibold text-center text-[#ff5300]">
                  Complaints Section – Your Voice, Our Action!
                </h3>
                <div className="grid grid-cols-2 max-md:grid-cols-1 gap-8 mt-12">
                  <div className="flex flex-col">
                    <label
                      htmlFor="pubid"
                      className="text-[#777777] font-montserrat text-[15px] font-semibold"
                    >
                      Publisher ID
                    </label>
                    <Field
                      type="text"
                      id="pubid"
                      name="pubid"
                      className="web_input"
                      placeholder="e.g publisherid"
                      readOnly={true}
                    />
                    <ErrorMessage
                      component={"p"}
                      name="pubid"
                      className="text-red-500 text-sm"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label
                      htmlFor="sid"
                      className="text-[#777777] font-montserrat text-[15px] font-semibold"
                    >
                      Username
                    </label>
                    <Field
                      type="text"
                      id="sid"
                      name="sid"
                      className="web_input"
                      placeholder="Type your username"
                      readOnly={true}
                    />
                    <ErrorMessage
                      component={"p"}
                      name="sid"
                      className="text-red-500 text-sm"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label
                      htmlFor="app_id"
                      className="text-[#777777] font-montserrat text-[15px] font-semibold"
                    >
                      App ID
                    </label>
                    <Field
                      type="text"
                      id="app_id"
                      name="app_id"
                      className="web_input"
                      placeholder="e.g ID_682058ef5779fd6a7a5f2dd4ccf05298"
                      readOnly={true}
                    />
                    <ErrorMessage
                      component={"p"}
                      name="app_id"
                      className="text-red-500 text-sm"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label
                      htmlFor="app_id"
                      className="text-[#777777] font-montserrat text-[15px] font-semibold"
                    >
                      Purpose of Contact
                    </label>
                    <Field
                      as={"select"}
                      type="email"
                      id="app_id"
                      name="app_id"
                      className="web_input"
                    >
                      <option value="Reward is missing?">
                        Reward is missing?
                      </option>
                      <option value="Wrong Reward received?">
                        Wrong Reward received?
                      </option>
                      <option value="Why my Reward isn`t arrived after 48 hrs?">
                        Why my Reward isn`t arrived after 48 hrs?
                      </option>
                      <option value="Other technical issues?">
                        Other technical issues?
                      </option>
                    </Field>
                    <ErrorMessage
                      component={"p"}
                      name="app_id"
                      className="text-red-500 text-sm"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label
                      htmlFor="first_name"
                      className="text-[#777777] font-montserrat text-[15px] font-semibold"
                    >
                      First Name
                    </label>
                    <Field
                      type="text"
                      id="first_name"
                      name="first_name"
                      className="web_input"
                      placeholder="e.g John"
                    />
                    <ErrorMessage
                      component={"p"}
                      name="first_name"
                      className="text-red-500 text-sm"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label
                      htmlFor="last_name"
                      className="text-[#777777] font-montserrat text-[15px] font-semibold"
                    >
                      Last Name
                    </label>
                    <Field
                      type="text"
                      id="last_name"
                      name="last_name"
                      className="web_input"
                      placeholder="e.g Doe"
                    />
                    <ErrorMessage
                      component={"p"}
                      name="last_name"
                      className="text-red-500 text-sm"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label
                      htmlFor="email"
                      className="text-[#777777] font-montserrat text-[15px] font-semibold"
                    >
                      Email
                    </label>
                    <Field
                      type="email"
                      id="email"
                      name="email"
                      className="web_input"
                      placeholder="e.g example@gmail.com"
                    />
                    <ErrorMessage
                      component={"p"}
                      name="email"
                      className="text-red-500 text-sm"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label
                      htmlFor="subject"
                      className="text-[#777777] font-montserrat text-[15px] font-semibold"
                    >
                      Subject
                    </label>
                    <Field
                      type="text"
                      id="subject"
                      name="subject"
                      className="web_input"
                      placeholder="Subject"
                    />
                    <ErrorMessage
                      component={"p"}
                      name="subject"
                      className="text-red-500 text-sm"
                    />
                  </div>
                </div>
                <div className="flex flex-col mt-8 gap-8">
                  <div className="flex flex-col">
                    <label
                      htmlFor="message"
                      className="text-[#777777] font-montserrat text-[15px] font-semibold"
                    >
                      Comment
                    </label>
                    <Field
                      as={"textarea"}
                      id="message"
                      name="message"
                      className={`web_input`}
                      placeholder="Type your message ...."
                    ></Field>
                    <ErrorMessage
                      component={"p"}
                      name="message"
                      className="text-red-500 text-sm"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label
                      htmlFor="complaint_file"
                      className="text-[#777777] font-montserrat text-[15px] font-semibold"
                    >
                      Attachment (Please upload max 1MB attachment)
                    </label>
                    <input
                      type="file"
                      id="complaint_file"
                      name="complaint_file"
                      className="web_input"
                      placeholder="complaint_file"
                      onChange={(event) => {
                        const file = event.currentTarget.files[0];
                        console.log("Selected file: ", file);
                        setFieldValue("complaint_file", file);
                      }}
                    />
                    <ErrorMessage
                      component={"p"}
                      name="complaint_file"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-[45px] border-2 border-transparent rounded-full text-white bg-[#ff5300] border-[#ff5300] flex justify-center items-center"
                    disabled={isSubmitting}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default Complaint;
