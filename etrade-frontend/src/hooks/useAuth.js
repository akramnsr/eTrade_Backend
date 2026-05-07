import { useCallback, useState } from "react"
import { useNavigate } from "react-router-dom"
import { authApi } from "../api/authApi"
import { authStore } from "../store/authStore"
import { ROLES } from "../utils/roleUtils"

function getRedirectPath(role) {
    if (role === ROLES.EXPORTATEUR) return "/dashboard"
    if (role === ROLES.BANQUE_EXPORTATEUR) return "/analyse"
    if (role === ROLES.BANQUE_IMPORTATEUR) return "/reglement"
    if (role === ROLES.ADMINISTRATEUR) return "/admin"
    return "/dashboard"
}

export function useAuth() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const login = useCallback(async (username, password) => {
        setLoading(true)
        setError(null)

        try {
            const data = await authApi.login(username, password)
            const user = authStore.save(data)

            navigate(getRedirectPath(user?.role), { replace: true })
        } catch (err) {
            setError(err.message || "Identifiant ou mot de passe incorrect")
        } finally {
            setLoading(false)
        }
    }, [navigate])

    const logout = useCallback(() => {
        authStore.clear()
        navigate("/login", { replace: true })
    }, [navigate])

    return {
        login,
        logout,
        loading,
        error,
        clearError: () => setError(null),
        isAuthenticated: authStore.isAuthenticated(),
        hasRole: (...roles) => authStore.hasRole(...roles),
    }
}