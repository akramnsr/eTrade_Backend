import AppLayout from "../components/layout/AppLayout"
import DashboardExportateur from "../components/dashboard/DashboardExportateur"
import DashboardBanque from "../components/dashboard/DashboardBanque"
import { authStore } from "../store/authStore"

export default function DashboardPage() {
    const role = authStore.getRole()

    const renderDashboard = () => {
        switch (role) {
            case 'EXPORTATEUR':
                return <DashboardExportateur />
            case 'BANQUE_EXPORTATEUR':
            case 'BANQUE_IMPORTATEUR':
                return <DashboardBanque />
            case 'ADMINISTRATEUR':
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
    return (
        <div style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
            <div style={{ marginBottom: 24 }}>
                <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>
                    Administration
                </h1>
                <p style={{ color: '#94a3b8', fontSize: 13 }}>Vue d'ensemble du système eTrade</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
                {[
                    { icon: '👥', label: 'Utilisateurs actifs', value: '47', color: '#3b82f6' },
                    { icon: '📊', label: 'Opérations totales', value: '1 284', color: '#22c55e' },
                    { icon: '💰', label: 'Volume financé', value: '45.2M MAD', color: '#8b5cf6' },
                    { icon: '⚙️', label: 'Services actifs', value: '6/6', color: '#f59e0b' },
                ].map(s => (
                    <div key={s.label} style={{
                        background: '#fff', borderRadius: 12,
                        padding: '20px 22px', border: '1px solid #f1f5f9',
                        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                    }}>
                        <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
                        <div style={{ fontSize: 24, fontWeight: 700, color: s.color }}>{s.value}</div>
                        <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>{s.label}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}