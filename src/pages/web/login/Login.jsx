import { useEffect, useRef, useState } from "react";
// import ReCAPTCHA from "react-google-recaptcha";
import useMediaQuery from "../../../hooks/use-media-query";
import Loading from "../../../components/Loading";
import { toast } from "react-toastify";
import { setToken, setUserData } from "../../../features/publisher/user-detail";
import * as Yup from "yup";
import { useLoginMutation } from "../../../services/web/login";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ErrorMessage, Field, Form, Formik } from "formik";
import ResetModal from "../reset/ResetModal";

const Login = () => {
  const accountDivRef = useRef(null);
  const [accountDivHeight, setAccountDivHeight] = useState(0);

  const media1220px = useMediaQuery("(max-width: 1220px)");

  useEffect(() => {
    setAccountDivHeight(accountDivRef.current.getBoundingClientRect().height);
  }, []);

  const [login, { isLoading }] = useLoginMutation();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [resetModal, setResetModal] = useState(false);

  const initialValues = {
    email_address: "",
    password: "",
  };

  const validationSchema = Yup.object().shape({
    email_address: Yup.string()
      .email("Invalid email format")
      .required("Please enter an email"),
    password: Yup.string()
      .min(6, "Password should be at least 6 characters")
      .required("Please enter a password"),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    setSubmitting(true);
    try {
      const response = await login(values).unwrap();

      console.log("data: ", response);

      dispatch(setToken(response?.data.token));
      dispatch(setUserData(response?.data));

      toast.success("User is loggedin successfully.");

      navigate("/dashboard");
    } catch (error) {
      console.log("Error while login user: ", error);
      toast.error("Error while user login");
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPasswordModal = () => {
    setResetModal(!resetModal);
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div
      className={`px-8 max-md:px-4 lg:pt-8 max-lg:pt-8 pb-0 bg-white relative z-10 ${
        media1220px ? "h-full overflow-x-hidden" : "h-screen overflow-hidden"
      }`}
    >
      <div className="w-[307px] h-[306px] rounded-full bg-[#FF5300] blur-[100px] fixed -left-[215px] -top-[145px] -z-[1]"></div>

      <div className="fixed -top-[58%] -right-[28%] -z-[10] w-[1000px] h-[1000px] rounded-full bg-gradient-to-br from-[#FFD8C2] to-[#FF8036] hidden lg:block"></div>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => {
          return (
            <Form>
              <div className={`flex ${media1220px ? "flex-wrap" : ""} gap-12`}>
                <div
                  className={`md:px-12 flex-[1_1_500px] ${
                    media1220px ? "max-w-full" : "max-w-[700px]"
                  }`}
                >
                  <div className="max-w-80 overflow-hidden">
                    <img
                      src="./opinionuniverse.png"
                      alt="opinion_universe_logo"
                      className="w-fulll"
                    />
                  </div>

                  <div className="my-4">
                    <h3 className="text-[#4E4D4D] text-[24px] font-bold max-sm:text-center">
                      Welcome Back!
                    </h3>
                    <p className="text-[#FF5300] text-[13px] font-medium max-sm:text-center">
                      Login To Opinion Universe
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col">
                      <label
                        htmlFor="email"
                        className="text-sm text-black font-medium mb-1"
                      >
                        Email Address
                      </label>
                      <Field
                        type="email"
                        name="email_address"
                        id="email_address"
                        className="h-[50px] rounded-lg bg-[#FFD8C2] border-0 outline-none px-2 text-sm"
                      />
                      <ErrorMessage
                        name="email_address"
                        className="text-red-500 text-sm"
                        component={"p"}
                      />
                    </div>
                    <div className="flex flex-col">
                      <label
                        htmlFor="email"
                        className="text-sm text-black font-medium mb-1"
                      >
                        Password
                      </label>
                      <Field
                        type="password"
                        id="password"
                        name="password"
                        className="h-[50px] rounded-lg bg-[#FFD8C2] border-0 outline-none px-2 text-sm"
                      />
                      <ErrorMessage
                        name="password"
                        className="text-red-500 text-sm"
                        component={"p"}
                      />
                      <a
                        onClick={handleForgotPasswordModal}
                        className="text-[13px] font-extrabold text-[#5E5C5C] text-end cursor-pointer"
                      >
                        Forget password?
                      </a>
                    </div>
                  </div>

                  <div className="my-6 flex justify-center recaptchaDiv">
                    {/* <ReCAPTCHA
                                          sitekey={
                                            import.meta.env.VITE_GOOGLE_RECAPTCHA_SITE_KEY
                                          }
                                          onChange={(capValue) => {
                                            console.log("capValue: ", capValue);
                                          }}
                                        /> */}
                  </div>

                  <button
                    type="submit"
                    className="h-[50px] w-full rounded-full text-white text-[20px] font-semibold bg-gradient-to-r from-[#FF5300] from-0% via-100% to-[#FF8036] to-100% hover:drop-shadow-[0px_4px_15px_0px_#FF8036] border-1 border-[#FFF8F8]"
                    disabled={isSubmitting}
                  >
                    Log in
                  </button>
                </div>

                <div className="flex-1">
                  <div ref={accountDivRef} className="flex flex-col">
                    <div>
                      <h3 className="text-[25px] max-sm:text-[17px] max-sm:font-semibold text-[#FF5300] font-extrabold text-center">
                        Are you new to opinion universe?
                      </h3>
                      <h4 className="text-[20px] max-sm:text-sm text-[#FF5300] font-semibold text-center">
                        Create your account
                      </h4>
                    </div>

                    <div className="flex justify-center max-md:flex-wrap gap-6 my-8">
                      <button
                        type="button"
                        className="text-sm min-w-[272px] h-[50px] border border-[#000000] rounded-full font-semibold text-[#FF5300] shadow-[0px_4px_20px_0px_#FF5300] bg-white"
                      >
                        I’m a Publisher
                      </button>
                      <button
                        type="button"
                        className="text-sm min-w-[272px] h-[50px] border border-[#000000] rounded-full font-semibold bg-[#FF5300] text-[#FFFDFD] shadow-[0px_4px_20px_0px_#FFFFFF]"
                      >
                        I’m an Advertiser
                      </button>
                    </div>
                  </div>
                  <div
                    className="relative"
                    style={{ height: `calc(100vh - ${accountDivHeight}px)` }}
                  >
                    <img
                      src="./new-assets/login-girl.png"
                      alt="op_login_img"
                      className="max-w-full max-h-full object-contain absolute top-0 left-[50%] translate-x-[-50%]"
                    />
                  </div>
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="930"
        height="323"
        viewBox="0 0 930 323"
        fill="none"
        className="absolute -bottom-[50px] left-1/2 -translate-x-1/2 -z-[1]"
      >
        <g opacity="0.4" filter="url(#filter0_f_19_6)">
          <path
            d="M730 386.5C730 517.668 664.857 624 584.5 624C504.143 624 200 588.668 200 457.5C200 326.332 513.643 200 594 200C674.357 200 730 255.332 730 386.5Z"
            fill="#FF5300"
          />
        </g>
        <defs>
          <filter
            id="filter0_f_19_6"
            x="0"
            y="0"
            width="930"
            height="824"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation="100"
              result="effect1_foregroundBlur_19_6"
            />
          </filter>
        </defs>
      </svg>


      {
        resetModal && ( <ResetModal resetModal={resetModal} handleForgotPasswordModal={handleForgotPasswordModal} /> )
      }
    </div>
  );
};

export default Login;
