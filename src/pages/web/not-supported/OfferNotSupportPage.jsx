import QRCode from "react-qr-code";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import useDeviceType from "../../../hooks/use-device-type";
import { useEffect, useState } from "react";
import { fetchIP } from "../../../features/web/offerwallSlice";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { useSendOfferLinkOnEmailMutation } from "../../../services/web/offerwall";
import CountryList from "../../../components/common/CountryList";

const OfferNotSupportPage = () => {
  const { notSupportedOffer, ip } = useSelector((store) => store.offerwall);
  const [sendOfferLinkOnEmail, { isLoading }] =
    useSendOfferLinkOnEmailMutation();

  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  const deviceType = useDeviceType();
  const pubId = searchParams.get("pubId");
  const appId = searchParams.get("appId");
  const sid = searchParams.get("SID");

  const [offerLink, setOfferLink] = useState("");

  console.log('notSupportedOffer: ', notSupportedOffer);

  useEffect(() => {
    if (!ip) {
      dispatch(fetchIP());
    }
  
    const link = `${window.location.origin}/click-offer?offer_id=${
      notSupportedOffer?.data._id ?? ""
    }&uid=${pubId ?? ""}&sid=${sid ?? ""}&sid2=&sid3=&sid4=&sid5=&app_id=${appId ?? ""}&credits=${
      notSupportedOffer?.data.credits ?? 0.0
    }&ip=${ip ?? ""}&offer_device=${deviceType ?? ""}`;
  
    setOfferLink(link); 
  
  }, [dispatch, ip, notSupportedOffer, pubId, appId, sid, deviceType]);

  const countriesArray = notSupportedOffer?.data.countries?.split("|");

  const initialValues = {
    email: "",
    offer_id: notSupportedOffer.data._id ?? "",
    device: deviceType ?? "",
    uid: pubId,
    ip: ip,
    sid,
    sid2: "",
    sid3: "",
    sid4: "",
    sid5: "",
    credits: notSupportedOffer.data.credits ?? 0.0,
    // "app_id" : "ID_9ef48bc73330ffba9179cc6c8d025655",
    // "country" : "US",
    // "ref_credits" : 10,
    // "referrer_url" : "www.hello.com"
  };

  const validationSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
    offer_id: Yup.string().required("Offer ID is required"),
    device: Yup.string().required("Device is required"),
  });

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    setSubmitting(true);
    try {
      const response = await sendOfferLinkOnEmail(values).unwrap();
      console.log("response: ", response);
      toast.success(response.message);
    } catch (error) {
      console.log("Error: ", error.message);
      toast.error(error.message);
    } finally {
      setSubmitting(false);
      resetForm();
    }
  };

  return (
    <div className="min-h-[100vh] flex flex-col items-center gap-4 py-12 px-4">
      <img
        src="./opinionuniverse.png"
        alt="opinionuniverse_logo"
        className="h-14"
      />

      <div
        style={{
          boxShadow:
            "rgba(0, 0, 0, 0.1) 0px 0px 5px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px",
        }}
        className="max-w-[400px] flex flex-col gap-4 p-4 rounded-[10px] items-center"
      >
        <img
          src={
            notSupportedOffer.data?.preview ??
            "https://main-p.agmcdn.com/SWQw3qoYvb4WLqS4q75EpwjEj26QLLsbVQGyGQGn.gif"
          }
          alt="opinionuniverse_logo"
          className="h-14"
        />

        <h3 className="font-semibold">
          {notSupportedOffer.data?.name ?? ""}
          <span className="bg-[#ff5300] text-white text-[11px] rounded-[4px] px-[5px] py-[3px] ml-2">
            {notSupportedOffer.data.credits
              ? notSupportedOffer.data.credits < 1
                ? notSupportedOffer.data.credits.toFixed(3)
                : notSupportedOffer.data.credits.toFixed(2)
              : "0.00"}
          </span>
        </h3>

        <div className="flex items-center gap-4 text-[16px] font-medium">
          <span>Allowed Countries:</span>
          {countriesArray && (<CountryList countriesArray={countriesArray} />)}
        </div>

        <p className="text-center font-medium text-[15px]">
          {notSupportedOffer?.data.offer_requirements ?? ""}
        </p>

        <span className="px-[1.3rem] py-[0.6rem] bg-transparent border border-[#ff5300] rounded-[4px] text-[#ff5300] block font-medium max-sm:text-[13px]">
          {notSupportedOffer?.data.browsers ?? ""}
        </span>

        <span className="text-[#ff5300] text-[14px] font-semibold text-center">
          OOPS! {notSupportedOffer.message === 'not-supported' && 'Your device is Not Supported.'}
          {notSupportedOffer.message === 'country-not-supported' && 'Your country is Not Supported.'} 
        </span>

        <div>
          <QRCode
            size={256}
            style={{
              height: "auto",
              maxWidth: "100%",
              width: "100%",
            }}
            value={offerLink}
            viewBox={`0 0 256 256`}
          />
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => {
            return (
              <Form>
                <div className="flex border border-[#ff5300] h-[40px] rounded-[4px] overflow-hidden">
                  <Field
                    type="email"
                    id="email"
                    name="email"
                    className="border-none outline-none px-[0.8rem] py-0 text-[13px]"
                    required=""
                    placeholder="Enter email"
                  />
                  <button
                    type="submit"
                    className="bg-[#ff5300] text-white border-none outline-none px-[0.4rem] py-0 cursor-pointer text-[14px] font-medium"
                    disabled={isSubmitting}
                  >
                    Send Email
                  </button>
                </div>
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
              </Form>
            );
          }}
        </Formik>
      </div>
    </div>
  );
};

export default OfferNotSupportPage;
