import ContactUsSVG from "../components/icons/ContactUsSVG";
import EarnPointSVG from "../components/icons/EarnPointSVG";
import PrivacySVG from "../components/icons/PrivacySVG";
import RewardScreenSVG from "../components/icons/RewardScreenSVG";
import ScoreSVG from "../components/icons/ScoreSVG";
import TermsAndConditionsSVG from "../components/icons/TermsAndConditionsSVG";

const offerwallLinks = [
    {
        id: 1,
        icon: <ScoreSVG />,
        title: 'Score',
        link: `/offerwall${location.search ?? ''}`,
    },
    {
        id: 2,
        icon: <EarnPointSVG/>,
        title: 'Earn Points',
        link: `/offerwall${location.search ?? ''}`,
    },
    {
        id: 1,
        icon: <RewardScreenSVG />,
        title: 'Reward Status',
        link: `/reward-status${location.search ?? ''}`,
    },
    {
        id: 1,
        icon: <TermsAndConditionsSVG />,
        title: 'Complaint Section',
        link: `/complaints${location.search ?? ''}`,
    },
    {
        id: 1,
        icon: <ContactUsSVG />,
        title: 'Contact Us',
        link: '/contact-us',
    },
    {
        id: 1,
        icon: <PrivacySVG />,
        title: 'Privacy Policy',
        link: '/privacy',
    },
    {
        id: 1,
        icon: <TermsAndConditionsSVG />,
        title: 'Terms and Conditions',
        link: '/terms',
    }
];


export default offerwallLinks;