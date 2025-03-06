import { useEffect, useState } from "react";
import FormControl from "../../../components/publisher/FormControl";
import FormSelect from "../../../components/publisher/FormSelect";
import Loading from "../../../components/Loading";
import { toast } from "react-toastify";
import { Field, Form, Formik } from "formik";
import { useUpdatePaymentDetailMutation } from "../../../services/publisher/account-setting";
import * as Yup from "yup";
import { updateObjectValue } from "../../../hooks/update-object-value";
import { useDispatch } from "react-redux";
import { setUserData } from "../../../features/publisher/user-detail";

// Define the available payment methods
const paymentMethods = [
  { id: "", text: "Select" },
  { id: "paypal", text: "PayPal" },
  { id: "wire_transfer", text: "Wire Transfer (World Wide)" },
  { id: "bank_transfer", text: "Bank Transfer (Only India)" },
];

const getPaymentMethod = (methodName) => {
  const method = paymentMethods.find(item => item.text === methodName);
  return method?.id || "";
};


// Dynamic validation schemas
const validationSchemaPaypal = Yup.object().shape({
  payment_method: Yup.string().required("Payment Method is required"),
  payment_method_details: Yup.string()
    .required("PayPal Email is required")
    .email("Invalid email format"),
  payment_cycle: Yup.string().required("Payment Cycle is required"),
});

const validationSchemaWireTransferWW = Yup.object().shape({
  payment_method_details: Yup.string().required('Account number is required'),
  pm_bank_owner: Yup.string().required('Bank Owner is required'),
  pm_bank_name: Yup.string().required('Bank name is required'),
  pm_bank_address: Yup.string().required('Bank address is required'),
  pm_wire_swift_code: Yup.string().required('Swift code is required'),
  pm_wire_iban_no: Yup.string().required('IBAN is required'),
});

const validationSchemaBankTransfer = Yup.object().shape({
  payment_method_details: Yup.string().required('Account number is required'),
  pm_bank_owner: Yup.string().required('Bank Owner is required'),
  pm_bank_name: Yup.string().required('Bank name is required'),
  pm_bank_address: Yup.string().required('Bank address is required'),
  pm_bank_ifsc: Yup.string().required('Bank IFSC is required'),
});

