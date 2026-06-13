import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Registation from './registration/Registration.tsx';
import Login from './login/Login.tsx';
import Profile from './profile/Profile.tsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
   {
    path: "/registration",
    element: <Registation />,
  },
   {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
   <RouterProvider router={router} />
  </StrictMode>,
)
