import { ErrorMessage, Field, Form, Formik } from 'formik';
import CloseSVG from '../../../components/icons/CloseSVG';
import * as Yup from 'yup';
import { toast } from 'react-toastify';

const ResetModal = ({handleForgotPasswordModal}) => {
  return (
    <div className="fixed top-0 left-0 backdrop-sepia-0 bg-white/50 backdrop-blur h-full w-full offerwall_modal_scroll z-[9999]">
      <div className="m-[1.5rem_auto] max-w-md bg-white border border-[#D2D2D266] shadow-[0_4px_9px_0_#0000000F] rounded-[10px] p-6 relative max-sm:m-[1.5rem_10px] max-sm:max-w-full max-sm:px-3">
        <button
          type="button"
          className="absolute right-4 top-4 bg-[#E5E5E5] border-none outline-none min-w-[30px] min-h-[30px] rounded-full flex items-center justify-center"
          onClick={handleForgotPasswordModal}
        >
          <CloseSVG classes={"size-4"} />
        </button>

        <Formik
            initialValues={{
                email: ''
            }}
            validationSchema={Yup.object().shape({
                email: Yup.string().email('Provide valid email.').required('Email is required.')
            })}
            onSubmit={async(values, {setSubmitting}) => {
                try {
                    console.log('values: ', values);
                    
                    // const response = await ;
                } catch (error) {
                    console.log('Error: ', error.message);
                    toast.error(error.message);
                }
            }}
        >
            {({isSubmitting }) => {
                return (
                    <Form>
                        <div className="mt-12 flex flex-col">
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
                            placeholder="Type your username"
                            />
                            <ErrorMessage
                            name="email"
                            className="text-red-500 text-sm"
                            component={"p"}
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-[100px] mt-6 h-[45px] border-2 border-transparent rounded-full text-white bg-[#ff5300] border-[#ff5300] flex justify-center items-center"
                            disabled={isSubmitting}
                        >
                            Reset
                        </button>
                    </Form>
                )
            }}

        </Formik>


      </div>
    </div>
  )
}

export default ResetModal