const PaymentInformation = () => {
  const dispatch = useDispatch();
  const [updatePaymentDetail, { isLoading }] = useUpdatePaymentDetailMutation();
  const [paymentDetails, setPaymentDetails] = useState(JSON.parse(localStorage.getItem('userData')).user ?? {});

  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    setPaymentDetails(JSON.parse(localStorage.getItem('userData')).user ?? {});        
  }, [refresh]);

  console.log('paymentDetails: ', paymentDetails);
  
  // Default initial values
  const [initialValues, setInitialValues] = useState({
    payment_method: getPaymentMethod(paymentDetails?.payment_method) ?? '',
    payment_cycle: paymentDetails?.payment_cycle ?? "",
  });

  // Default schema
  const [validationSchema, setValidationSchema] = useState(Yup.object().shape({
    payment_method: Yup.string().required("Payment Method is required"),
    payment_cycle: Yup.string().required("Payment Cycle is required"),
  }));

  // Handle payment method changes
  const handlePaymentMethodChange = (selectedMethod) => {
    switch (selectedMethod) {
      case "paypal":
        setValidationSchema(validationSchemaPaypal);
        setInitialValues((prevValues) => ({
          ...prevValues,
          payment_method: "paypal",
          payment_method_details: paymentDetails?.payment_method_details ?? "",
        }));
        break;
      case "wire_transfer":
        setValidationSchema(validationSchemaWireTransferWW);
        setInitialValues((prevValues) => ({
          ...prevValues,
          payment_method: 'wire_transfer',
          payment_method_details: paymentDetails?.payment_method_details ?? '',
          pm_bank_owner: paymentDetails?.pm_bank_owner ?? '',
          pm_bank_name: paymentDetails?.pm_bank_name ?? '',
          pm_bank_address: paymentDetails?.pm_bank_address ?? '',
          pm_wire_swift_code: paymentDetails?.pm_wire_swift_code ?? '',
          pm_wire_iban_no: paymentDetails?.pm_wire_iban_no ?? '',
        }));
        break;
      case "bank_transfer":
        setValidationSchema(validationSchemaBankTransfer);
        setInitialValues((prevValues) => ({
          ...prevValues,
          payment_method: "bank_transfer",
          payment_method_details: paymentDetails?.payment_method_details,
          pm_bank_owner: paymentDetails?.pm_bank_owner,
          pm_bank_name: paymentDetails?.pm_bank_name,
          pm_bank_address: paymentDetails?.pm_bank_address,
          pm_bank_ifsc: paymentDetails?.pm_bank_ifsc,
          payment_cycle: paymentDetails?.payment_cycle,
        }));
        break;
      default:
        setValidationSchema(Yup.object().shape({
          payment_method: Yup.string().required("Payment Method is required"),
          payment_cycle: Yup.string().required("Payment Cycle is required"),
        }));
        setInitialValues({
          payment_method: "",
          payment_cycle: "",
        });
    }
  };


  useEffect(() => {
    handlePaymentMethodChange(getPaymentMethod(paymentDetails?.payment_method));
  }, [paymentDetails])


  if (isLoading) {
    return <Loading />;
  }

  return (
    <Formik
      enableReinitialize={true}
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={async(values, {setSubmitting}) => {
        setSubmitting(true);
        try { 
          const response = await updatePaymentDetail(values).unwrap();
          const newValue = updateObjectValue(paymentDetails, 'user', response.data); 
          localStorage.setItem('userData', JSON.stringify(newValue));
          dispatch(setUserData(newValue));
          setRefresh(!refresh);
          
          toast.success("Payment details updated successfully.");
        } catch (error) {
          toast.error("Error while updating payment details.");
        } finally {
          setSubmitting(false);
        }
      }}
    >
      {({ isSubmitting, values, setFieldValue, errors }) => {
        // console.log('errors: ', errors);
        return (
        <Form>
          <div className="grid grid-cols-1 gap-y-4 gap-x-12 max-w-[700px] mx-auto">
            {/* Payment Method Select */}
            <Field
              component={FormSelect}
              label={"Payment Method"}
              id={"payment_method"}
              name={"payment_method"}
              options={paymentMethods}
              value={values.payment_method}
              onChange={(e) => {
                const selectedMethod = e.target.value;
                setFieldValue("payment_method", selectedMethod);
                handlePaymentMethodChange(selectedMethod);
              }}
            />

            {/* PayPal Fields */}
            {values.payment_method === "paypal" && (
              <>
                <Field
                  component={FormControl}
                  label={"PayPal Email"}
                  placeholder={"example@gmail.com"}
                  id={"payment_method_details"}
                  name={"payment_method_details"}
                  type={"email"}
                />
              </>
            )}

            {/* Wire Transfer Fields */}
            {values.payment_method === "wire_transfer" && (
              <>
                <Field
                  component={FormControl}
                  label={"Bank Account Number"}
                  placeholder={"IBAN / Account Number"}
                  id={"payment_method_details"}
                  name={"payment_method_details"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Account Owner Name"}
                  placeholder={"Owner Name"}
                  id={"pm_bank_owner"}
                  name={"pm_bank_owner"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Bank Name"}
                  placeholder={"Bank Name"}
                  id={"pm_bank_name"}
                  name={"pm_bank_name"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Bank Address"}
                  placeholder={"Bank Address"}
                  id={"pm_bank_address"}
                  name={"pm_bank_address"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Swift Code"}
                  placeholder={"Swift Code"}
                  id={"pm_wire_swift_code"}
                  name={"pm_wire_swift_code"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"IBAN"}
                  placeholder={"IBAN"}
                  id={"pm_wire_iban_no"}
                  name={"pm_wire_iban_no"}
                  type={"text"}
                />
              </>
            )}

            {/* Bank Transfer Fields */}
            {values.payment_method === "bank_transfer" && (
              <>
                <Field
                  component={FormControl}
                  label={"Bank Account Number"}
                  placeholder={"IBAN / Account Number"}
                  id={"payment_method_details"}
                  name={"payment_method_details"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Account Owner Name"}
                  placeholder={"Name"}
                  id={"pm_bank_owner"}
                  name={"pm_bank_owner"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Bank Name"}
                  placeholder={"Bank Name"}
                  id={"pm_bank_name"}
                  name={"pm_bank_name"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Bank Address"}
                  placeholder={"Bank Address"}
                  id={"pm_bank_address"}
                  name={"pm_bank_address"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Bank IFSC Code"}
                  placeholder={"Bank IFSC Code"}
                  id={"pm_bank_ifsc"}
                  name={"pm_bank_ifsc"}
                  type={"text"}
                />
              </>
            )}

            {/* Payment Cycle */}
            <Field
              component={FormControl}
              label={"Payment Cycle"}
              placeholder={"Payment Cycle"}
              id={"payment_cycle"}
              name={"payment_cycle"}
              type={"text"}
              readOnly={true}
            />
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
  );
};

export default PaymentInformation;
