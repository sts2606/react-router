import type { ReactNode } from 'react';
import Home from '../pages/Home/Home';
import Contacts from '../pages/Contacts/Contacts';
import About from '../pages/About/About';
import { createBrowserRouter } from 'react-router';
import Layout from '../components/Layout/Layout';
import NotFound from '../pages/NotFound/NotFound';
import Products from '../pages/Products/Products';
import Product from '../pages/Products/Product';

type Route = {
  path: string;
  Component: ReactNode;
  label: string;
};

export const routes: Route[] = [
  {
    path: '',
    Component: <Home />,
    label: 'Home',
  },
  {
    path: 'contacts',
    Component: <Contacts />,
    label: 'Contacts',
  },
  {
    path: 'about',
    Component: <About />,
    label: 'About',
  },
  {
    path: 'products',
    Component: <Products />,
    label: 'Products',
  },
];

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: routes.map((route: Route) => {
      const { path, Component } = route;
      return {
        path,
        element: Component,
      };
    }),
  },
  {
    path: 'products/:id',
    element: <Product />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
