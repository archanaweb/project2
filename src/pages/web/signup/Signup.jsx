import AccountDetails from "./AccountDetails";
import PersonalDetails from "./PersonalDetails";
import SocialProfiles from "./SocialProfiles";
import PublisherAgreement from "./PublisherAgreement";
import DigitalSignature from "./DigitalSignature";
import Stepper from "./Stepper";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CheckCircleSVG from "../../../components/icons/CheckCircleSVG";

const Signup = () => {
  const { isPublisherRegister } = useSelector((store) => store.publisherSignup);
  const { step } = useSelector((store) => store.stepper);

  return (
    <section>
      <div className="relative overflow-hidden w-[min(1440px,90%)] h-[min(780px,100%)] shadow-[0_0_64px_rgba(255,83,0,0.5)] bg-grad">
        <div
          className="backdrop-blur-[48px] absolute inset-0 z-10"
          style={{ backgroundColor: "#FFFFFF40" }}
        ></div>
        <div className="absolute right-0 bg-[#FF5300] h-[110px] w-[110px] border border-transparent rounded-full z-[1]"></div>
        <div className="flex w-full h-full justify-between z-10 sticky top-0">
          <div className="max-w-fit max-lg:hidden">
            <img src="/registerImg.png" className="h-full" />
          </div>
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
                  <p className="mt-4">
                    Enter your Details to Signup as a Publisher
                  </p>

                  {/* step form */}

                  <div className="progress_bar">
                    <Stepper />
                  </div>

                  <div className="progress_body">
                    {isPublisherRegister ? (
                      <div className="h-full flex items-center">
                        <div className="flex gap-3 h-[176px] border rounded-md overflow-hidden shadow-lg">
                          <div className="bg-green-600 w-[120px] flex items-center justify-center text-white">
                            <CheckCircleSVG classes={"size-12"} />
                          </div>
                          <div className="flex flex-col items-center justify-center gap-2 p-4">
                            <h3 className="text-lg font-semibold mb-0">Dear</h3>
                            <p className="text-center text-sm">
                              Thank you for registering with us. Please check
                              your inbox for the email containing instructions
                              to activate your account.
                            </p>
                            <p className="text-center text-sm">
                              Please check your spam folder if you do not see
                              the email in your inbox.
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : step === 1 ? (
                      <AccountDetails />
                    ) : step === 2 ? (
                      <PersonalDetails />
                    ) : step === 3 ? (
                      <SocialProfiles />
                    ) : step === 4 ? (
                      <PublisherAgreement />
                    ) : step === 5 ? (
                      <DigitalSignature />
                    ) : null}
                  </div>

                  <div className="mt-3 flex items-center justify-center">
                    <p>
                      Already have an account?{" "}
                      <Link
                        to={"/login"}
                        className="font-bold text-orange-500 hover:c transition-onen"
                      >
                        Login
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Signup;
