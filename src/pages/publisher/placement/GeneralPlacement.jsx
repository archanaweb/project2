import { useEffect } from "react";
import Prism from "prismjs";
import "prismjs/themes/prism.css"; 
import CopySVG from "../../../components/icons/CopySVG";
import PageHeading from "../../../components/publisher/PageHeading";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { usePlacementGeneralSettingMutation } from "../../../services/publisher/placement";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

// Define validation schema
const validationSchema = Yup.object().shape({
  website_name: Yup.string().required("Website name is required"),
  unique_id: Yup.string().required("Unique ID is required"),
  website_url: Yup.string()
    .url("Invalid URL")
    .required("Website URL is required"),
});

const GeneralPlacement = () => {
  const [placementGeneralSetting, {isLoading}] = usePlacementGeneralSettingMutation();
  const {placementDetail} = useSelector((store) => store.publisherPlacements);

  const navigate = useNavigate();

  useEffect(() => {
    if(!placementDetail._id){
      navigate('/placements');
    }
  }, [])

  // Initial form values
  const initialValues = {
    appId: placementDetail?._id,
    website_name: placementDetail?.app_name ?? "",
    unique_id: placementDetail?.unique_id ?? "",
    website_url: placementDetail?.website_url ?? "https://opinionuniverse.com/",
  };

  // Handle form submission
  const handleSubmit = async (values) => {
    try {
      var formData = {};
      if(values.appId && values.website_url){
        formData.appId = values.appId;
        formData.website_url = values.website_url;
      }

      const response = await placementGeneralSetting(formData).unwrap();
      console.log("response", response);
      toast.success(response.message);
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.success(error.message);
    }
  };

  // Highlight code with Prism after component mounts
  useEffect(() => {
    Prism.highlightAll();
  }, []);

  // Copy code to clipboard function
  const copyToClipboard = () => {
    const iframeCode = `
<iframe title="OpinionUniverse Offer Wall" allow="clipboard-write" src="https://opinionuniverse.com/offerwall.php?pubid=64&sid=[USER_ID]&app_id=ID_6644caf9829dc4.83807460&apikey=[apikey]" width="900px" height="1000px" style="border:0; padding:0; scrolling="auto" margin:0;" frameborder="0"></iframe>
<a href="https://opinionuniverse.com/offerwall.php?pubid=64&sid=[USER_ID]&app_id=ID_6644caf9829dc4.83807460&apikey=[apikey]" target="_blank">iFrames are required to see this page. Please click here!</a>`;
    navigator.clipboard.writeText(iframeCode).then(() => {
      toast.success("Code copied to clipboard!");
    });
  };

  return (
    <div>
      <PageHeading headingText={"General"} />
      <p className="text-sm">Tell us about your app.</p>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {() => (
          <Form className="grid grid-cols-1 gap-y-4 gap-x-12 my-4">
            <div className="">
              <label htmlFor={"website_name"} className="text-[14px] font-bold">
                Website Name
              </label>
              <Field
                type="text"
                id="website_name"
                name="website_name"
                disabled
                className="mt-1 border border-[#E1E1E1] w-full h-[35px] px-4 text-sm focus:outline-[#ff5300] rounded-md min-h-[40px]"
              />
              <ErrorMessage
                name="website_name"
                component="div"
                className="text-red-500 text-xs"
              />
            </div>

            <div className="">
              <label htmlFor={"unique_id"} className="text-[14px] font-bold">
                Unique App Id
              </label>
              <Field
                type="text"
                id="unique_id"
                name="unique_id"
                disabled
                className="mt-1 border border-[#E1E1E1] w-full h-[35px] px-4 text-sm focus:outline-[#ff5300] rounded-md min-h-[40px]"
              />
              <ErrorMessage
                name="unique_id"
                component="div"
                className="text-red-500 text-xs"
              />
            </div>

            <div className="">
              <label htmlFor={"website_url"} className="text-[14px] font-bold">
                Website URL
              </label>
              <Field
                type="url"
                id="website_url"
                name="website_url"
                className="mt-1 border border-[#E1E1E1] w-full h-[35px] px-4 text-sm focus:outline-[#ff5300] rounded-md min-h-[40px]"
              />
              <ErrorMessage
                name="website_url"
                component="div"
                className="text-red-500 text-xs"
              />
            </div>

            <div>
              <p className="text-sm font-bold">Integration Iframe</p>

              <div className="bg-gray-100 py-2 px-4 rounded-md">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold">HTML</span>
                  <span
                    className="p-2 rounded-full hover:bg-gray-300 cursor-pointer"
                    onClick={copyToClipboard}
                  >
                    <CopySVG />
                  </span>
                </div>

                <div>
                  <pre className="language-html">
                    <code>
                      {`
<iframe title="OpinionUniverse Offer Wall" allow="clipboard-write" src="https://opinionuniverse.com/offerwall.php?pubid=64&sid=[USER_ID]&app_id=ID_6644caf9829dc4.83807460&apikey=[apikey]" width="900px" height="1000px" style="border:0; padding:0; scrolling="auto" margin:0;" frameborder="0"></iframe>
<a href="https://opinionuniverse.com/offerwall.php?pubid=64&sid=[USER_ID]&app_id=ID_6644caf9829dc4.83807460&apikey=[apikey]" target="_blank">iFrames are required to see this page. Please click here!</a>
                      `}
                    </code>
                  </pre>
                </div>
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

export default GeneralPlacement;
