import { useState, useCallback } from "react"
import { useNavigate } from "react-router-dom"
import { authStore } from "../store/authStore"

export function useAuth() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const login = useCallback(async (username, password) => {
        setLoading(true)
        setError(null)
        try {
            // Appel direct Keycloak — pas besoin d'authApi
            const response = await fetch(
                'http://localhost:8180/realms/etrade/protocol/openid-connect/token',
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams({
                        grant_type: 'password',
                        client_id: 'etrade-frontend',
                        username,
                        password,
                    })
                }
            )

            if (!response.ok) {
                const err = await response.json()
                throw new Error(err.error_description || 'Identifiant ou mot de passe incorrect')
            }

            const data = await response.json()

            // Décode le JWT pour extraire les rôles
            const payload = JSON.parse(atob(data.access_token.split('.')[1]))
            const roles = payload.realm_access?.roles || []
            const appRoles = ['EXPORTATEUR', 'BANQUE_EXPORTATEUR', 'BANQUE_IMPORTATEUR', 'ADMINISTRATEUR']
            const userRole = roles.find(r => appRoles.includes(r)) || 'EXPORTATEUR'

            // Sauvegarde dans localStorage
            localStorage.setItem('etrade_access_token', data.access_token)
            localStorage.setItem('etrade_refresh_token', data.refresh_token)
            localStorage.setItem('etrade_role', userRole)
            localStorage.setItem('etrade_username', payload.preferred_username)

            // Redirection selon le rôle
            if (userRole === 'EXPORTATEUR')           navigate('/dashboard', { replace: true })
            else if (userRole === 'BANQUE_EXPORTATEUR') navigate('/analyse', { replace: true })
            else if (userRole === 'BANQUE_IMPORTATEUR') navigate('/reglement', { replace: true })
            else if (userRole === 'ADMINISTRATEUR')     navigate('/admin', { replace: true })
            else navigate('/dashboard', { replace: true })

        } catch (err) {
            setError(err.message || 'Identifiant ou mot de passe incorrect')
        } finally {
            setLoading(false)
        }
    }, [navigate])

    const logout = useCallback(() => {
        localStorage.removeItem('etrade_access_token')
        localStorage.removeItem('etrade_refresh_token')
        localStorage.removeItem('etrade_role')
        localStorage.removeItem('etrade_username')
        navigate('/login', { replace: true })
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