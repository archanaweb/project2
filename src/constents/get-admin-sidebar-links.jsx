import DashboardIcon from "../components/publisher/sidebaricons/DashboardIcon";
import ApiKeyIcon from "../components/publisher/sidebaricons/ApiKeyIcon";
import AccountSettingIcon from "../components/publisher/sidebaricons/AccountSettingIcon";
import DailyIcon from "../pages/publisher/reports/reportIcons/DailyIcon";
import ConversionIcon from "../pages/publisher/reports/reportIcons/ConversionIcon";
import UsersSVG from "../components/icons/UsersSVG";
import SettingSVG from "../components/icons/SettingSVG";
import UserSVG from "../components/icons/UserSVG";
import QuestionSVG from "../components/icons/QuestionSVG";
import SupportSVG from "../components/icons/SupportSVG";
import IPSVG from "../components/icons/IPSVG";
import GatewaySVG from "../components/icons/GatewaySVG";
import MessageSVG from "../components/icons/MessageSVG";
import NetworkSVG from "../components/icons/NetworkSVG";
import DollarCirlceSVG from "../components/icons/DollarCirlceSVG";
import NewsSVG from "../components/icons/NewsSVG";
import LeadSVG from "../components/icons/LeadSVG";
import AdsLeadSVG from "../components/icons/AdsLeadSVG";
import DollarBagSVG from "../components/icons/DollarBagSVG";
import LiveLeadSVG from "../components/icons/LiveLeadSVG";


const sidebarLinks = [
    {
        id: 1,
        title: 'Statistics',
        route: '/admin/dashboard',
        icon: <DashboardIcon/>,
        isMenu: false
    },
    {
        id: 'ManageAdmins',
        title: 'Manage Admins',
        route: '/manage-admins',
        icon: <UserSVG />,
        isMenu: true,
        subMenuLinks: [
            {
                id: 1,
                title: 'Admins',
                tab: 'Admin List',
                route: 'admins',
                icon: <DailyIcon />
            },
            {
                id: 2,
                title: 'Role',
                tab: 'Role List',
                route: 'roles',
                icon: <ConversionIcon />
            },
        ]
    },
    {
        id: 2,
        title: 'Questionnaire',
        route: 'questionnaire',
        icon: <QuestionSVG />,
        isMenu: false
    },
    {
        id: 3,
        title: 'User Data Manage',
        route: 'user-data-manage',
        icon: <UsersSVG />,
        isMenu: false
    },
    {
        id: 4,
        title: 'Cap Limit',
        route: 'cap-limit',
        icon: <AccountSettingIcon />,
        isMenu: false
    },
    {
        id: 5,
        title: 'Category Limit',
        route: 'category-limit',
        icon: <AccountSettingIcon />,
        isMenu: false
    },
    {
        id: 6,
        title: 'Publisher IP Blocked',
        route: 'pb-ip-blocked',
        icon: <AccountSettingIcon />,
        isMenu: false
    },
    {
        id: 7,
        title: 'Overall IP Blocked',
        route: 'overall-ip-blocked',
        icon: <AccountSettingIcon />,
        isMenu: false
    },
    {
        id: 'Campaigns',
        title: 'Campaigns',
        route: '/campaigns',
        icon: <AccountSettingIcon />,
        isMenu: true,
        subMenuLinks: [
            {
                id: 'campaign-1',
                title: 'Campaigns',
                tab: 'Campaigns',
                route: 'offers',
                icon: <DailyIcon />
            },
            {
                id: 'campaign-2',
                title: 'Hide Offers',
                tab: 'Hide Offers',
                route: 'hide-offers',
                icon: <ConversionIcon />
            },
            {
                id: 'campaign-3',
                title: 'Affiliate Campaigns',
                tab: 'Affiliate Campaigns',
                route: 'affiliate-campaigns',
                icon: <ConversionIcon />
            },
            {
                id: 'campaign-4',
                title: 'Banned Offers',
                tab: 'Banned Offers',
                route: 'banned-offers',
                icon: <ConversionIcon />
            },
            {
                id: 'campaign-5',
                title: 'Download Excel Offers',
                tab: 'Download Excel Offers',
                route: 'download-excel-offers',
                icon: <ConversionIcon />
            },
            {
                id: 'campaign-6',
                title: 'Deleted Offers',
                tab: 'Deleted Offers',
                route: 'deleted-offers',
                icon: <ConversionIcon />
            },
        ]
    },
    {
        id: 8,
        title: 'Affiliates',
        route: 'affiliates',
        icon: <UsersSVG />,
        isMenu: false
    },
    {
        id: 9,
        title: 'Advertiser Campaigns',
        route: '/advertiser-Campaigns',
        icon: <UsersSVG />,
        isMenu: false
    },
    {
        id: 10,
        title: 'Settings',
        route: 'site-configurations',
        icon: <SettingSVG />,
        isMenu: false
    },
    {
        id: 11,
        title: 'Cashouts',
        route: 'cashouts',
        icon: <DollarCirlceSVG />,
        isMenu: false
    },
    {
        id: 12,
        title: 'News',
        route: 'news',
        icon: <NewsSVG />,
        isMenu: false
    },
    {
        id: 1092,
        title: 'Network',
        route: 'networks',
        icon: <NetworkSVG />,
        isMenu: false
    },
    {
        id: 13,
        title: 'Messages',
        route: 'messages',
        icon: <MessageSVG />,
        isMenu: false
    },
    {
        id: 14,
        title: 'Leads',
        route: 'leads',
        icon: <LeadSVG />,
        isMenu: false
    },
    {
        id: 15,
        title: 'Ad Leads',
        route: 'ad-leads',
        icon: <AdsLeadSVG />,
        isMenu: false
    },
    {
        id: 17,
        title: 'Payments',
        route: 'payments',
        icon: <DollarBagSVG />,
        isMenu: false
    },
    {
        id: 18,
        title: 'Live Leads',
        route: 'live-leads',
        icon: <LiveLeadSVG />,
        isMenu: false
    },
    {
        id: 19,
        title: 'Postbacks',
        route: '/postbacks',
        icon: <SettingSVG />,
        isMenu: false
    },
    {
        id: 20,
        title: 'Links',
        route: 'links',
        icon: <SettingSVG />,
        isMenu: false
    },
    {
        id: 21,
        title: 'Gateways',
        route: 'gateways',
        icon: <GatewaySVG />,
        isMenu: false
    },
    {
        id: 22,
        title: 'Ban Ips',
        route: 'ban-Ips',
        icon: <IPSVG />,
        isMenu: false
    },
    {
        id: 23,
        title: 'API Keys',
        route: 'api-Keys',
        icon: <ApiKeyIcon />,
        isMenu: false
    },
    {
        id: 24,
        title: 'Supports',
        route: 'supports',
        icon: <SupportSVG />,
        isMenu: false
    },
];



export default sidebarLinks