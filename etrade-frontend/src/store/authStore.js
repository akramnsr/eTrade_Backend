const KEYS = {
    ACCESS_TOKEN: "etrade_access_token",
    REFRESH_TOKEN: "etrade_refresh_token",
    ROLE: "etrade_role",
    USERNAME: "etrade_username",
    USER: "etrade_user",
    EXPIRES_AT: "etrade_expires_at",
}

const APP_ROLES = [
    "EXPORTATEUR",
    "BANQUE_EXPORTATEUR",
    "BANQUE_IMPORTATEUR",
    "ADMINISTRATEUR",
]

function decodeJwt(token) {
    if (!token || typeof token !== "string" || !token.includes(".")) return {}

    try {
        const payload = token.split(".")[1]
        const normalized = payload.replace(/-/g, "+").replace(/_/g, "/")
        const padded = normalized.padEnd(
            normalized.length + ((4 - normalized.length % 4) % 4),
            "="
        )

        return JSON.parse(decodeURIComponent(
            atob(padded)
                .split("")
                .map((char) => `%${(`00${char.charCodeAt(0).toString(16)}`).slice(-2)}`)
                .join("")
        ))
    } catch {
        return {}
    }
}

function extractRole(payload = {}) {
    const realmRoles = payload.realm_access?.roles || []
    const resourceRoles = Object.values(payload.resource_access || {})
        .flatMap((client) => client.roles || [])

    const allRoles = [...realmRoles, ...resourceRoles]

    return allRoles.find((role) => APP_ROLES.includes(role)) || "EXPORTATEUR"
}

function buildUser(accessToken) {
    const payload = decodeJwt(accessToken)
    const role = extractRole(payload)

    return {
        id: payload.sub || null,
        username: payload.preferred_username || payload.email || "utilisateur",
        fullName: payload.name || payload.preferred_username || "Utilisateur",
        email: payload.email || null,
        role,
        roles: payload.realm_access?.roles || [],
    }
}

export const authStore = {
    save(data = {}) {
        const accessToken = data.accessToken || data.access_token
        const refreshToken = data.refreshToken || data.refresh_token

        if (!accessToken) return null

        const user = data.user || buildUser(accessToken)
        const expiresIn = data.expiresIn || data.expires_in || 300
        const expiresAt = Date.now() + expiresIn * 1000

        localStorage.setItem(KEYS.ACCESS_TOKEN, accessToken)
        if (refreshToken) localStorage.setItem(KEYS.REFRESH_TOKEN, refreshToken)

        localStorage.setItem(KEYS.USER, JSON.stringify(user))
        localStorage.setItem(KEYS.ROLE, user.role)
        localStorage.setItem(KEYS.USERNAME, user.username)
        localStorage.setItem(KEYS.EXPIRES_AT, String(expiresAt))

        return user
    },

    clear() {
        Object.values(KEYS).forEach((key) => localStorage.removeItem(key))
    },

    isAuthenticated() {
        return Boolean(this.getAccessToken())
    },

    getAccessToken() {
        return localStorage.getItem(KEYS.ACCESS_TOKEN)
    },

    getRefreshToken() {
        return localStorage.getItem(KEYS.REFRESH_TOKEN)
    },

    getToken() {
        return this.getAccessToken()
    },

    getUser() {
        try {
            const raw = localStorage.getItem(KEYS.USER)
            return raw ? JSON.parse(raw) : null
        } catch {
            return null
        }
    },

    getUsername() {
        return this.getUser()?.username || localStorage.getItem(KEYS.USERNAME) || "utilisateur"
    },

    getRole() {
        return this.getUser()?.role || localStorage.getItem(KEYS.ROLE) || "EXPORTATEUR"
    },

    hasRole(...roles) {
        if (!roles.length) return true
        return roles.includes(this.getRole())
    },

    decodeJwt,
}