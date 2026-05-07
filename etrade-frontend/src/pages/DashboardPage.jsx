import AppLayout from "../components/layout/AppLayout"
import DashboardExportateur from "../components/dashboard/DashboardExportateur"
import DashboardBanque from "../components/dashboard/DashboardBanque"
import { authStore } from "../store/authStore"
import { ROLES } from "../utils/roleUtils"

export default function DashboardPage() {
    const role = authStore.getRole()

    const renderDashboard = () => {
        switch (role) {
            case ROLES.EXPORTATEUR:
                return <DashboardExportateur />

            case ROLES.BANQUE_EXPORTATEUR:
            case ROLES.BANQUE_IMPORTATEUR:
                return <DashboardBanque />

            case ROLES.ADMINISTRATEUR:
                return <DashboardAdmin />

            default:
                return <DashboardExportateur />
        }
    }

    return (
        <AppLayout>
            {renderDashboard()}
        </AppLayout>
    )
}

function DashboardAdmin() {
    const stats = [
        { icon: "👥", label: "Utilisateurs actifs", value: "47", color: "#3b82f6" },
        { icon: "📊", label: "Opérations totales", value: "1 284", color: "#22c55e" },
        { icon: "💰", label: "Volume financé", value: "45.2M MAD", color: "#8b5cf6" },
        { icon: "⚙️", label: "Services actifs", value: "6/6", color: "#f59e0b" },
    ]

    return (
        <div>
            <div className="page-header">
                <div>
                    <h1>Administration</h1>
                    <p>Vue d’ensemble du système eTrade.</p>
                </div>
            </div>

            <div className="stats-grid">
                {stats.map((stat) => (
                    <div className="stat-card" key={stat.label}>
                        <div className="stat-icon">{stat.icon}</div>
                        <div>
                            <p>{stat.label}</p>
                            <strong style={{ color: stat.color }}>{stat.value}</strong>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}