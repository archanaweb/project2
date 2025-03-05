import DesignSVG from "../components/icons/DesignSVG";
import GeneralSVG from "../components/icons/GeneralSVG";
import ApiKeyIcon from "../components/publisher/sidebaricons/ApiKeyIcon";
import PaymentIcon from "../components/publisher/sidebaricons/PaymentIcon";
import UniversalPostbackIcon from "../components/publisher/sidebaricons/UniversalPostbackIcon";

const settingTabs = [
  {
    id: 1,
    title: "General",
    tab: "general",
    icon: <GeneralSVG />,
  },
  {
    id: 2,
    title: "Currency",
    tab: "currency",
    icon: <PaymentIcon />,
  },
  {
    id: 3,
    title: "Postback",
    tab: "postback",
    icon: <UniversalPostbackIcon />,
  },
  {
    id: 4,
    title: "Design",
    tab: "design",
    icon: <DesignSVG />,
  },
  {
    id: 5,
    title: "API",
    tab: "api",
    icon: <ApiKeyIcon />,
  },
];

export default settingTabs;
