import { useMemo, useRef, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import {
    Bell,
    CalendarDays,
    Check,
    Globe,
    Moon,
    Search,
    Sun,
    X,
} from "lucide-react"
import { useLanguage } from "../../i18n/LanguageContext"

const PAGE_KEYS = {
    "/dashboard": "page.dashboard",
    "/analyse": "page.analysis",
    "/reglement": "page.settlement",
    "/admin": "page.admin",
    "/reports": "page.reports",
    "/export/bill-purchase": "nav.billPurchase",
    "/export/bill-purchase/create": "page.createRequest",
    "/export/bill-discount": "nav.billDiscount",
    "/remise": "nav.remise",
    "/garantie": "nav.guarantee",
    "/lc": "nav.lc",
    "/payment": "nav.payment",
    "/demandes": "nav.requests",
    "/urgentes": "nav.urgent",
    "/traites": "nav.bills",
    "/users": "nav.users",
    "/config": "nav.config",
}

const LANGUAGE_OPTIONS = [
    { code: "FR", labelKey: "language.fr" },
    { code: "EN", labelKey: "language.en" },
    { code: "AR", labelKey: "language.ar" },
]

function getCurrentPageKey(pathname) {
    return (
        PAGE_KEYS[pathname] ||
        Object.entries(PAGE_KEYS).find(([path]) => pathname.startsWith(path))?.[1] ||
        "page.dashboard"
    )
}

export default function Header() {
    const navigate = useNavigate()
    const location = useLocation()
    const headerRef = useRef(null)

    const { language, setLanguage, t, locale } = useLanguage()

    const [activeMenu, setActiveMenu] = useState(null)
    const [darkMode, setDarkMode] = useState(() => localStorage.getItem("etrade_theme") === "dark")
    const [searchQuery, setSearchQuery] = useState("")
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            titleKey: "notif.draftSaved.title",
            messageKey: "notif.draftSaved.message",
            timeKey: "notif.now",
            read: false,
        },
        {
            id: 2,
            titleKey: "notif.pending.title",
            messageKey: "notif.pending.message",
            timeKey: "notif.today",
            read: false,
        },
        {
            id: 3,
            titleKey: "notif.financed.title",
            messageKey: "notif.financed.message",
            timeKey: "notif.yesterday",
            read: true,
        },
    ])

    const title = t(getCurrentPageKey(location.pathname))

    const searchItems = useMemo(() => {
        return [
            { label: t("nav.dashboard"), path: "/dashboard", description: t("search.dashboard.desc") },
            { label: t("page.createRequest"), path: "/export/bill-purchase/create", description: t("search.createBillPurchase.desc") },
            { label: t("nav.billPurchase"), path: "/export/bill-purchase", description: t("search.billPurchase.desc") },
            { label: t("nav.billDiscount"), path: "/export/bill-discount", description: t("search.billDiscount.desc") },
            { label: t("nav.remise"), path: "/remise", description: t("search.remise.desc") },
            { label: t("nav.guarantee"), path: "/garantie", description: t("search.guarantee.desc") },
            { label: t("nav.lc"), path: "/lc", description: t("search.lc.desc") },
            { label: t("nav.payment"), path: "/payment", description: t("search.payment.desc") },
            { label: t("nav.reports"), path: "/reports", description: t("search.reports.desc") },
        ]
    }, [t])

    const unreadCount = notifications.filter((item) => !item.read).length

    const filteredSearchItems = useMemo(() => {
        const query = searchQuery.trim().toLowerCase()
        if (!query) return searchItems

        return searchItems.filter((item) =>
            item.label.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.path.toLowerCase().includes(query)
        )
    }, [searchQuery, searchItems])

    const toggleMenu = (menu) => {
        setActiveMenu((current) => (current === menu ? null : menu))
    }

    const goToResult = (path) => {
        navigate(path)
        setSearchQuery("")
        setActiveMenu(null)
    }

    const toggleDarkMode = () => {
        setDarkMode((previous) => {
            const next = !previous
            localStorage.setItem("etrade_theme", next ? "dark" : "light")
            document.documentElement.classList.toggle("dark-theme", next)
            return next
        })
    }

    const markAllAsRead = () => {
        setNotifications((previous) =>
            previous.map((item) => ({
                ...item,
                read: true,
            }))
        )
    }

    const today = new Date()

    return (
        <header className="app-header professional-header" ref={headerRef}>
            <div className="breadcrumb">
                <span>{t("header.home")}</span>
                <span className="breadcrumb-separator">›</span>
                <strong>{title}</strong>
            </div>

            <div className="header-actions">
                <div className="header-menu">
                    <button
                        type="button"
                        className={`header-btn ${activeMenu === "language" ? "is-active" : ""}`}
                        onClick={() => toggleMenu("language")}
                    >
                        <Globe size={16} />
                        <span>{language}</span>
                    </button>

                    {activeMenu === "language" && (
                        <div className="header-menu-panel header-menu-small">
                            <div className="menu-panel-title">{t("language.title")}</div>

                            {LANGUAGE_OPTIONS.map((item) => (
                                <button
                                    key={item.code}
                                    type="button"
                                    className="menu-option"
                                    onClick={() => {
                                        setLanguage(item.code)
                                        setActiveMenu(null)
                                    }}
                                >
                                    <span>{t(item.labelKey)}</span>
                                    {language === item.code && <Check size={15} />}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="header-menu">
                    <button
                        type="button"
                        className={`header-btn ${activeMenu === "search" ? "is-active" : ""}`}
                        onClick={() => toggleMenu("search")}
                    >
                        <Search size={16} />
                    </button>

                    {activeMenu === "search" && (
                        <div className="header-menu-panel search-panel">
                            <div className="quick-search-box">
                                <Search size={17} />
                                <input
                                    autoFocus
                                    value={searchQuery}
                                    onChange={(event) => setSearchQuery(event.target.value)}
                                    placeholder={t("header.searchPlaceholder")}
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter" && filteredSearchItems.length > 0) {
                                            goToResult(filteredSearchItems[0].path)
                                        }
                                        if (event.key === "Escape") {
                                            setActiveMenu(null)
                                        }
                                    }}
                                />

                                {searchQuery && (
                                    <button type="button" onClick={() => setSearchQuery("")}>
                                        <X size={15} />
                                    </button>
                                )}
                            </div>

                            <div className="quick-search-results">
                                {filteredSearchItems.length === 0 ? (
                                    <div className="empty-popover-message">
                                        {t("header.noResult")}
                                    </div>
                                ) : (
                                    filteredSearchItems.map((item) => (
                                        <button
                                            key={item.path}
                                            type="button"
                                            className="quick-search-item"
                                            onClick={() => goToResult(item.path)}
                                        >
                                            <strong>{item.label}</strong>
                                            <span>{item.description}</span>
                                        </button>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <button type="button" className="header-btn" onClick={toggleDarkMode}>
                    {darkMode ? <Sun size={16} /> : <Moon size={16} />}
                </button>

                <div className="header-menu">
                    <button
                        type="button"
                        className={`header-date ${activeMenu === "date" ? "is-active" : ""}`}
                        onClick={() => toggleMenu("date")}
                    >
                        <CalendarDays size={16} />
                        <span>
                            {today.toLocaleDateString(locale, {
                                day: "2-digit",
                                month: "long",
                                year: "numeric",
                            })}
                        </span>
                    </button>

                    {activeMenu === "date" && (
                        <div className="header-menu-panel date-panel">
                            <div className="date-card">
                                <span>
                                    {today.toLocaleDateString(locale, {
                                        weekday: "long",
                                    })}
                                </span>
                                <strong>{today.getDate()}</strong>
                                <small>
                                    {today.toLocaleDateString(locale, {
                                        month: "long",
                                        year: "numeric",
                                    })}
                                </small>
                            </div>

                            <div className="date-info-list">
                                <div>
                                    <span>{t("header.localTime")}</span>
                                    <strong>
                                        {today.toLocaleTimeString(locale, {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })}
                                    </strong>
                                </div>

                                <div>
                                    <span>{t("header.status")}</span>
                                    <strong>{t("header.activeDay")}</strong>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="header-menu">
                    <button
                        type="button"
                        className={`header-btn notification-btn ${activeMenu === "notifications" ? "is-active" : ""}`}
                        onClick={() => toggleMenu("notifications")}
                    >
                        <Bell size={16} />
                        {unreadCount > 0 && <span className="notification-dot" />}
                    </button>

                    {activeMenu === "notifications" && (
                        <div className="header-menu-panel notification-panel">
                            <div className="notification-panel-head">
                                <div>
                                    <strong>{t("header.notifications")}</strong>
                                    <span>{t("header.unread", { count: unreadCount })}</span>
                                </div>

                                {unreadCount > 0 && (
                                    <button type="button" onClick={markAllAsRead}>
                                        {t("header.markAllRead")}
                                    </button>
                                )}
                            </div>

                            <div className="notification-list">
                                {notifications.map((notification) => (
                                    <div
                                        key={notification.id}
                                        className={`notification-item ${notification.read ? "" : "unread"}`}
                                    >
                                        <div className="notification-marker" />

                                        <div>
                                            <strong>{t(notification.titleKey)}</strong>
                                            <p>{t(notification.messageKey)}</p>
                                            <span>{t(notification.timeKey)}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    )
}