
// Create your routes
import { createBrowserRouter } from 'react-router';
// Import your pages
import HomePage from './HomePage';
import ErrorPage from './ErrorPage';
import ContactUsPage from './ContactUsPage';
import Customer from './CustomerPage';
import ProductName from './ProductNamePage';
import Product from './ProductPage';

import MainMenu from './menu/MainMenu';
import SideMenu from './menu/SideMenu';

const getRouter = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <MainMenu />,
      errorElement: <ErrorPage />,
      children: [
        { path: '/', element: <HomePage /> },
        { path: '/contact', element: <ContactUsPage /> },
        { path: '/customerOne', element: <Customer name={'AirBus'} /> },
        { path: '/customerTwo', element: <Customer name={'Lockheed Martin'} /> },
        { path: '/productmain', element: <ProductName /> },
        { path: '/productmain1', element: <ProductName name={'Project Management'} /> },
        { path: '/productmain2', element: <ProductName name={'Commnunication Software'} /> },
        {
          path: '/sidemenu', element: <SideMenu />,
          children: [
            { path: '/sidemenu/product/:id', element: <Product /> },
          ]
        }


      ]

    }

  ]);

  return router;
}

export { getRouter };