import { useState, useEffect } from "react";
import FormControl from "../../../components/publisher/FormControl";
import FormSelect from "../../../components/publisher/FormSelect";
import Loading from "../../../components/Loading";
import { toast } from "react-toastify";
import { Field, Form, Formik } from "formik";
import { useAccountDetailsQuery, useUpdatePaymentDetailMutation } from "../../../services/publisher/account-setting";
import * as Yup from "yup";

// Define the available payment methods
const paymentMethods = [
  { id: "", text: "Select" },
  { id: "paypal", text: "PayPal" },
  { id: "wire_transfer", text: "Wire Transfer (World Wide)" },
  { id: "bank_transfer", text: "Bank Transfer (Only India)" },
];

// Dynamic validation schemas
const validationSchemaPaypal = Yup.object().shape({
  payment_method: Yup.string().required("Payment Method is required"),
  payment_method_details: Yup.string().required("Payment Method Details is required"),
  email_address: Yup.string()
    .required("PayPal Email is required")
    .email("Invalid email format"),
  payment_cycle: Yup.string().required("Payment Cycle is required"),
});

const validationSchemaWireTransferWW = Yup.object().shape({
  payment_method: Yup.string().required("Payment Method is required"),
  payment_method_details: Yup.string().required("Payment Method Details is required"),
  bank_account_number: Yup.string().required("Bank Account Number is required"),
  account_holder_name: Yup.string().required("Account Holder Name is required"),
  bank_name: Yup.string().required("Bank Name is required"),
  bank_address: Yup.string().required("Bank Address is required"),
  swift_code: Yup.string().required("Swift Code is required"),
  iban: Yup.string().required("IBAN is required"),
  payment_cycle: Yup.string().required("Payment Cycle is required"),
});

const validationSchemaBankTransfer = Yup.object().shape({
  payment_method: Yup.string().required("Payment Method is required"),
  payment_method_details: Yup.string().required("Payment Method Details is required"),
  bank_account_number: Yup.string().required("Bank Account Number is required"),
  account_holder_name: Yup.string().required("Account Holder Name is required"),
  bank_name: Yup.string().required("Bank Name is required"),
  bank_address: Yup.string().required("Bank Address is required"),
  bank_IFSC_code: Yup.string().required("Bank IFSC Code is required"),
  payment_cycle: Yup.string().required("Payment Cycle is required"),
});

const PaymentInformation = () => {
  const [updatePaymentDetail, { isLoading }] = useUpdatePaymentDetailMutation();
  const {data: paymentDetails, isLoading: isAccountDetailsLoading} = useAccountDetailsQuery();
  
  // Default initial values
  const [initialValues, setInitialValues] = useState({
    payment_method: "",
    // payment_method_details: "",
    // email_address: "",
    // bank_account_number: "",
    // account_holder_name: "",
    // bank_name: "",
    // bank_address: "",
    // swift_code: "",
    // iban: "",
    // bank_IFSC_code: "",
    payment_cycle: "",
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
          payment_method_details: "",
          email_address: "",
        }));
        break;
      case "wire_transfer":
        setValidationSchema(validationSchemaWireTransferWW);
        setInitialValues((prevValues) => ({
          ...prevValues,
          payment_method: "wire_transfer",
          payment_method_details: "",
          bank_account_number: "",
          account_holder_name: "",
          bank_name: "",
          bank_address: "",
          swift_code: "",
          iban: "",
        }));
        break;
      case "bank_transfer":
        setValidationSchema(validationSchemaBankTransfer);
        setInitialValues((prevValues) => ({
          ...prevValues,
          payment_method: "bank_transfer",
          payment_method_details: "",
          bank_account_number: "",
          account_holder_name: "",
          bank_name: "",
          bank_address: "",
          bank_IFSC_code: "",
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
          console.log('response: ', response);
          
          toast.success("Payment details updated successfully.");
        } catch (error) {
          toast.error("Error while updating payment details.");
        } finally {
          setSubmitting(false);
        }
      }}
    >
      {({ isSubmitting, values, setFieldValue, errors }) => {
        console.log('values: ', values);
        console.log('errors: ', errors);
        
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
                  id={"email_address"}
                  name={"email_address"}
                  type={"email"}
                />
                <Field
                  component={FormControl}
                  label={"Payment Method Details"}
                  placeholder={"Details"}
                  id={"payment_method_details"}
                  name={"payment_method_details"}
                  type={"text"}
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
                  id={"bank_account_number"}
                  name={"bank_account_number"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Payment Method Details"}
                  placeholder={"Details"}
                  id={"payment_method_details"}
                  name={"payment_method_details"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Account Holder Name"}
                  placeholder={"John Doe"}
                  id={"account_holder_name"}
                  name={"account_holder_name"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Bank Name"}
                  placeholder={"Bank Name"}
                  id={"bank_name"}
                  name={"bank_name"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Bank Address"}
                  placeholder={"Bank Address"}
                  id={"bank_address"}
                  name={"bank_address"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Swift Code"}
                  placeholder={"Swift Code"}
                  id={"swift_code"}
                  name={"swift_code"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"IBAN"}
                  placeholder={"IBAN"}
                  id={"iban"}
                  name={"iban"}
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
                  id={"bank_account_number"}
                  name={"bank_account_number"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Payment Method Details"}
                  placeholder={"Details"}
                  id={"payment_method_details"}
                  name={"payment_method_details"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Account Holder Name"}
                  placeholder={"John Doe"}
                  id={"account_holder_name"}
                  name={"account_holder_name"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Bank Name"}
                  placeholder={"Bank Name"}
                  id={"bank_name"}
                  name={"bank_name"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Bank Address"}
                  placeholder={"Bank Address"}
                  id={"bank_address"}
                  name={"bank_address"}
                  type={"text"}
                />
                <Field
                  component={FormControl}
                  label={"Bank IFSC Code"}
                  placeholder={"Bank IFSC Code"}
                  id={"bank_IFSC_code"}
                  name={"bank_IFSC_code"}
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
