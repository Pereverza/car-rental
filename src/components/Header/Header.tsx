import { Link, NavLink } from "react-router-dom";
import { useAppSelector } from "../../Hooks/hooks";
import CurrencySwitcher from "../CurrencySwitcher/CurrencySwitcher";
import s from "./Header.module.css";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? `${s.navLink} ${s.active}` : s.navLink;

const Header = () => {
  const favoritesCount = useAppSelector((state) => state.favorites.length);

  return (
    <header className={s.header}>
      <div className={`container ${s.inner}`}>
        <Link to="/" className={s.logo}>
          <span className={s.logoMark} aria-hidden="true" />
          Rental<span className={s.logoAccent}>Car</span>
          <span className={s.logoTag}>Albania</span>
        </Link>

        <nav className={s.nav}>
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/catalog" className={linkClass}>
            Catalog
          </NavLink>
          <NavLink to="/favorites" className={linkClass}>
            Favorites
            {favoritesCount > 0 && <span className={s.badge}>{favoritesCount}</span>}
          </NavLink>
        </nav>

        <CurrencySwitcher />
      </div>
    </header>
  );
};

export default Header;
