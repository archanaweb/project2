import { ErrorMessage, Field, Form, Formik } from "formik";
// import ReCAPTCHA from "react-google-recaptcha";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as Yup from 'yup';
import Loading from "../../components/Loading";
import { useLoginMutation } from "../../services/web/login";
import { useDispatch } from "react-redux";
import { setToken, setUserData } from "../../features/publisher/user-detail";
import { useState } from "react";
import ResetModal from "./reset/ResetModal";

const Login = () => {
  const [login, {isLoading}] = useLoginMutation();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [resetModal, setResetModal] = useState(false);

  const initialValues = {
    email_address: '',
    password: ''
  }

  const validationSchema = Yup.object().shape({
    email_address: Yup.string()
      .email("Invalid email format")
      .required("Please enter an email"),
    password: Yup.string()
      .min(6, "Password should be at least 6 characters")
      .required("Please enter a password"),
  });

  const handleSubmit = async(values, {setSubmitting}) => {
    setSubmitting(false);
    try {

      const response = await login(values).unwrap();

      console.log('data: ', response);

      dispatch(setToken(response?.data.token));
      dispatch(setUserData(response?.data));

      toast.success('User is loggedin successfully.');

      navigate('/dashboard');
      
    } catch (error) {
      console.log('Error while login user: ', error);
      toast.error('Error while user login');
    } finally {
      setSubmitting(true);
    }
  }

  const handleForgotPasswordModal = () => {
    setResetModal(!resetModal);
  }

  if(isLoading){
    return <Loading />
  }

  return (
    <section>
      <div className="relative overflow-hidden w-[min(1440px,90%)] h-[min(780px,100%)] shadow-[0_0_64px_rgba(255,83,0,0.5)] bg-grad">
        <div
          className="backdrop-blur-[48px] absolute inset-0 z-10"
          style={{ backgroundColor: "#FFFFFF40" }}
        ></div>
        <div className="absolute bg-[#FF5300] h-[110px] w-[110px] border border-transparent rounded-full z-[1px]"></div>
        <div className="flex w-full h-full justify-between z-10 sticky top-0">
          <div className="flex-1 p-4 md:p-12">
            <div className="flex flex-col h-full gap-12 w-full">
              <div className="">
                <a href="/">
                  <img
                    src="https://opinionuniverse.com/s_assets/img/opinionuniverse_logo.png"
                    alt="CPATrackMedia"
                    className="h-[60px] max-w-full"
                  />
                </a>
              </div>

              <div
                className="h-[580px] overflow-y-auto overflow-x-hidden"
                style={{ scrollbarWidth: "none" }}
              >
                <div className="overflow-hidden">
                  <h2 className="text-xl font-bold">
                    Welcome to Opinion Universe
                  </h2>
                  <p className="mt-4">Signin to your account</p>

                  <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                  >
                    {({ isSubmitting }) => {
                      return (
                        <Form>
                          <div
                            className="h-full w-full overflow-hidden"
                          >
                            <input type="hidden" name="login" value="1" />
                            <div className="mt-12 flex flex-col">
                              <label
                                htmlFor="email_address"
                                className="text-[#777777] font-montserrat text-[15px] font-semibold"
                              >
                                Username
                              </label>
                              <Field
                                type="email"
                                id="email_address"
                                name="email_address"
                                className="web_input"
                                placeholder="Type your username"
                              />
                              <ErrorMessage
                                name="email_address"
                                className="text-red-500 text-sm"
                                component={"p"}
                              />
                            </div>
                            <div className="mt-6 flex flex-col">
                              <label
                                htmlFor="password"
                                className="text-[#777777] font-montserrat text-[15px] font-semibold"
                              >
                                Password
                              </label>
                              <Field
                                type="password"
                                id="password"
                                name="password"
                                className="web_input"
                                placeholder="Type your password"
                              />
                              <ErrorMessage
                                name="password"
                                className="text-red-500 text-sm"
                                component={"p"}
                              />
                            </div>
                            <div className="flex justify-between md:items-center items-start md:flex-row flex-col mt-6">
                              <div className="flex items-center m-0 p-0 gap-2 w-full">
                                <input type="checkbox" />
                                <p className="text-[#A5A5A5] font-montserrat text-[15px] font-medium">
                                  Keep me signed in
                                </p>
                              </div>
                              <div className="text-[#A5A5A5] font-montserrat text-[15px] font-medium text-right w-full">
                                <p>
                                  Forgot Password?{" "}
                                  <button type="button"
                                    onClick={handleForgotPasswordModal}
                                    className="font-semibold text-primary text-orange-500 hover:text-orange-400 transition-one"
                                  >
                                    Reset
                                  </button>
                                </p>
                              </div>
                            </div>
                            <div className="mt-6 flex justify-center recaptchaDiv">
                              {/* <ReCAPTCHA
                                sitekey={
                                  import.meta.env.VITE_GOOGLE_RECAPTCHA_SITE_KEY
                                }
                                onChange={(capValue) => {
                                  console.log("capValue: ", capValue);
                                }}
                              /> */}
                            </div>
                            <div className="mt-4">
                              <button
                                type="submit"
                                className="w-full h-[45px] border-2 border-transparent rounded-full text-white bg-[#ff5300] border-[#ff5300] flex justify-center items-center"
                                disabled={isSubmitting}
                              >
                                LOGIN
                              </button>
                            </div>
                          </div>
                        </Form>
                      );
                    }}
                  </Formik>

                  <div className="mt-6 text-center text-light">
                    <p>
                      {" "}
                      Don't have an account?{" "}
                      <Link
                        to={'/signup'}
                        className="font-bold text-primary text-orange-500 hover:text-orange-400 transition-one"
                      >
                        Signup
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="max-w-fit max-lg:hidden">
            <img
              src="https://opinionuniverse.com//templates/opinion/opinion_images/loginImg.png"
              className="h-full"
            />
          </div>
        </div>
      </div>

      {
        resetModal && ( <ResetModal resetModal={resetModal} handleForgotPasswordModal={handleForgotPasswordModal} /> )
      }
    </section>
  );
};

export default Login;
