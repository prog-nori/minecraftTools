import { Routes, Route, Navigate } from 'react-router-dom'
import { SCurvePage }from './pages/SCurve/SCurvePage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/s-curve" />} />
      <Route path="/s-curve" element={<SCurvePage />} />
    </Routes>
  )
}

export default App
