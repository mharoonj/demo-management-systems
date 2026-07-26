import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import Home from './pages/Home'
import EmbedPage from './pages/EmbedPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route
            path="hms"
            element={<EmbedPage src="/HMS2.html" title="Hospital Management System" />}
          />
          <Route
            path="pms-sms"
            element={<EmbedPage src="/PMS.SMS2.html" title="PMS & SMS Platform" />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
