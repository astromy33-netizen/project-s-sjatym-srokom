import { NavLink } from 'react-router-dom';
import { useCart } from '@/app/providers/cart-provider';
import { ROUTES } from '@/shared/config/routes';

const headerLinks = [
  { to: ROUTES.home, label: 'Главная' },
  { to: ROUTES.catalog, label: 'Каталог' },
  { to: ROUTES.cart, label: 'Корзина' },
];

const getLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'header__link header__link--active' : 'header__link';

export function Header() {
  const { totalItems } = useCart();

  return (
    <header className="header">
      <div className="header__inner">
        <NavLink className="header__logo" to={ROUTES.home}>
          StoreVite
        </NavLink>
        <nav className="header__nav">
          {headerLinks.map((link) => (
            <NavLink key={link.to} className={getLinkClass} to={link.to}>
              {link.label}
              {link.to === ROUTES.cart && totalItems > 0 ? (
                <span className="header__badge">{totalItems}</span>
              ) : null}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
