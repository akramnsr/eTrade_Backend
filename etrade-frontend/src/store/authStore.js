const KEYS = {
    ACCESS_TOKEN:  "etrade_access_token",
    REFRESH_TOKEN: "etrade_refresh_token",
    USER:          "etrade_user",
    EXPIRES_AT:    "etrade_expires_at",
}

export const authStore = {
    isAuthenticated: () => !!localStorage.getItem('etrade_access_token'),
    getRole: () => localStorage.getItem('etrade_role'),
    getUsername: () => localStorage.getItem('etrade_username'),
    getToken: () => localStorage.getItem('etrade_access_token'),
    hasRole: (...roles) => roles.includes(localStorage.getItem('etrade_role')),
}
