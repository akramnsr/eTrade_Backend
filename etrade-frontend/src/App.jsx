import { Routes, Route, Navigate } from "react-router-dom"
import ProtectedRoute from "./components/ProtectedRoute"
import LoginPage from "./pages/LoginPage"
import DashboardPage from "./pages/DashboardPage"

function Page403() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-red-50">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-red-700 mb-2">403</h1>
                <p className="text-gray-600 mb-4">Accès refusé — rôle insuffisant</p>
                <a href="/dashboard" className="text-blue-600 hover:underline">
                    Retour au tableau de bord
                </a>
            </div>
        </div>
    )
}

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/403"   element={<Page403 />} />
            <Route path="/"      element={<Navigate to="/dashboard" replace />} />

            <Route path="/dashboard" element={
                <ProtectedRoute><DashboardPage /></ProtectedRoute>
            } />

            <Route path="/analyse" element={
                <ProtectedRoute requiredRoles={["BANQUE_EXPORTATEUR"]}>
                    <DashboardPage />
                </ProtectedRoute>
            } />

            <Route path="/admin" element={
                <ProtectedRoute requiredRoles={["ADMINISTRATEUR"]}>
                    <DashboardPage />
                </ProtectedRoute>
            } />

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
    )
}