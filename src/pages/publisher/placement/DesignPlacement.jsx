import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import UploadSVG from "../../../components/icons/UploadSVG";
import PageHeading from "../../../components/publisher/PageHeading";
import { usePlacementDesignPlacementMutation } from "../../../services/publisher/placement";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Loading from "../../../components/Loading";
import { toast } from "react-toastify";
import { setPlacementDetail } from "../../../features/publisher/placements";

const defaultCategories = ["All", "Survey", "Live Survey", "Ads"];

// Validation schema using Yup
const validationSchema = Yup.object().shape({
  primary_clr: Yup.string().nullable(),
  secondary_clr: Yup.string().nullable(),
  text_clr: Yup.string().nullable(),
  categories: Yup.array()
    .min(1, "At least one category must be selected")
    .required(),
});

const DesignPlacement = () => {
  const [placementDesignPlacement, { isLoading }] =
    usePlacementDesignPlacementMutation();
  const { placementDetail } = useSelector((store) => store.publisherPlacements);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [categories, setCategories] = useState(
    placementDetail?.categories && placementDetail.categories !== null && placementDetail.categories !== "null"
      ? placementDetail.categories.split(",")
      : []
  );
  
  const imgRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!placementDetail?._id) {
      navigate("/placements");
    }

    setCategories(placementDetail?.categories && placementDetail.categories !== null && placementDetail.categories !== "null"
      ? placementDetail.categories.split(",")
      : []);
    
  }, [isLoading]);

  // Form submit handler
  const handleSubmit = async (values) => {

    console.log('values: ', values);
    try {
      var formData = {};

      formData.logo = values.logo;
      formData.primary_clr = values.primary_clr;
      formData.secondary_clr = values.secondary_clr;
      formData.text_clr = values.text_clr;
      formData.categories = categories.join(", ");
      formData.appId = placementDetail?._id;

      const response = await placementDesignPlacement(formData).unwrap();
      console.log("response: ", response);
      toast.success(response.message);
      dispatch(setPlacementDetail(response.data.data));
    } catch (error) {
      console.log("Error: ", error);
      toast.error(error.message);
    }
  };

  const handleCategoryChange = (e, setFieldValue, values) => {
    setCategories([]);
    const { checked, value } = e.target;
    let selectedCategories = checked
    ? [...values.categories, value]
    : values.categories.filter((category) => category !== value);
    setFieldValue("categories", categories);
    setCategories(selectedCategories ?? []);
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div>
      <PageHeading headingText={"Design"} />
      <p className="text-sm">
        Customize the style and appearance of your Offer Wall integration to
        match the look of your app, game, or website.
      </p>
      <div className="grid grid-cols-1 gap-y-4 gap-x-12 my-4">
        <Formik
          initialValues={{
            logo: null,
            primary_clr: placementDetail?.primary_clr ?? "#fe5300",
            secondary_clr: placementDetail?.secondary_clr ?? "#ffe8dc",
            text_clr: placementDetail?.text_clr ?? "#000000",
            categories: categories,
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize={true}
        >
          {({ setFieldValue, values }) => {
            return (
              <Form>
                <div>
                  <p className="text-sm font-bold">Upload logo</p>
                  <small className="text-[#FF5300]">
                    Upload the logo and the size should be 200x51
                  </small>

                  <div className="flex items-center gap-3 flex-wrap my-4">
                    <label
                      htmlFor="logo"
                      className="flex items-center justify-center bg-[#FFEEE5] border-2 border-[#FF5300] h-[130px] w-[200px] rounded-md cursor-pointer"
                    >
                      <input
                        type="file"
                        className="hidden"
                        id="logo"
                        ref={fileInputRef}
                        onChange={(event) => {
                          const file = event.currentTarget.files[0];
                          if (file) {
                            setFieldValue("logo", file); // Update Formik field value
                            const objectUrl = URL.createObjectURL(file); // Create Blob URL
                            if (imgRef.current) {
                              imgRef.current.src = objectUrl; // Set the image preview
                            }

                            // Reset the file input value to allow selecting the same file again
                            fileInputRef.current.value = "";
                          }
                        }}
                      />
                      <div className="flex flex-col items-center gap-2 text-[#FF5300]">
                        <UploadSVG />
                        <p className="text-[12px] font-semibold text-[#FF5300]">
                          Upload your logo
                        </p>
                      </div>
                    </label>
                    <div className="border-2 border-gray-200 flex-[1_1_300px] max-w-[300px] h-[130px] rounded-md p-6 flex items-center justify-center">
                      <img
                        src="https://opinionuniverse.com/assets/images/publisher_logo/opinionuniverse.png"
                        alt="img-preview"
                        className="max-h-[120px]"
                        ref={imgRef}
                      />
                    </div>
                  </div>

                  <ErrorMessage
                    name="logo"
                    component="div"
                    className="text-red-500 text-sm"
                  />

                  <div>
                    <p className="text-sm font-bold">
                      Choose your preferred categories.
                    </p>
                    <div className="flex items-center flex-wrap gap-2 mt-3">
                      {defaultCategories.map((item) => {
                        const checkboxId = item
                          .toLowerCase()
                          .replace(/\s+/g, "-");
                        const isChecked = categories.some((category) =>  category.trim() == item);
                        return (
                          <div
                            key={item}
                            className="flex items-center gap-2 min-w-[150px]"
                          >
                            <input
                              type="checkbox"
                              name="categories[]"
                              id={checkboxId}
                              className="rounded-sm  text-[#fe5300]"
                              value={item}
                              checked={isChecked}
                              onChange={(e) => handleCategoryChange(e, setFieldValue, values)}
                            />
                            <label
                              htmlFor={checkboxId}
                              className="text-sm font-semibold"
                            >
                              {item}
                            </label>
                          </div>
                        );
                      })}
                    </div>
                    <ErrorMessage
                      name="categories"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div className="mt-12">
                    <p className="text-sm font-bold">
                      Customize Your Offerwall Theme Colour.
                    </p>
                    <div className="flex items-center flex-wrap gap-6 mt-3">
                      <div>
                        <div className="flex items-center gap-2 min-w-[150px]">
                          <Field
                            type="color"
                            name="primary_clr"
                            id="primary_clr"
                            className="rounded-sm h-10 w-10 border-0 outline-0 bg-none p-0"
                          />
                          <label
                            htmlFor="primary_clr"
                            className="text-sm font-semibold"
                          >
                            Primary Color
                          </label>
                        </div>
                        <small>Your in-app Primary Color.</small>
                        <ErrorMessage
                          name="primary_clr"
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>

                      <div>
                        <div className="flex items-center gap-2 min-w-[150px]">
                          <Field
                            type="color"
                            name="secondary_clr"
                            id="secondary_clr"
                            className="rounded-sm h-10 w-10 border-0 outline-0 bg-none p-0"
                          />
                          <label
                            htmlFor="secondary_clr"
                            className="text-sm font-semibold"
                          >
                            Secondary Color
                          </label>
                        </div>
                        <small>Your in-app Secondary Color.</small>
                        <ErrorMessage
                          name="secondary_clr"
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>

                      <div>
                        <div className="flex items-center gap-2 min-w-[150px]">
                          <Field
                            type="color"
                            name="text_clr"
                            id="text_clr"
                            className="rounded-sm h-10 w-10 border-0 outline-0 bg-none p-0"
                          />
                          <label
                            htmlFor="text_clr"
                            className="text-sm font-semibold"
                          >
                            Text Color
                          </label>
                        </div>
                        <small>Your in-app Text Color.</small>
                        <ErrorMessage
                          name="text_clr"
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center flex-wrap gap-3 justify-end my-6">
                    <button
                      type="button"
                      className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                      onClick={() => navigate("/placements")}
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
                </div>
              </Form>
            );
          }}
        </Formik>
      </div>
    </div>
  );
};

export default DesignPlacement;
