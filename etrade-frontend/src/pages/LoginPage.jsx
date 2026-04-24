import { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import { authStore } from "../store/authStore"
import logo from "../assets/logo.png"

export default function LoginPage() {
    const navigate = useNavigate()
    const location = useLocation()
    const { login, loading, error, clearError } = useAuth()

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)

    useEffect(() => {
        if (authStore.isAuthenticated()) {
            const from = location.state?.from?.pathname || "/dashboard"
            navigate(from, { replace: true })
        }
    }, [navigate, location])

    const handleSubmit = async (e) => {
        e.preventDefault()
        clearError()
        if (!username.trim() || !password.trim()) return
        await login(username.trim(), password)
    }

    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
            background: "#f8fafc",
        }}>
            {/* Left Panel — Branding */}
            <div style={{
                width: "45%",
                background: "linear-gradient(145deg, #0f2557 0%, #1e3c72 50%, #1a5276 100%)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "48px",
                position: "relative",
                overflow: "hidden",
            }}>
                {/* Background decoration */}
                <div style={{
                    position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none"
                }}>
                    <div style={{
                        position: "absolute", top: "-80px", right: "-80px",
                        width: 320, height: 320, borderRadius: "50%",
                        background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.12)"
                    }}/>
                    <div style={{
                        position: "absolute", bottom: "15%", left: "-60px",
                        width: 220, height: 220, borderRadius: "50%",
                        background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)"
                    }}/>
                    <div style={{
                        position: "absolute", top: "40%", right: "10%",
                        width: 120, height: 120, borderRadius: "50%",
                        background: "rgba(34,197,94,0.05)"
                    }}/>
                    {/* Grid lines */}
                    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04 }}>
                        <defs>
                            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                </div>

                {/* Logo */}
                {/* Logo */}
                <div style={{
                    padding: '20px 16px 16px',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    <img src={logo} alt="logo" style={{ width: 100, height: 100, objectFit: 'contain' }} />
                </div>

                {/* Center content */}
                <div style={{ position: "relative" }}>
                    <div style={{
                        display: "inline-flex", alignItems: "center", gap: 8,
                        background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)",
                        borderRadius: 99, padding: "6px 14px", marginBottom: 28,
                    }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }}/>
                        <span style={{ color: "#86efac", fontSize: 12, fontWeight: 500 }}>
                            Plateforme sécurisée
                        </span>
                    </div>

                    <h1 style={{
                        color: "#fff", fontSize: 38, fontWeight: 700,
                        lineHeight: 1.15, letterSpacing: "-1px", marginBottom: 16,
                    }}>
                        Financement du<br />
                        <span style={{
                            background: "linear-gradient(90deg, #22c55e, #4ade80)",
                            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                        }}>
                            Commerce International
                        </span>
                    </h1>

                    <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 15, lineHeight: 1.7, maxWidth: 340 }}>
                        Gérez vos opérations d'export — achat de traites, escompte documentaire et financement à l'import — en toute sécurité.
                    </p>

                    {/* Stats */}
                    <div style={{ display: "flex", gap: 24, marginTop: 40 }}>
                        {[
                            { value: "500M+", label: "MAD financés" },
                            { value: "1 200+", label: "Opérations" },
                            { value: "99.9%", label: "Disponibilité" },
                        ].map(({ value, label }) => (
                            <div key={label}>
                                <div style={{ color: "#22c55e", fontWeight: 700, fontSize: 20 }}>{value}</div>
                                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, marginTop: 2 }}>{label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div style={{ color: "rgba(255,255,255,0.25)", fontSize: 12, position: "relative" }}>
                    © 2026 PortNet Digital Factory. Tous droits réservés.
                </div>
            </div>

            {/* Right Panel — Form */}
            <div style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "48px 40px",
            }}>
                <div style={{ width: "100%", maxWidth: 400 }}>

                    <div style={{ marginBottom: 36 }}>
                        <h2 style={{
                            fontSize: 26, fontWeight: 700, color: "#0f172a",
                            letterSpacing: "-0.5px", marginBottom: 8
                        }}>
                            Connexion
                        </h2>
                        <p style={{ color: "#94a3b8", fontSize: 14 }}>
                            Accédez à votre espace de trade finance
                        </p>
                    </div>

                    {/* Error */}
                    {error && (
                        <div style={{
                            display: "flex", alignItems: "flex-start", gap: 10,
                            background: "#fef2f2", border: "1px solid #fecaca",
                            borderRadius: 10, padding: "12px 14px", marginBottom: 20,
                        }}>
                            <svg width="16" height="16" viewBox="0 0 20 20" fill="#ef4444" style={{ flexShrink: 0, marginTop: 1 }}>
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                            </svg>
                            <span style={{ color: "#dc2626", fontSize: 13 }}>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate>
                        {/* Username */}
                        <div style={{ marginBottom: 18 }}>
                            <label style={{
                                display: "block", fontSize: 13, fontWeight: 600,
                                color: "#374151", marginBottom: 7
                            }}>
                                Identifiant
                            </label>
                            <div style={{ position: "relative" }}>
                                <div style={{
                                    position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                                    pointerEvents: "none",
                                }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                        <circle cx="12" cy="7" r="4"/>
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => { setUsername(e.target.value); clearError() }}
                                    placeholder="Votre identifiant"
                                    autoComplete="username"
                                    autoFocus
                                    disabled={loading}
                                    style={{
                                        width: "100%", padding: "12px 14px 12px 42px",
                                        fontSize: 14, border: "1.5px solid #e2e8f0",
                                        borderRadius: 10, background: "#f8fafc",
                                        color: "#0f172a", outline: "none",
                                        transition: "all 0.15s",
                                        opacity: loading ? 0.5 : 1,
                                        fontFamily: "inherit",
                                    }}
                                    onFocus={e => {
                                        e.target.style.borderColor = "#1e3c72"
                                        e.target.style.background = "#fff"
                                        e.target.style.boxShadow = "0 0 0 3px rgba(30,60,114,0.08)"
                                    }}
                                    onBlur={e => {
                                        e.target.style.borderColor = "#e2e8f0"
                                        e.target.style.background = "#f8fafc"
                                        e.target.style.boxShadow = "none"
                                    }}
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div style={{ marginBottom: 28 }}>
                            <label style={{
                                display: "block", fontSize: 13, fontWeight: 600,
                                color: "#374151", marginBottom: 7
                            }}>
                                Mot de passe
                            </label>
                            <div style={{ position: "relative" }}>
                                <div style={{
                                    position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                                    pointerEvents: "none",
                                }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                                    </svg>
                                </div>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => { setPassword(e.target.value); clearError() }}
                                    placeholder="Votre mot de passe"
                                    autoComplete="current-password"
                                    disabled={loading}
                                    style={{
                                        width: "100%", padding: "12px 44px 12px 42px",
                                        fontSize: 14, border: "1.5px solid #e2e8f0",
                                        borderRadius: 10, background: "#f8fafc",
                                        color: "#0f172a", outline: "none",
                                        transition: "all 0.15s",
                                        opacity: loading ? 0.5 : 1,
                                        fontFamily: "inherit",
                                    }}
                                    onFocus={e => {
                                        e.target.style.borderColor = "#1e3c72"
                                        e.target.style.background = "#fff"
                                        e.target.style.boxShadow = "0 0 0 3px rgba(30,60,114,0.08)"
                                    }}
                                    onBlur={e => {
                                        e.target.style.borderColor = "#e2e8f0"
                                        e.target.style.background = "#f8fafc"
                                        e.target.style.boxShadow = "none"
                                    }}
                                />
                                {/* Toggle show password */}
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(v => !v)}
                                    style={{
                                        position: "absolute", right: 14, top: "50%",
                                        transform: "translateY(-50%)", background: "none",
                                        border: "none", cursor: "pointer", padding: 0, color: "#94a3b8"
                                    }}
                                >
                                    {showPassword ? (
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                                            <line x1="1" y1="1" x2="23" y2="23"/>
                                        </svg>
                                    ) : (
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                                            <circle cx="12" cy="12" r="3"/>
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading || !username.trim() || !password.trim()}
                            style={{
                                width: "100%",
                                padding: "13px",
                                background: loading || !username.trim() || !password.trim()
                                    ? "#94a3b8"
                                    : "linear-gradient(135deg, #1e3c72, #2a5298)",
                                color: "#fff",
                                border: "none",
                                borderRadius: 10,
                                fontSize: 15,
                                fontWeight: 600,
                                cursor: loading || !username.trim() || !password.trim() ? "not-allowed" : "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 8,
                                transition: "all 0.2s",
                                boxShadow: "0 4px 14px rgba(30,60,114,0.3)",
                                fontFamily: "inherit",
                                letterSpacing: "0.2px",
                            }}
                        >
                            {loading ? (
                                <>
                                    <svg style={{ animation: "spin 1s linear infinite" }} width="16" height="16" viewBox="0 0 24 24" fill="none">
                                        <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="4"/>
                                        <path d="M4 12a8 8 0 018-8" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>
                                    </svg>
                                    Connexion en cours...
                                </>
                            ) : (
                                <>
                                    Se connecter
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <path d="M5 12h14M12 5l7 7-7 7"/>
                                    </svg>
                                </>
                            )}
                        </button>
                    </form>

                    {/* Security note */}
                    <div style={{
                        display: "flex", alignItems: "center", justifyContent: "center",
                        gap: 6, marginTop: 28, color: "#94a3b8", fontSize: 12
                    }}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                        </svg>
                        Connexion sécurisée via Keycloak — TLS 1.3
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                input::placeholder { color: #94a3b8; }
            `}</style>
        </div>
    )
}