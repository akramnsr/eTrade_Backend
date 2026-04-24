import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import { authStore } from "../../store/authStore"
import logo from "../../assets/logo.png"

const NAV_EXPORTATEUR = [
    { icon: "grid", label: "Tableau de bord", path: "/dashboard" },
    { icon: "file-text", label: "Remise Documentaire", path: "/remise" },
    { icon: "trending-up", label: "Export", path: "/export", children: [
            { label: "Bill Purchase", path: "/export/bill-purchase" },
            { label: "Bill Discount", path: "/export/bill-discount" },
        ]},
    { icon: "plus-square", label: "Créer", path: "/create" },
    { icon: "shield", label: "Garantie bancaire", path: "/garantie" },
    { icon: "credit-card", label: "Lettre de crédit", path: "/lc" },
    { icon: "dollar-sign", label: "Ordre de paiement", path: "/payment" },
    { icon: "bar-chart-2", label: "Rapports", path: "/reports" },
]

const NAV_BANQUE = [
    { icon: "grid", label: "Tableau de bord", path: "/dashboard" },
    { icon: "inbox", label: "Demandes à traiter", path: "/demandes" },
    { icon: "alert-circle", label: "Demandes urgentes", path: "/urgentes" },
    { icon: "file-text", label: "Traites", path: "/traites" },
    { icon: "bar-chart-2", label: "Rapports", path: "/reports" },
]

const NAV_ADMIN = [
    { icon: "grid", label: "Tableau de bord", path: "/dashboard" },
    { icon: "users", label: "Utilisateurs", path: "/users" },
    { icon: "settings", label: "Configuration", path: "/config" },
    { icon: "bar-chart-2", label: "Rapports", path: "/reports" },
]

function Icon({ name, size = 16, color = "currentColor" }) {
    const icons = {
        "grid": <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>,
        "file-text": <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></>,
        "trending-up": <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
        "plus-square": <><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></>,
        "shield": <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>,
        "credit-card": <><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></>,
        "dollar-sign": <><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></>,
        "bar-chart-2": <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
        "inbox": <><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></>,
        "alert-circle": <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
        "users": <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
        "settings": <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
        "log-out": <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
        "chevron-right": <polyline points="9 18 15 12 9 6"/>,
        "chevron-down": <polyline points="6 9 12 15 18 9"/>,
        "bell": <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>,
        "search": <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
        "sun": <><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></>,
        "moon": <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>,
        "globe": <><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></>,
    }
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
             stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {icons[name]}
        </svg>
    )
}

export { Icon }

