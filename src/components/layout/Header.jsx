import Button from "../ui/Button";
import SearchBar from "../ui/SearchBar";
import Avatar from "../ui/Avatar";

import MenuIcon from "@mui/icons-material/Menu";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";

function Header({
  user,
  query,
  setQuery,
  isSidebarOpen,
  setIsSidebarOpen,
  className = "",
}) {
  if (!user) return null;
  const { name, username, image } = user;

  const handleMenuClick = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <header className={className}>
      <div className="search-card">
        <Button
          className={isSidebarOpen ? "menu-btn open" : "menu-btn"}
          onClick={handleMenuClick}
        >
          <MenuIcon />
        </Button>
        <SearchBar
          query={query}
          setQuery={setQuery}
          className="header-search-bar"
        />
      </div>

      <div className="profile-menu">
        <Button className="notification-btn">
          <NotificationsActiveOutlinedIcon />
        </Button>
        <Avatar src={image} className="profile-icon" />
        <p className="profile-text">{name}</p>
      </div>

      <div className="user-summary grid-span-2">
        <Avatar src={image} className="user-summary-image" />
        <div className="greeting">
          <p>Hi there,</p>
          <h1 className="user-title">
            {name} ({username})
          </h1>
        </div>
      </div>

      <div className="action-buttons grid-span-2">
        <Button className="action-btn">New</Button>
        <Button className="action-btn">Upload</Button>
        <Button className="action-btn">Share</Button>
      </div>
    </header>
  );
}

export default Header;
