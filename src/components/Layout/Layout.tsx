import { Outlet } from 'react-router';
import FooterLinks from '../FooterLinks/FooterLinks';
import Menu from '../Menu/Menu';

export default function Layout() {
  return (
    <>
      <Menu />
      <Outlet />
      <FooterLinks />
    </>
  );
}
