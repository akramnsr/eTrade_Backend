const KEYCLOAK_TOKEN_URL =
    "http://localhost:8180/realms/etrade/protocol/openid-connect/token"

export const authApi = {
    async login(username, password) {
        const response = await fetch(KEYCLOAK_TOKEN_URL, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                grant_type: "password",
                client_id: "etrade-frontend",
                username,
                password,
            }),
        })

        if (!response.ok) {
            let message = "Identifiant ou mot de passe incorrect"
            try {
                const error = await response.json()
                message = error.error_description || message
            } catch {
                // ignore
            }
            throw new Error(message)
        }

        return response.json()
    },

    async refresh(refreshToken) {
        const response = await fetch(KEYCLOAK_TOKEN_URL, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                grant_type: "refresh_token",
                client_id: "etrade-frontend",
                refresh_token: refreshToken,
            }),
        })

        if (!response.ok) {
            throw new Error("Session expirée")
        }

        return response.json()
    },
}