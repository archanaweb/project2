import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import PageHeading from "../../../components/publisher/PageHeading";
import { usePlacementPostbackSettingMutation } from "../../../services/publisher/placement";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "react-toastify";
import Loading from "../../../components/Loading";
import { setPlacementDetail } from "../../../features/publisher/placements";

// Validation schema using Yup
const validationSchema = Yup.object().shape({
  postback_url: Yup.string()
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
  ip: Yup.boolean(),
});

const PostbackPlacement = () => {
  const [placementPostbackSetting, {isLoading}] = usePlacementPostbackSettingMutation();
  const {placementDetail} = useSelector((store) => store.publisherPlacements);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  console.log('placementDetail: ', placementDetail);
  // return false;

  useEffect(() => {
    if(!placementDetail?._id){
      navigate('/placements');
    }
  }, [isLoading]);

  const initialValues = {
    appId: placementDetail?._id ?? '', 
    postback_url : placementDetail?.postback_url ?? "", 
    ip: placementDetail?.ip === 1 ? true : false
  };

  // Handle form submission
  const handleSubmit = async (values) => {
    try {
      const response = await placementPostbackSetting(values).unwrap();
      console.log("response: ", response);
      toast.success(response?.message);
      dispatch(setPlacementDetail(response.data.data));
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(error.message);
    }
  };

  const handleRemovePostback = async () => {
    try {
      var values = {};
      values.appId = placementDetail._id;
      values.postback_url = placementDetail.postback_url;
      values.removePostback = 'removePB';
      const response = await placementPostbackSetting(values).unwrap();
      console.log("response: ", response);
      toast.success(response?.message);
      dispatch(setPlacementDetail(response.data.data));
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(error.message);
    }
  };

  if(isLoading){
    return <Loading />
  }

  return (
    <div>
      <PageHeading headingText={"Postback"} />
      <p className="text-sm">
        Add your postback URL to receive notifications on your server every time
        your account receives a conversion. This is necessary for you to be able
        to provide your users with rewards.
      </p>

      <div className="mt-6">
        {/* Formik Form */}
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize={true}
        >
          {({ values }) => (
            <Form>
              <div className="flex flex-col">
                <p className="text-[15px] font-semibold mb-2">Postback URL</p>
                <div className="flex items-center flex-wrap gap-4 w-full">
                  {/* Postback URL Field */}
                  <Field
                    type="url"
                    name="postback_url"
                    placeholder="https://example.com/postback/opinionuniverse/?userid=[SID]"
                    className="text-[15px] h-[35px] w-full md:w-3/4 border border-[#A7A7A7] rounded-md px-3"
                  />

                  {/* IP Checkbox */}
                  <div className="flex items-center gap-2">
                    <Field
                      type="checkbox"
                      name="ip"
                      id="ip"
                      className="rounded-md"
                    />
                    <label htmlFor="ip" className="text-[14px] font-normal">
                      154.56.36.201
                    </label>
                  </div>
                </div>
                <ErrorMessage
                  name="postback_url"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div className="flex items-center justify-between flex-wrap">
                <p className="text-[14px] font-normal my-4">
                  We expect a response body from your server of "1" for a
                  successful postback.
                </p>
                {
                  values.postback_url && (
                    <button type="button" className="px-2 bg-gray-300 text-sm font-semibold hover:text-[#fe5300]" onClick={handleRemovePostback}>Remove Postback</button>
                  )
                }
              </div>

              <p className="text-[14px] font-semibold">
                You can use the following macros to add sub data into your
                Postback URL:
              </p>

              <div className="mt-4 md:mt-12">
                <p className="text-[14px] font-normal text-[#ff5300]">
                  <strong>[app_id]* -</strong> The sid (Your unique user id) passed
                  to us in the offer URL. (For e.g. CoolUser123)
                </p>
                <p className="text-[14px] font-normal text-[#ff5300]">
                  <strong>[SID]* -</strong> The sid (Your unique user id) passed
                  to us in the offer URL. (For e.g. CoolUser123)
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
                  should receive as a reward.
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
                  <strong>[eventname] -</strong> Name of Event that related to a
                  specific offer.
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
                <p className="text-[14px] font-normal mt-6 text-[#ff5300]">
                  <strong>[Example] -</strong> https://test.com/yourpostbackfilename?sub_id=[SID]&status=[STATUS]&payout=[PAYOUT]&TransactionID=[TransactionID]&IP=[IP]&eventid=[eventid]&eventname=[eventname]&app_id=ID_666aaea5254cd1.79214671
                </p>
              </div>

              <div className="max-w-[700px] mx-auto mt-12">
                <button
                  type="button"
                  className="mt-3 md:mt-8 h-[35px] md:h-[45px] flex items-center justify-center border-2 border-[#FF5300] bg-white hover:bg-[#FF5300] shadow-[3px_2px_8px_0px_#FFFFFFCC] hover:shadow-[-3px_2px_5px_0px_#FF641A33] w-full text-[#FF5300] hover:text-white text-[15px] font-medium rounded-full"
                >
                  Test Postback
                </button>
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
                >
                  Save
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default PostbackPlacement;
