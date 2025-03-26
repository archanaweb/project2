import DashboardIcon from "../components/publisher/sidebaricons/DashboardIcon";
import OffersIcon from "../components/publisher/sidebaricons/OffersIcon";
import OfferwallIcon from "../components/publisher/sidebaricons/OfferwallIcon";
import UniversalPostbackIcon from "../components/publisher/sidebaricons/UniversalPostbackIcon";
import ApiKeyIcon from "../components/publisher/sidebaricons/ApiKeyIcon";
import PaymentIcon from "../components/publisher/sidebaricons/PaymentIcon";
import CampaignsIcon from "../components/publisher/sidebaricons/CampaignsIcon";
import AccountSettingIcon from "../components/publisher/sidebaricons/AccountSettingIcon";
import DeveloperDocsIcon from "../components/publisher/sidebaricons/DeveloperDocsIcon";
import DailyIcon from "../pages/publisher/reports/reportIcons/DailyIcon";
import ConversionIcon from "../pages/publisher/reports/reportIcons/ConversionIcon";
import AdsConversionIcon from "../pages/publisher/reports/reportIcons/AdsConversionIcon";
import ReversalIcon from "../pages/publisher/reports/reportIcons/ReversalIcon";
import ClickIcon from "../pages/publisher/reports/reportIcons/ClickIcon";
import PostbackIcon from "../pages/publisher/reports/reportIcons/PostbackIcon";
import QuestionnaireIcon from "../pages/publisher/reports/reportIcons/QuestionnaireIcon";


const sidebarLinks = [
    {
        id: 1,
        title: 'Dashboard',
        route: '/dashboard',
        icon: <DashboardIcon/>,
        isMenu: false
    },
    {
        id: 1,
        title: 'Offers',
        route: '/offers',
        icon: <OffersIcon/>,
        isMenu: false
    },
    // {
    //     id: 2,
    //     title: 'OfferWall',
    //     route: '/offerwall-settings',
    //     icon: <OfferwallIcon />,
    //     isMenu: false
    // },
    {
        id: 3,
        title: 'Apps / Placements',
        route: '/placements',
        icon: <OfferwallIcon />,
        isMenu: false
    },
    // {
    //     id: 4,
    //     title: 'Universal Postback',
    //     route: '/postback',
    //     icon: <UniversalPostbackIcon />,
    //     isMenu: false
    // },
    // {
    //     id: 5,
    //     title: 'Api Key',
    //     route: '/api-key',
    //     icon: <ApiKeyIcon />,
    //     isMenu: false
    // },
    {
        id: 'reports',
        title: 'Reports',
        route: '/reports',
        icon: <ApiKeyIcon />,
        isMenu: true,
        subMenuLinks: [
            {
                id: 1,
                title: 'Daily',
                tab: 'daily-reports',
                icon: <DailyIcon />
            },
            {
                id: 2,
                title: 'Conversion',
                tab: 'conversion-reports',
                icon: <ConversionIcon />
            },
            {
                id: 3,
                title: 'Ads Conversion',
                tab: 'ads-conversion-reports',
                icon: <AdsConversionIcon />
            },
            {
                id: 4,
                title: 'Reversal',
                tab: 'reversal-reports',
                icon: <ReversalIcon />
            },
            {
                id: 5,
                title: 'Click',
                tab: 'click-reports',
                icon: <ClickIcon />
            },
            {
                id: 6,
                title: 'Postback',
                tab: 'postback-reports',
                icon: <PostbackIcon />
            },
            {
                id: 7,
                title: 'Questionnaire',
                tab: 'user-questionnaire-reports',
                icon: <QuestionnaireIcon />
            }
        ]
    },
    {
        id: 6,
        title: 'Payments',
        route: '/payments',
        icon: <PaymentIcon />,
        isMenu: false
    },
    {
        id: 7,
        title: 'Campaigns',
        route: '/campaigns',
        icon: <CampaignsIcon />,
        isMenu: false
    },
    {
        id: 8,
        title: 'Account Settings',
        route: '/account',
        icon: <AccountSettingIcon />,
        isMenu: false
    },
    {
        id: 9,
        title: 'Developer Docs',
        route: '/developer-docs',
        icon: <DeveloperDocsIcon />,
        isMenu: false
    },
    // {
    //     id: 10,
    //     title: 'Advertiser Dashboard',
    //     route: '#',
    //     icon: <DeveloperDocsIcon />,
    //     isMenu: false
    // },
];



export default sidebarLinks