import { Navigate, Route, Routes } from "react-router"
import Dashboard from "./pages/Dashboard"
import AppLayout from "./layouts/AppLayout"
import Debitur from "./pages/Debitur"

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/debitur" element={<Debitur />} />
      </Route>
    </Routes>
  )
}

export default App
