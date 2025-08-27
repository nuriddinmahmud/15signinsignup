import { Routes, Route, Navigate } from 'react-router-dom'
import PageShell from './components/PageShell'
import RegisterPage from './pages/RegisterPage'
import VerifyPage from './pages/VerifyPage'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'
import AuthGuard from './components/AuthGuard'


export default function App() {
return (
<PageShell>
<Routes>
<Route path="/" element={<Navigate to="/login" />} />
<Route path="/register" element={<RegisterPage />} />
<Route path="/verify" element={<VerifyPage />} />
<Route path="/login" element={<LoginPage />} />
<Route path="/profile" element={<AuthGuard><ProfilePage /></AuthGuard>} />
</Routes>
</PageShell>
)
}