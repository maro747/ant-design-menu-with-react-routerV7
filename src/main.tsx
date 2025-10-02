import { StrictMode } from 'react';
import { RouterProvider } from "react-router";
import { createRoot } from 'react-dom/client';
import { getRouter } from './components/Router';

import './index.css';
import './App.css';

const router = getRouter();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
