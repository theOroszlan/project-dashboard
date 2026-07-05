import { Children } from "react";

function NavigationList({ children, className = "" }) {
  return (
    <nav className={`navigation ${className}`}>
      <ul className="nav-list">
        {Children.map(children, (child, index) => (
          <li key={index}>{child}</li>
        ))}
      </ul>
    </nav>
  );
}

export default NavigationList;
