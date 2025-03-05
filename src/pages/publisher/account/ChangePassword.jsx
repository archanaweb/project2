
import { Field, Form, Formik } from 'formik';
import FormControl from '../../../components/publisher/FormControl';
import * as Yup from "yup";
import { toast } from 'react-toastify';
import { useUpdatePasswordMutation } from '../../../services/publisher/account-setting';


const ChangePassword = () => {
  const [updatePassword, { isLoading, isSuccess, isError }] = useUpdatePasswordMutation();

  const initialValues = {
    password: '',
    new_password: '',
    password_confirm: '',
  }

  const validationSchema = Yup.object().shape({
    password: Yup.string()
      .required("Please enter a password"),
    new_password: Yup.string()
      .min(6, "Password should be at least 6 characters")
      .required("Please enter a password"),
    password_confirm: Yup.string()
      .oneOf([Yup.ref("new_password"), null], "Passwords must match")
      .required("Please confirm your password"),
  });

  const handleChangePassword = async (values, {setSubmitting}) => {
    setSubmitting(false);
    try {
      const response = await updatePassword(values).unwrap();
      console.log('response: ', response);
      
      toast.success(response.message);
    } catch (error) {
      toast.error('Error, while changing password.');
      console.error("Error:", error);
    } finally {
      setSubmitting(true);
    }
  }
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleChangePassword}
    >
      {({isSubmitting}) => {
        return (
          <Form>
            <div className="grid grid-cols-1 gap-y-4 gap-x-12 max-w-[700px] mx-auto">
                <Field component={FormControl} label={'Current Password'} placeholder={''} id={'password'} name={'password'} type={'text'} />
                <Field component={FormControl} label={'New Password'} placeholder={''} id={'new_password'} name={'new_password'} type={'text'} />
                <Field component={FormControl} label={'Confirm New Password'} placeholder={''} id={'password_confirm'} name={'password_confirm'} type={'text'} />
            </div>
            <div className="flex items-center justify-center mt-8 mb-14">
            <button
              type="submit"
              className="max-w-[700px] bg-[#ff5300] text-[15px] font-medium text-white w-full h-[45px] rounded-full"
              disabled={isSubmitting}
            >
              Update
            </button>
          </div>
          </Form>
        )
      }}
    </Formik>
  )
}

export default ChangePassword