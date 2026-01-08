import { NavLink, type NavLinkRenderProps } from 'react-router';
import { routes } from '../../config/router-config';

export default function Menu() {
  return (
    <nav>
      <ul className="navigation">
        {routes.map((route) => {
          return (
            <li key={route.path}>
              <NavLink
                className={({ isActive }: NavLinkRenderProps) =>
                  isActive ? 'navigation-item-active' : 'navigation-item'
                }
                to={route.path}
              >
                {route.label}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
