import { Navigate, useLocation } from "react-router-dom"
import { authStore } from "../store/authStore"

export default function ProtectedRoute({ children, requiredRoles = [] }) {
    const location       = useLocation()
    const isAuthenticated = authStore.isAuthenticated()

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />
    }

    if (requiredRoles.length > 0 && !authStore.hasRole(...requiredRoles)) {
        return <Navigate to="/403" replace />
    }

    return children
}