export default function AppLayout({ children }) {
    const navigate = useNavigate()
    const location = useLocation()
    const { logout } = useAuth()
    const role = authStore.getRole()
    const username = authStore.getUsername()
    const [expandedMenus, setExpandedMenus] = useState({})
    const [darkMode, setDarkMode] = useState(false)

    const navItems = role === 'BANQUE_EXPORTATEUR' || role === 'BANQUE_IMPORTATEUR'
        ? NAV_BANQUE
        : role === 'ADMINISTRATEUR'
            ? NAV_ADMIN
            : NAV_EXPORTATEUR

    const roleLabel = {
        EXPORTATEUR: 'Exportateur',
        BANQUE_EXPORTATEUR: 'Banque Export.',
        BANQUE_IMPORTATEUR: 'Banque Import.',
        ADMINISTRATEUR: 'Administrateur',
    }[role] || role

    const roleColor = {
        EXPORTATEUR: '#22c55e',
        BANQUE_EXPORTATEUR: '#3b82f6',
        BANQUE_IMPORTATEUR: '#8b5cf6',
        ADMINISTRATEUR: '#f59e0b',
    }[role] || '#94a3b8'

    const initials = username ? username.slice(0, 2).toUpperCase() : 'U'

    const isActive = (path) => location.pathname === path ||
        (path !== '/dashboard' && location.pathname.startsWith(path))

    return (
        <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', fontFamily: "'DM Sans', system-ui, sans-serif" }}>

            {/* SIDEBAR */}
            <aside style={{
                width: 220,
                background: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                height: '100vh',
                flexShrink: 0,
                borderRight: '1px solid rgba(255,255,255,0.04)',
            }}>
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

                {/* Nav */}
                <nav style={{ flex: 1, padding: '10px 8px', overflowY: 'auto' }}>
                    {navItems.map(item => {
                        const active = isActive(item.path)
                        const hasChildren = item.children?.length > 0
                        const expanded = expandedMenus[item.path]

                        return (
                            <div key={item.path}>
                                <button
                                    onClick={() => {
                                        if (hasChildren) {
                                            setExpandedMenus(p => ({ ...p, [item.path]: !p[item.path] }))
                                        } else {
                                            navigate(item.path)
                                        }
                                    }}
                                    style={{
                                        width: '100%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 9,
                                        padding: '8px 10px',
                                        borderRadius: 7,
                                        border: 'none',
                                        background: active ? 'rgba(34,197,94,0.1)' : 'transparent',
                                        color: active ? '#22c55e' : '#94a3b8',
                                        cursor: 'pointer',
                                        marginBottom: 1,
                                        fontSize: 13,
                                        fontWeight: active ? 600 : 400,
                                        fontFamily: 'inherit',
                                        textAlign: 'left',
                                        position: 'relative',
                                        transition: 'all 0.15s',
                                    }}
                                    onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
                                    onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}
                                >
                                    {active && (
                                        <div style={{
                                            position: 'absolute', left: 0, top: '15%',
                                            height: '70%', width: 3,
                                            borderRadius: '0 3px 3px 0',
                                            background: '#22c55e',
                                        }} />
                                    )}
                                    <Icon name={item.icon} size={15} color={active ? '#22c55e' : '#64748b'} />
                                    <span style={{ flex: 1 }}>{item.label}</span>
                                    {hasChildren && (
                                        <Icon name={expanded ? 'chevron-down' : 'chevron-right'} size={13} color="#475569" />
                                    )}
                                </button>

                                {/* Children */}
                                {hasChildren && expanded && (
                                    <div style={{ paddingLeft: 28, marginBottom: 4 }}>
                                        {item.children.map(child => (
                                            <button
                                                key={child.path}
                                                onClick={() => navigate(child.path)}
                                                style={{
                                                    width: '100%',
                                                    display: 'block',
                                                    padding: '6px 10px',
                                                    borderRadius: 6,
                                                    border: 'none',
                                                    background: isActive(child.path) ? 'rgba(34,197,94,0.08)' : 'transparent',
                                                    color: isActive(child.path) ? '#22c55e' : '#64748b',
                                                    cursor: 'pointer',
                                                    fontSize: 12.5,
                                                    fontFamily: 'inherit',
                                                    textAlign: 'left',
                                                }}
                                            >
                                                {child.label}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </nav>

                {/* User footer */}
                <div style={{
                    padding: '12px 8px',
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 9,
                        padding: '8px 10px',
                        borderRadius: 8,
                        background: 'rgba(255,255,255,0.03)',
                    }}>
                        <div style={{
                            width: 32, height: 32, borderRadius: '50%',
                            background: `linear-gradient(135deg, ${roleColor}40, ${roleColor})`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 12, fontWeight: 700, color: '#fff', flexShrink: 0,
                        }}>
                            {initials}
                        </div>
                        <div style={{ flex: 1, overflow: 'hidden' }}>
                            <div style={{ color: '#e2e8f0', fontSize: 12.5, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {username || 'Utilisateur'}
                            </div>
                            <div style={{ fontSize: 10, color: roleColor, fontWeight: 600 }}>
                                {roleLabel}
                            </div>
                        </div>
                        <button
                            onClick={logout}
                            title="Déconnexion"
                            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, borderRadius: 4, flexShrink: 0 }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'none'}
                        >
                            <Icon name="log-out" size={14} color="#475569" />
                        </button>
                    </div>
                </div>
            </aside>

            {/* MAIN */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

                {/* HEADER */}
                <header style={{
                    height: 56,
                    background: '#fff',
                    borderBottom: '1px solid #f1f5f9',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 24px',
                    gap: 12,
                    flexShrink: 0,
                }}>
                    {/* Breadcrumb */}
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#94a3b8' }}>
                        <span>Accueil</span>
                        <span>›</span>
                        <span style={{ color: '#1e293b', fontWeight: 500 }}>
                            {navItems.find(n => isActive(n.path))?.label || 'Tableau de bord'}
                        </span>
                    </div>

                    {/* Right actions */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        {/* Lang */}
                        <button style={headerBtnStyle}>
                            <Icon name="globe" size={15} color="#64748b" />
                            <span style={{ fontSize: 12, color: '#64748b' }}>FR</span>
                        </button>

                        {/* Search */}
                        <button style={headerBtnStyle}>
                            <Icon name="search" size={15} color="#64748b" />
                        </button>

                        {/* Dark mode */}
                        <button style={headerBtnStyle} onClick={() => setDarkMode(d => !d)}>
                            <Icon name={darkMode ? 'sun' : 'moon'} size={15} color="#64748b" />
                        </button>

                        {/* Date */}
                        <div style={{
                            padding: '5px 12px',
                            background: '#f8fafc',
                            borderRadius: 8,
                            fontSize: 12,
                            color: '#475569',
                            border: '1px solid #e2e8f0',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                        }}>
                            📅 {new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })}
                        </div>

                        {/* Bell */}
                        <button style={{ ...headerBtnStyle, position: 'relative' }}>
                            <Icon name="bell" size={15} color="#64748b" />
                            <div style={{
                                position: 'absolute', top: 4, right: 4,
                                width: 7, height: 7, borderRadius: '50%',
                                background: '#ef4444', border: '1.5px solid #fff',
                            }} />
                        </button>
                    </div>
                </header>

                {/* PAGE CONTENT */}
                <main style={{
                    flex: 1,
                    overflow: 'auto',
                    background: '#f1f5f9',
                    padding: 24,
                }}>
                    {children}
                </main>
            </div>
        </div>
    )
}

const headerBtnStyle = {
    display: 'flex', alignItems: 'center', gap: 4,
    padding: '6px 10px', background: 'none',
    border: '1px solid transparent', borderRadius: 8,
    cursor: 'pointer', transition: 'all 0.15s',
}