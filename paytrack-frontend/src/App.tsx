import { Route, Routes } from "react-router"
import Dashboard from "./pages/Dashboard"
import AppLayout from "./layouts/AppLayout"

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
      </Route>
    </Routes>
  )
}

export default App
