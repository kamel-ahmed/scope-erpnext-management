import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Toaster } from "./components/ui/sonner"
import { createBrowserRouter, RouterProvider, } from "react-router-dom";
import Projects from './pages/project/Projects.tsx';
import Dashboard from './pages/Dashboard.tsx';
import ErrorPage from './pages/ErrorPage.tsx';
import SalesInvoice from './pages/sales invoice/SalesInvoice.tsx';
import SalesDetails from './pages/sales invoice/SalesDetails.tsx';
import Profile from './pages/user profile/Profile.tsx';
import ProjectDetails from './pages/project/ProjectDetails.tsx';
import Tasks from './pages/tasks/Tasks.tsx';
import NewTask from './pages/tasks/NewTask.tsx';
import NewProject from './pages/project/NewProject.tsx';
import ForgetPassword from './pages/auth/ForgetPassword.tsx';
import Login from './pages/auth/Login.tsx';
// import NewProject from './pages/project/NewProject.tsx';

const router = createBrowserRouter([
  {
    path: "/forgot",
    element: <ForgetPassword />
  },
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
        path: "/project/new",
        element: <NewProject />,
      },
      {
        path: "/project/:id",
        element: <ProjectDetails />,
      },
      {
        path: "/task",
        element: <Tasks />,
      },
      {
        path: "/task/new",
        element: <NewTask />,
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

if (import.meta.env.DEV) {
  fetch('/api/method/scope.www.dashboard.get_context_for_dev', {
    method: 'POST',
  })
  .then(response => response.json())
  .then((values) => {
    const v = JSON.parse(values.message)
    //@ts-expect-error
    if (!window.frappe) window.frappe = {};
    //@ts-ignore
    window.frappe.boot = v
    
    
  }
  )
} 

createRoot(document.getElementById('root')!).render(
  <>
    <RouterProvider router={router} />
    <Toaster />
  </>
)
