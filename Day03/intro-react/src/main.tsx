// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import RegisterPage from './pages/register/index.tsx';
import LogIn from './pages/register/login.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />
  },
  {
    path: '/register',
    element: <RegisterPage />
  },
  {
    path: '/login',
    element: <LogIn />
  }, 
])

createRoot(document.getElementById('root')!).render(
  // <StrictMode>
  //   <App />
  //   <RegisterPage />
  // </StrictMode>,
  <RouterProvider router={router} />
)
