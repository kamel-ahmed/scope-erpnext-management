import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Toaster } from "./components/ui/sonner"

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Projects from './pages/Projects.tsx';
import Login from './pages/Login.tsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Login />
      },
      {
        path: "/project",
        element: <Projects />,
      },
    ],
  },
],{
  basename: import.meta.env.VITE_BASE_PATH
});

createRoot(document.getElementById('root')!).render(
  <>
    <RouterProvider router={router} />
    <Toaster />
  </>
)
