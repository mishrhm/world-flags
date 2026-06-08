
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './pages/HomePage'
import SignIn from './pages/SignInPage'

const router = createBrowserRouter([
  {
    path: "/signin",
    element: <SignIn />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "*",
    element: <Navigate to={"/signin"} replace />
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App
