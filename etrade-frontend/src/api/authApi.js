// src/api/authApi.js
export const authApi = {
    login: async (username, password) => {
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
        return response.json()
    }
}