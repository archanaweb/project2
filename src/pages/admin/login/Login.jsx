import { ErrorMessage, Field, Form, Formik } from "formik";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from 'yup';
import { useLoginMutation } from "../../../services/admin/login";
import { useDispatch, useSelector } from "react-redux";
import { setAdminToken, setAdminUserData } from "../../../features/admin/user";
import { toast } from "react-toastify";

const Login = () => {
  const [isChecked, setIsChecked] = useState(false);
  const handleToggle = async () => {
    setIsChecked(!isChecked);
  };
  const {adminToken} = useSelector((store) => store.adminUserData);
  const [login, {isLoading}] = useLoginMutation();
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  useEffect(() => {
    if(adminToken){
      navigate('/admin/dashboard');
    }
  }, [])
  const initialValues = {
    email: '',
    passowrd: '',
  }

  const validationSchema = Yup.object().shape({
      admin_user: Yup.string()
        .required("Please enter an email"),
      admin_password: Yup.string()
        .required("Please enter a password"),
  });

  const handleSubmit = async(values, {setSubmitting}) => {
      setSubmitting(false);
      try {
  
        const response = await login(values).unwrap();
  
        console.log('data: ', response);
  
        dispatch(setAdminToken(response?.data.token));
        dispatch(setAdminUserData(response?.data));
  
        toast.success('User is loggedin successfully.');
  
        navigate('/admin/dashboard');
        
      } catch (error) {
        console.log('Error while login user: ', error);
        toast.error(error.data.message);
      } finally {
        setSubmitting(true);
      }
    }

  return (
    <div
      className="h-screen w-full px-3"
      style={{
        backgroundImage:
          "url('https://raw.githubusercontent.com/creativetimofficial/public-assets/master/argon-dashboard-pro/assets/img/signin-basic.jpg')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div className="bg-white shadow-[0_4px_60px_0_#eeeeee80] rounded-lg px-4 py-6 w-full max-w-md mx-auto">
        <div className="flex flex-col gap-3 items-center">
          <img
            src="https://opinionuniverse.com/new_theme_assets/assets/old/opinion_universe_logo.png"
            loading="lazy"
            alt=""
            className="w-[200px]"
          />
          <h3 className="text-xl font-semibold text-[#344767]">
            Administrator Sign in
          </h3>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => {
            return (
              <Form>
                <div className="flex flex-col mt-6 gap-4 items-start">
                  <Field
                    type="text"
                    name="admin_user"
                    placeholder="Username"
                    className="border border-gray-200 w-full h-10 rounded-md px-3 focus:outline-blue-300 text-sm"
                  />
                  <ErrorMessage
                    name="admin_user"
                    className="text-red-500 text-sm"
                    component={"p"}
                  />

                  <Field
                    type="password"
                    name="admin_password"
                    placeholder="Password"
                    className="border border-gray-200 w-full h-10 rounded-md px-3 focus:outline-blue-300 text-sm"
                  />
                  <ErrorMessage
                    name="admin_password"
                    className="text-red-500 text-sm"
                    component={"p"}
                  />

                  <label className="inline-flex items-center cursor-pointer">
                    <Field
                      type="checkbox"
                      value=""
                      name="remeber_me"
                      className="sr-only peer"
                      checked={isChecked}
                      onChange={handleToggle}
                    />
                    <div
                      className={`relative w-9 h-5 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:bg-blue-600 ${
                        isChecked ? "bg-blue-600" : "bg-gray-200"
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 start-[2px] bg-white border-gray-300 border rounded-full h-4 w-4 transition-all ${
                          isChecked ? "translate-x-full" : ""
                        }`}
                      />
                    </div>
                    <span className="ms-1 text-sm font-medium text-gray-900 ">
                      Remember Me
                    </span>
                  </label>

                  <button type="submit" disabled={isSubmitting} className="h-10 w-full rounded-md bg-blue-300 text-white transition-all hover:bg-blue-500 mt-4">Sign In</button>

                </div>
              </Form>
            )
          }} 
        </Formik>
      </div>
    </div>
  );
};

export default Login;
