import { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import PageHeading from "../../../components/publisher/PageHeading";
import FormControl from "../../../components/publisher/FormControl";
import FormSelect from "../../../components/publisher/FormSelect";
import { useEditCampaignMutation } from "../../../services/publisher/campaign";
import Loading from "../../../components/Loading";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const durations = [
  { id: 8, text: "8 Seconds" },
  { id: 15, text: "15 Seconds" },
  { id: 25, text: "25 Seconds" },
  { id: 30, text: "30 Seconds" },
];

// Validation schema using Yup
const validationSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  ads_url: Yup.string()
    .url("Enter a valid URL")
    .required("Ads URL is required"),
  no_of_views: Yup.number()
    .required("Number of views is required")
    .positive()
    .integer(),
  duration: Yup.string().required("Duration is required"),
});

const EditCampaign = () => {
  const {campaignDetail: campaignData} = useSelector((store) => store.publisherCampaign);
  const [editCampaign, { isLoading: isUpdating }] = useEditCampaignMutation();

  const [amountInDollar, setAmountInDollar] = useState(0.005);

  const navigate = useNavigate();
  if(!campaignData._id){
    navigate('/campaigns');
  }

  console.log('campaignData: ', campaignData);

  useEffect(() => {
    if (campaignData) {
      const duration = parseInt(campaignData.duration);
      switch (duration) {
        case 8:
          setAmountInDollar(0.005);
          break;
        case 15:
          setAmountInDollar(0.007);
          break;
        case 25:
          setAmountInDollar(0.009);
          break;
        case 30:
          setAmountInDollar(0.012);
          break;
        default:
          setAmountInDollar(0);
      }
    }
  }, [campaignData]);

  if (isUpdating) {
    return <Loading />;
  }

  const initialValues = {
    title: campaignData?.title || "",
    description: campaignData?.description || "",
    ads_url: campaignData?.ads_url || "",
    image_url: campaignData?.image_url || "",
    image: null,
    no_of_views: campaignData?.no_of_views || "",
    duration: campaignData?.duration || 8,
  };

  const handleSubmit = async (values) => {
    // Use FormData for file uploads
    const formData = new FormData();

    // Append other form values to the FormData object
    formData.append("campaignId", campaignData._id);
    formData.append("title", values.title);
    formData.append("description", values.description);
    formData.append("ads_url", values.ads_url);
    formData.append("no_of_views", values.no_of_views);
    formData.append("duration", values.duration);

    // Handle image or image_url
    if (values.image) {
      formData.append("image", values.image); // Append file
    } else if (values.image_url) {
      formData.append("image_url", values.image_url); // Append URL
    }

    try {
      const response = await editCampaign(formData).unwrap();
      console.log("response: ", response);
      toast.success(response.message);
      navigate('/campaigns');
    } catch (error) {
      console.log("Error: ", error);
      toast.error(error.message);
    }
  };

  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      <div className="pb-3 border-b">
        <PageHeading headingText={"Edit Campaign"} />
      </div>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize={true} 
      >
        {({ setFieldValue, values }) => (
          <Form className="grid grid-cols-1 gap-y-4 gap-x-12 max-w-[700px] mx-auto mt-4">
            <Field
              component={FormControl}
              label="Title"
              name="title"
              type="text"
              placeholder="Enter title"
            />
            <Field
              component={FormControl}
              label="Description"
              name="description"
              type="text"
              placeholder="Enter description"
            />
            <Field
              component={FormControl}
              label="Ads URL"
              name="ads_url"
              type="url"
              placeholder="Enter ads URL"
            />
            <Field
              component={FormControl}
              label="Image URL"
              name="image_url"
              type="url"
              placeholder="Enter image URL"
              disabled={values.image} 
            />
            <div className="mb-4">
              <label htmlFor="image">Upload Image</label>
              <input
                id="image"
                name="image"
                type="file"
                placeholder="Pick an image"
                disabled={values.image_url}
                className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300] pt-1"
                onChange={(event) => {
                  const file = event.currentTarget.files[0];
                  console.log("Selected file: ", file);
                  setFieldValue("image", file);
                }}
              />
              <ErrorMessage
                name={"image"}
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
            <Field
              component={FormControl}
              label="No of Views"
              name="no_of_views"
              type="number"
              placeholder="Enter number of views"
            />
            <Field
              component={FormSelect}
              label="Duration"
              name="duration"
              id="duration"
              options={durations}
              onChange={(e) => {
                const selectedDuration = e.target.value;
                setFieldValue("duration", selectedDuration);
                let amount = 0; // Default amount

                switch (selectedDuration) {
                  case "8":
                    amount = 0.005;
                    break;
                  case "15":
                    amount = 0.007;
                    break;
                  case "25":
                    amount = 0.009;
                    break;
                  case "30":
                    amount = 0.012;
                    break;
                  default:
                    amount = 0;
                }

                setAmountInDollar(amount);
              }}
            />

            {/* Amount calculation display */}
            <div className="border-2 border-[#FF5300] bg-[#FFF3EC] p-4 rounded-[4px] flex items-center justify-between flex-wrap gap-3 mt-3">
              <div className="flex flex-col items-center text-sm font-medium">
                <p>Amount in Dollar</p>
                <span>${amountInDollar}</span>
              </div>
              <span className="text-[24px] font-bold">X</span>
              <div className="flex flex-col items-center text-sm font-medium">
                <p>No of Views</p>
                <span>{values.no_of_views || 0}</span>
              </div>
              <span className="text-[24px] font-bold">=</span>
              <div className="flex flex-col items-center text-sm font-medium">
                <p>Total Amount in Dollar</p>
                <span>${((values.no_of_views || 0) * amountInDollar).toFixed(3)}</span>
              </div>
            </div>

            <div className="flex items-center justify-center mt-8 mb-14">
              <button
                type="submit"
                className="max-w-[700px] bg-[#ff5300] text-[15px] font-medium text-white w-full h-[45px] rounded-full"
              >
                Update
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default EditCampaign;
