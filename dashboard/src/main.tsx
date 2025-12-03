import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Toaster } from "./components/ui/sonner"
import {createBrowserRouter, RouterProvider,} from "react-router-dom";
import Projects from './pages/project/Projects.tsx';
import Dashboard from './pages/Dashboard.tsx';
import ErrorPage from './pages/ErrorPage.tsx';
import SalesInvoice from './pages/sales invoice/SalesInvoice.tsx';
import SalesDetails from './pages/sales invoice/SalesDetails.tsx';
import Profile from './pages/user profile/Profile.tsx';
import ProjectDetails from './pages/project/ProjectDetails.tsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Dashboard />
      },
      {
        path: "/project",
        element: <Projects />,
      },
      {
        path: "/project/:id",
        element: <ProjectDetails />,
      },
      {
        path: "/sales-invoice",
        element: <SalesInvoice />,
      },
      {
        path: "/sales-invoice/:id",
        element: <SalesDetails />,
      },
      {
        path: "/user-profile",
        element: <Profile />,
      },
      
    ],
  },
],{
  basename: import.meta.env.VITE_BASE_PATH || "/"
});

createRoot(document.getElementById('root')!).render(
  <>
    <RouterProvider router={router} />
    <Toaster />
  </>
)
