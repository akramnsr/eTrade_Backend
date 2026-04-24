import axios from "axios"
import { authStore } from "../store/authStore"

// Avec le proxy Vite, /api → http://localhost:8080/api
// En production, pointer directement vers le Gateway
const apiClient = axios.create({
    baseURL: "/api/v1",
    timeout: 15000,
    headers: { "Content-Type": "application/json" },
})

// Injecter le token automatiquement
apiClient.interceptors.request.use(
    (config) => {
        const token = authStore.getAccessToken()
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error)
)

// Gérer le refresh automatique sur 401
let isRefreshing = false
let failedQueue = []

const processQueue = (error, token = null) => {
    failedQueue.forEach((p) => (error ? p.reject(error) : p.resolve(token)))
    failedQueue = []
}

apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config

        if (
            error.response?.status === 401 &&
            !originalRequest._retry &&
            !originalRequest.url.includes("/auth/")
        ) {
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject })
                })
                    .then((token) => {
                        originalRequest.headers.Authorization = `Bearer ${token}`
                        return apiClient(originalRequest)
                    })
                    .catch((err) => Promise.reject(err))
            }

            originalRequest._retry = true
            isRefreshing = true

            try {
                const refreshToken = authStore.getRefreshToken()
                if (!refreshToken) throw new Error("Pas de refresh token")

                const response = await axios.post("/api/v1/auth/refresh", { refreshToken })
                const newData = response.data.data
                authStore.save(newData)

                processQueue(null, newData.accessToken)
                originalRequest.headers.Authorization = `Bearer ${newData.accessToken}`
                return apiClient(originalRequest)
            } catch (refreshError) {
                processQueue(refreshError, null)
                authStore.clear()
                window.location.href = "/login"
                return Promise.reject(refreshError)
            } finally {
                isRefreshing = false
            }
        }

        return Promise.reject(error)
    }
)

export default apiClient