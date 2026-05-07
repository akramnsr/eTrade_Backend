import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import {
    BarChart2,
    ChevronDown,
    ChevronRight,
    CreditCard,
    DollarSign,
    FileText,
    Grid2X2,
    Inbox,
    LogOut,
    PlusSquare,
    Settings,
    Shield,
    TrendingUp,
    Users,
    AlertCircle,
} from "lucide-react"
import { useAuth } from "../../hooks/useAuth"
import { authStore } from "../../store/authStore"
import { getRoleColor, ROLES } from "../../utils/roleUtils"
import { useLanguage } from "../../i18n/LanguageContext"
import logo from "../../assets/logo.png"

const NAV_EXPORTATEUR = [
    { icon: Grid2X2, labelKey: "nav.dashboard", path: "/dashboard" },
    { icon: FileText, labelKey: "nav.remise", path: "/remise" },
    {
        icon: TrendingUp,
        labelKey: "nav.export",
        path: "/export",
        children: [
            { labelKey: "nav.billPurchase", path: "/export/bill-purchase" },
            { labelKey: "nav.billDiscount", path: "/export/bill-discount" },
        ],
    },
    { icon: PlusSquare, labelKey: "nav.create", path: "/export/bill-purchase/create" },
    { icon: Shield, labelKey: "nav.guarantee", path: "/garantie" },
    { icon: CreditCard, labelKey: "nav.lc", path: "/lc" },
    { icon: DollarSign, labelKey: "nav.payment", path: "/payment" },
    { icon: BarChart2, labelKey: "nav.reports", path: "/reports" },
]

const NAV_BANQUE = [
    { icon: Grid2X2, labelKey: "nav.dashboard", path: "/dashboard" },
    { icon: Inbox, labelKey: "nav.requests", path: "/demandes" },
    { icon: AlertCircle, labelKey: "nav.urgent", path: "/urgentes" },
    { icon: FileText, labelKey: "nav.bills", path: "/traites" },
    { icon: BarChart2, labelKey: "nav.reports", path: "/reports" },
]

const NAV_ADMIN = [
    { icon: Grid2X2, labelKey: "nav.dashboard", path: "/dashboard" },
    { icon: Users, labelKey: "nav.users", path: "/users" },
    { icon: Settings, labelKey: "nav.config", path: "/config" },
    { icon: BarChart2, labelKey: "nav.reports", path: "/reports" },
]

function getNavItems(role) {
    if (role === ROLES.ADMINISTRATEUR) return NAV_ADMIN
    if (role === ROLES.BANQUE_EXPORTATEUR || role === ROLES.BANQUE_IMPORTATEUR) return NAV_BANQUE
    return NAV_EXPORTATEUR
}

export default function Sidebar() {
    const navigate = useNavigate()
    const location = useLocation()
    const { logout } = useAuth()
    const { t } = useLanguage()

    const role = authStore.getRole()
    const username = authStore.getUsername()
    const roleColor = getRoleColor(role)
    const initials = username.slice(0, 2).toUpperCase()

    const [expanded, setExpanded] = useState({
        "/export": location.pathname.startsWith("/export"),
    })

    const navItems = getNavItems(role)

    const isActive = (path) => {
        if (path === "/dashboard") return location.pathname === "/dashboard"
        return location.pathname.startsWith(path)
    }

    return (
        <aside className="app-sidebar">
            <div className="sidebar-logo">
                <img src={logo} alt="eTrade" className="sidebar-logo-img" />
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => {
                    const Icon = item.icon
                    const active = isActive(item.path)
                    const hasChildren = item.children?.length > 0
                    const isExpanded = expanded[item.path]

                    return (
                        <div key={item.path} className="sidebar-nav-block">
                            <button
                                className={`sidebar-link ${active ? "active" : ""}`}
                                onClick={() => {
                                    if (hasChildren) {
                                        setExpanded((prev) => ({
                                            ...prev,
                                            [item.path]: !prev[item.path],
                                        }))
                                    } else {
                                        navigate(item.path)
                                    }
                                }}
                            >
                                <Icon size={16} />
                                <span>{t(item.labelKey)}</span>
                                {hasChildren && (
                                    isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />
                                )}
                            </button>

                            {hasChildren && isExpanded && (
                                <div className="sidebar-subnav">
                                    {item.children.map((child) => (
                                        <button
                                            key={child.path}
                                            className={`sidebar-sublink ${isActive(child.path) ? "active" : ""}`}
                                            onClick={() => navigate(child.path)}
                                        >
                                            {t(child.labelKey)}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )
                })}
            </nav>

            <div className="sidebar-user">
                <div
                    className="sidebar-user-avatar"
                    style={{ background: `linear-gradient(135deg, ${roleColor}66, ${roleColor})` }}
                >
                    {initials}
                </div>

                <div className="sidebar-user-info">
                    <div className="sidebar-user-name">{username}</div>
                    <div className="sidebar-user-role" style={{ color: roleColor }}>
                        {t(`role.${role}`)}
                    </div>
                </div>

                <button className="icon-btn" title="Déconnexion" onClick={logout}>
                    <LogOut size={15} />
                </button>
            </div>
        </aside>
    )
}