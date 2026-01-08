import { Link } from 'react-router';
import { routes } from '../../config/router-config';

export default function FooterLinks() {
  return (
    <div className="navigation">
      {routes.map((route) => {
        return (
          <Link key={route.path} className="navigation-item" to={route.path}>
            {route.label}
          </Link>
        );
      })}
    </div>
  );
}
