import { Link, NavLink } from "react-router";

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          Nordic Bites
        </Link>

        <nav className="main-nav" aria-label="Aðalvalmynd">
          <ul>
            <li>
              <NavLink to="/" end>
                Heim
              </NavLink>
            </li>
            <li>
              <NavLink to="/matsedill">Matseðill</NavLink>
            </li>
            <li>
              <NavLink to="/um-okkur">Um okkur</NavLink>
            </li>
            <li>
              <NavLink to="/hafa-samband">Hafa samband</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
