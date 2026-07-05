import NavigationList from "../ui/NavigationList";

import DashboardIcon from "@mui/icons-material/Dashboard";
import HomeIcon from "@mui/icons-material/Home";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ModeCommentIcon from "@mui/icons-material/ModeComment";
import HistoryIcon from "@mui/icons-material/History";
import TaskIcon from "@mui/icons-material/Task";
import GroupsIcon from "@mui/icons-material/Groups";
import SettingsIcon from "@mui/icons-material/Settings";
import HelpCenterIcon from "@mui/icons-material/HelpCenter";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";

function SideBar() {
  const primaryNavItems = [
    {
      label: "Home",
      href: "#",
      icon: HomeIcon,
    },
    {
      label: "Profile",
      href: "#",
      icon: AccountCircleIcon,
    },
    {
      label: "Messages",
      href: "#",
      icon: ModeCommentIcon,
    },
    {
      label: "History",
      href: "#",
      icon: HistoryIcon,
    },
    {
      label: "Tasks",
      href: "#",
      icon: TaskIcon,
    },
    {
      label: "Communities",
      href: "#",
      icon: GroupsIcon,
    },
  ];

  const secondaryNavItems = [
    {
      label: "Settings",
      href: "#",
      icon: SettingsIcon,
    },
    {
      label: "Support",
      href: "#",
      icon: HelpCenterIcon,
    },
    {
      label: "Privacy",
      href: "#",
      icon: VerifiedUserIcon,
    },
  ];

  return (
    <aside className="side-bar">
      <h2 className="side-bar-title">
        <DashboardIcon />
        <span>Dashboard</span>
      </h2>

      <NavigationList className="side-nav">
        {primaryNavItems.map((item, index) => (
          <a href="#" key={index} className="side-link">
            <item.icon />
            <span>{item.label}</span>
          </a>
        ))}
      </NavigationList>

      <NavigationList className="side-nav secondary-nav">
        {secondaryNavItems.map((item, index) => (
          <a href="#" key={index} className="side-link">
            <item.icon />
            <span>{item.label}</span>
          </a>
        ))}
      </NavigationList>
    </aside>
  );
}

export default SideBar;
