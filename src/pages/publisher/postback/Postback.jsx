import { ErrorMessage, Field, Form, Formik } from "formik";
import PageHeading from "../../../components/publisher/PageHeading";
import * as Yup from "yup";
import { useCreatePostbackMutation } from "../../../services/publisher/postback";
import { toast } from "react-toastify";
import Loading from "../../../components/Loading";
import { useState } from "react";
import TestPostbackModal from "./TestPostbackModal";

const Postback = () => {
  const [createPostback, { isLoading }] = useCreatePostbackMutation();

  const [isTestModal, setIsTestModal] = useState(false);

  const initialValues = {
    url: "",
    check_ip: 0,
  };

  const toggleModal = () => {
    setIsTestModal(!isTestModal);
  }

  const validationSchema = Yup.object().shape({
    url: Yup.string()
      .required("Website URL is required")
      .test("is-valid-url", "Enter a valid URL", (value) => {
        // Custom regex to allow square brackets in URLs
        const urlPattern =
          /^(https?:\/\/)?[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+(\/[^\s]*)?$/;
        return (
          urlPattern.test(value) ||
          /^[\[\]]/.test(value) ||
          Yup.string().url().isValidSync(value)
        );
      }),
  });

  const handleCreatePostback = async (values, { setSubmitting }) => {
    // console.log('values: ', values);
    setSubmitting(true);
    try {
      const response = await createPostback(values).unwrap();
      console.log("response: ", response);
      toast.success("Postback added successfully.");
    } catch (error) {
      console.log("Error: ", error);
      toast.error("Error, while adding postback.");
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 pb-8 mb-12">
      <PageHeading headingText={"Postback Settings"} />

      <h3 className="text-red-600 font-medium">DO NOT SET POSTBACK IN UNIVERSAL POSTBACK SECTION IF YOU ARE USING OUR IFRAME.</h3>

      <p className="text-[15px] font-normal mt-3">
        Add your postback URL to receive notifications on your server every time
        your account recieves a conversion. This is necessary for you to be able
        to provide your users with rewards.
      </p>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleCreatePostback}
      >
        {(isSubmitting, values, errors) => {
          console.log("values: ", values);
          console.log("errors: ", errors);

          return (
            <Form>
              <div className="mt-6">
                <div className="flex flex-col">
                  <p className="text-[15px] font-semibold mb-2">Postback URL</p>
                  <div className="flex items-start flex-wrap gap-4 w-full">
                    <div className="w-full md:w-3/4">
                      <Field
                        type="url"
                        placeholder="https://example.com/postback/opinionuniverse/?userid=[SID]"
                        className="text-[15px] h-[35px] w-full  border border-[#A7A7A7] rounded-md px-3 font-normal"
                        name="url"
                      />

                      <ErrorMessage
                        name="url"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Field
                        type="checkbox"
                        className="rounded-md"
                        name="check_ip"
                        id="check_ip"
                        value="1"
                      />
                      <label
                        htmlFor="check_ip"
                        className="text-[14px] font-normal"
                      >
                        147.79.123.200
                      </label>
                    </div>
                  </div>
                </div>
                <p className="text-[14px] font-normal my-4">
                  We expect a response body from your server of "1" for a
                  successful postback.
                </p>
                <p className="text-[14px] font-semibold">
                  You can use the following macros to add sub data into your
                  Postback URL:
                </p>

                <div className="mt-4 md:mt-12">
                  <p className="text-[14px] font-normal text-orange-400">
                    <strong >[SID]* -</strong> The sid (Your unique user id)
                    passed to us in the offer URL. ( For e.g. CoolUser123 )
                  </p>
                  <p className="text-[14px] font-normal">
                    <strong>[OFFERID] -</strong> The ID of the offer that user
                    completed. ( For e.g. 5200 )
                  </p>
                  <p className="text-[14px] font-normal">
                    <strong>[STATUS] -</strong> The Status of the current
                    conversion. ( 1 = Completed, 2 = Reversal )
                  </p>
                  <p className="text-[14px] font-normal">
                    <strong>[PAYOUT] -</strong> The amount of currency the user
                    should recieve as a reward.
                  </p>
                  <p className="text-[14px] font-normal">
                    <strong>[SID2] -</strong> The value you passed to us in the
                    offer URL as sid2.
                  </p>
                  <p className="text-[14px] font-normal">
                    <strong>[SID3] -</strong> The value you passed to us in the
                    offer URL as sid3.
                  </p>
                  <p className="text-[14px] font-normal">
                    <strong>[SID4] -</strong> The value you passed to us in the
                    offer URL as sid4.
                  </p>
                  <p className="text-[14px] font-normal">
                    <strong>[SID5] -</strong> The value you passed to us in the
                    offer URL as sid5.
                  </p>
                  <p className="text-[14px] font-normal">
                    <strong>[eventid] -</strong> ID of Event that related to a
                    specific offer.
                  </p>
                  <p className="text-[14px] font-normal">
                    <strong>[eventname] -</strong> Name of Event that related to
                    a specific offer.
                  </p>
                  <p className="text-[14px] font-normal">
                    <strong>[offername] -</strong> Name of Offer that related to a specific offer.
                  </p>
                  <p className="text-[14px] font-normal">
                    <strong>[IP] -</strong> The user's IP.
                  </p>
                  <p className="text-[14px] font-normal">
                    <strong>[TransactionID] -</strong> The transactionID of this
                    conversion in our database.
                  </p>
                  <p className="text-[14px] font-normal">
                    <strong>[HASH] -</strong> The SHA256 hash of this postback.
                  </p>
                  <p className="text-[14px] font-normal text-red-600">
                    <strong>[Example] -</strong>  - https://test.com/yourpostbackfilename?sub_id=[SID]&status=[STATUS]&payout=[PAYOUT]&TransactionID=[TransactionID]&IP=[IP]&eventid=[eventid]&eventname=[eventname]
                  </p>
                </div>

                <div className="max-w-[700px] mx-auto mt-12">
                  <button
                    type="submit"
                    className="h-[35px] md:h-[45px] flex items-center justify-center bg-[#FF5300] shadow-[3px_2px_8px_0px_#FFFFFFCC] hover:shadow-[-3px_2px_5px_0px_#FF641A33] w-full text-white text-[15px] font-medium rounded-full"
                    disabled={!isSubmitting}
                  >
                    Save
                  </button>

                  <button
                    type="button"
                    className="mt-3 md:mt-8 h-[35px] md:h-[45px] flex items-center justify-center border-2 border-[#FF5300] bg-white hover:bg-[#FF5300] shadow-[3px_2px_8px_0px_#FFFFFFCC] hover:shadow-[-3px_2px_5px_0px_#FF641A33] w-full text-[#FF5300] hover:text-white text-[15px] font-medium rounded-full"
                    onClick={toggleModal}
                  >
                    Test Postback
                  </button>
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>

      {/* Test postback Modal */}

      {
        isTestModal && (
            <TestPostbackModal isTestModal={isTestModal} toggleModal={toggleModal} />
        )

      }

    </div>
  );
};




export default Postback;
