import PublisherLayout from "../../layouts/publisher/PublisherLayout";
import ApiKey from "../../pages/publisher/api-key/Apikey";
import Account from "../../pages/publisher/account/Account";
import Dashboard from "../../pages/publisher/dashboard/Dashboard";
import Offers from "../../pages/publisher/offers/Offers";
import Payment from "../../pages/publisher/payment/Payment";
import Postback from "../../pages/publisher/postback/Postback";
import Reports from "../../pages/publisher/reports/Reports";
import Campaign from "../../pages/publisher/campaigns/Campaign";
import AddCampaign from "../../pages/publisher/campaigns/AddCampaign";
import EditCampaign from "../../pages/publisher/campaigns/EditCampaign";
import Placement from "../../pages/publisher/placement/Placement";
import Setting from "../../pages/publisher/placement/Setting";
import OfferwallSettings from "../../pages/publisher/offerwall-settings/OfferwallSettings";

export const publisherRoutes = [
  {
    id: "publisherDashboardRoute",
    path: "/dashboard",
    element: <PublisherLayout />,
    children: [{ index: true, element: <Dashboard /> }],
  },
  {
    id: "publisherOfferRoute",
    path: "/offers",
    element: <PublisherLayout />,
    children: [{ index: true, element: <Offers /> }],
  },
  {
    id: "publisherReportRoute",
    path: "/reports",
    element: <PublisherLayout />,
    children: [{ index: true, element: <Reports /> }],
  },
  {
    id: "publisherApikeyRoute",
    path: "/api-key",
    element: <PublisherLayout />,
    children: [{ index: true, element: <ApiKey /> }],
  },
  {
    id: "publisherPostbackRoute",
    path: "/postback",
    element: <PublisherLayout />,
    children: [{ index: true, element: <Postback /> }],
  },
  {
    id: "publisherPaymentRoute",
    path: "/payments",
    element: <PublisherLayout />,
    children: [{ index: true, element: <Payment /> }],
  },
  {
    id: "publisherAccountRoute",
    path: "/account",
    element: <PublisherLayout />,
    children: [{ index: true, element: <Account /> }],
  },
  {
    id: "publisherCampaignRoute",
    path: "/campaigns",
    element: <PublisherLayout />,
    children: [
      { index: true, element: <Campaign /> },
      { path: 'add', element: <AddCampaign /> },
      { path: 'edit', element: <EditCampaign /> }
    ],
  },
  {
    id: "publisherPlacementRoute",
    path: "/placements",
    element: <PublisherLayout />,
    children: [
      { index: true, element: <Placement /> },
      { path: 'settings', element: <Setting /> }
    ],
  },
  {
    id: "publisherOfferwallSettingsRoute",
    path: "/offerwall-settings",
    element: <PublisherLayout />,
    children: [
      { index: true, element: <OfferwallSettings /> }
    ],
  },
];
