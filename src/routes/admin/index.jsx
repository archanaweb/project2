import AdminLayout from '../../layouts/admin/AdminLayout';
import Admins from '../../pages/admin/admins/Admins';
import Dashboard from '../../pages/admin/dashboard/Dashboard';
import Login from '../../pages/admin/login/Login';
import Questionnaire from '../../pages/admin/questionnaire/Questionnaire';
import Roles from '../../pages/admin/roles/Roles';
import UserDataManage from '../../pages/admin/userDataManage/UserDataManage';
import CapLimit from '../../pages/admin/caplimit/CapLimit';
import Offers from '../../pages/admin/offers/Offers';
import Networks from '../../pages/admin/networks/Networks';
import HideOffers from '../../pages/admin/hideoffers/HideOffers';
import AffiliateCampaigns from '../../pages/admin/affiliatecampaigns/AffiliateCampaigns';
import BannedOffers from '../../pages/admin/bannedoffers/BannedOffers';
import DownloadExcelOffers from '../../pages/admin/downloadexceloffers/DownloadExcelOffers';
import DeletedOffers from '../../pages/admin/deletedoffers/DeletedOffers';
import Affiliates from '../../pages/admin/affiliates/Affiliates';
import SiteConfigurations from '../../pages/admin/siteconfigurations/SiteConfigurations';
import Cashouts from '../../pages/admin/cashouts/Cashouts';
import News from '../../pages/admin/news/News';
import Messages from '../../pages/admin/messages/Messages';
import Leads from '../../pages/admin/leads/Leads';
import AdsLead from '../../pages/admin/adsLead/AdsLead';
import Payments from '../../pages/admin/payments/Payments';
import LiveLeads from '../../pages/admin/liveleads/LiveLeads';
import BanIps from '../../pages/admin/banIps/BanIps';
import ApiKeys from '../../pages/admin/apikeys/ApiKeys';
import Support from '../../pages/admin/support/Support';
import CategoryLimit from '../../pages/admin/categorylimit/CategoryLimit';
import PBIPBlocked from '../../pages/admin/pbipblocked/PBIPBlocked';
import OverallIpBlocked from '../../pages/admin/overallipblocked/OverallIpBlocked';
import Gateways from '../../pages/admin/gateways/Gateways';
import Links from '../../pages/admin/links/Links';

export const adminRoutes = [
  {
    id: 'adminLoginRoute',
    path: "/admin",
    element: <Login />,
  },
  {
    id: 'adminRoutes',
    path: '/admin',
    element: <AdminLayout />,
    children: [
        {
            path: 'dashboard',
            element: <Dashboard />
        },
        {
            path: 'admins',
            element: <Admins />
        },
        {
            path: 'roles',
            element: <Roles />
        },
        {
            path: 'questionnaire',
            element: <Questionnaire />
        },
        {
            path: 'user-data-manage',
            element: <UserDataManage />
        },
        {
            path: 'cap-limit',
            element: <CapLimit />
        },
        {
            path: 'category-limit',
            element: <CategoryLimit />
        },
        {
            path: 'pb-ip-blocked',
            element: <PBIPBlocked />
        },
        {
            path: 'overall-ip-blocked',
            element: <OverallIpBlocked />
        },
        {
            path: 'offers',
            element: <Offers />
        },
        {
            path: 'hide-offers',
            element: <HideOffers />
        },
        {
            path: 'affiliate-campaigns',
            element: <AffiliateCampaigns />
        },
        {
            path: 'banned-offers',
            element: <BannedOffers />
        },
        {
            path: 'download-excel-offers',
            element: <DownloadExcelOffers />
        },
        {
            path: 'deleted-offers',
            element: <DeletedOffers />
        },
        {
            path: 'networks',
            element: <Networks />
        },
        {
            path: 'affiliates',
            element: <Affiliates />
        },
        {
            path: 'site-configurations',
            element: <SiteConfigurations />
        },
        {
            path: 'cashouts',
            element: <Cashouts />
        },
        {
            path: 'news',
            element: <News />
        },
        {
            path: 'messages',
            element: <Messages />
        },
        {
            path: 'leads',
            element: <Leads />
        },
        {
            path: 'ad-leads',
            element: <AdsLead />
        },
        {
            path: 'payments',
            element: <Payments />
        },
        {
            path: 'live-Leads',
            element: <LiveLeads />
        },
        {
            path: 'ban-ips',
            element: <BanIps />
        },
        {
            path: 'api-keys',
            element: <ApiKeys />
        },
        {
            path: 'links',
            element: <Links />
        },
        {
            path: 'gateways',
            element: <Gateways />
        },
        {
            path: 'supports',
            element: <Support />
        },
    ]
  }
];
