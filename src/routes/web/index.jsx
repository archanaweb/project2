import { lazy, Suspense } from "react";
import WebLayout from "../../layouts/web/WebLayout";
import ContactUs from "../../pages/web/contactus/ContactUs";
import ContactUsNew from "../../pages/web/contactus/ContactUsNew";
import Home from "../../pages/web/home/Home";
import Login from "../../pages/web/Login";
import LoginNew from "../../pages/web/login/Login";
import Offerwall from "../../pages/web/offerwall/Offerwall";
import Privacy from "../../pages/web/privacy/Privacy";
import RewardStatus from "../../pages/web/reward-status/RewardStatus";
import Signup from "../../pages/web/signup/Signup";
import TermsAndConditions from "../../pages/web/terms/TermsAndConditions";
import Loading from "../../components/Loading";
import ClickOffer from "../../pages/web/offerwall/ClickOffer";
import GSAP from "../../pages/web/gsap/GSAP";
import Complaint from "../../pages/web/complaint/Complaint";
import OfferNotSupportPage from "../../pages/web/not-supported/OfferNotSupportPage";
import Advertiser from "../../pages/web/advertiser/Advertiser";

// Lazy load the WebOfferwallLayout correctly
export const WebOfferwallLayout = lazy(() => import('../../layouts/web/WebOfferwallLayout'));

export const webRoutes = [
  {
    id: "webRoutes",
    path: "/",
    element: <WebLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "gsap", element: <GSAP /> },
      { path: "contact-us", element: <ContactUs /> },
      { path: "privacy", element: <Privacy /> },
      { path: "terms", element: <TermsAndConditions /> },
      { path: "advertisers", element: <Advertiser /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
    ],
  },
  {
    id: 'webOfferwallRoute',
    path: '/offerwall',
    element: (
      <Suspense fallback={<Loading />}>
        <WebOfferwallLayout />
      </Suspense>
    ),
    children: [
      { index: true, element: <Offerwall /> },
    ]
  },
  {
    id: 'webClickOfferRoute',
    path: '/click-offer',
    children: [
      { index: true, element: <ClickOffer /> },
    ]
  },
  {
    id: 'webRewardScreenRoute',
    path: '/reward-status',
    element: (
      <Suspense fallback={<Loading />}>
        <WebOfferwallLayout />
      </Suspense>
    ),
    children: [
      { index: true, element: <RewardStatus /> },
    ]
  },
  {
    id: 'webComplaintSectionRoute',
    path: '/complaints',
    element: (
      <Suspense fallback={<Loading />}>
        <WebOfferwallLayout />
      </Suspense>
    ),
    children: [
      { index: true, element: <Complaint /> },
    ]
  },
  {
    id: 'webNotSupportedRoute',
    path: '/not-supported',
    children: [
      { index: true, element: <OfferNotSupportPage /> },
    ]
  },
  {
    id: 'webLoginRoute',
    path: '/login-new',
    children: [
      { index: true, element: <LoginNew /> },
    ]
  },
  {
    id: 'webContactUsRoute',
    path: '/contact-us-new',
    children: [
      { index: true, element: <ContactUsNew /> },
    ]
  },
];
