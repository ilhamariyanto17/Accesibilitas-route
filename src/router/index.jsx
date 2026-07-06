import { createBrowserRouter } from 'react-router-dom'
import Dashboard from '../pages/Dashboard.jsx'
import MapView   from '../pages/MapView.jsx'
import NotFound  from '../pages/NotFound.jsx'

const router = createBrowserRouter([
  { path: '/',    element: <Dashboard /> },
    // ✅ INI YANG KAMU BUTUHKAN
 { path: '/:category', element: <Dashboard /> },
  { path: '/map', element: <MapView /> },
  { path: '*',    element: <NotFound /> },
])

export default router
