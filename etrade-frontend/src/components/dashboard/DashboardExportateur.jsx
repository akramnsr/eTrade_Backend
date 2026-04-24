import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { authStore } from "../../store/authStore"

const STATUS_CONFIG = {
    DRAFT:        { label: 'Brouillon',    color: '#f59e0b', bg: '#fef3c7' },
    SUBMITTED:    { label: 'En attente',   color: '#3b82f6', bg: '#dbeafe' },
    IN_ANALYSIS:  { label: 'En analyse',   color: '#8b5cf6', bg: '#ede9fe' },
    APPROVED:     { label: 'Approuvée',    color: '#22c55e', bg: '#dcfce7' },
    REJECTED:     { label: 'Rejetée',      color: '#ef4444', bg: '#fee2e2' },
    FINANCED:     { label: 'Financée',     color: '#14b8a6', bg: '#ccfbf1' },
    SETTLED:      { label: 'Réglée',       color: '#3b82f6', bg: '#dbeafe' },
}

const MOCK_DEMANDES = [
    { id: 'REQ-003', date: '26 Feb 2026', amount: '150 000 MAD', paid: false, status: 'DRAFT' },
    { id: 'REQ-002', date: '03 Nov 2025', amount: '320 000 MAD', paid: false, status: 'SUBMITTED' },
    { id: 'REQ-001', date: '12 Sep 2025', amount: '240 000 MAD', paid: true,  status: 'FINANCED' },
]

function StatCard({ icon, label, value, trend, trendUp, color }) {
    return (
        <div style={{
            background: '#fff',
            borderRadius: 12,
            padding: '20px 22px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
            border: '1px solid #f1f5f9',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 14,
        }}>
            <div style={{
                width: 42, height: 42, borderRadius: 10,
                background: color + '18',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, flexShrink: 0,
            }}>
                {icon}
            </div>
            <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 4 }}>{label}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: '#0f172a', lineHeight: 1.2 }}>{value}</div>
                {trend && (
                    <div style={{
                        fontSize: 11, marginTop: 4, fontWeight: 600,
                        color: trendUp ? '#22c55e' : '#ef4444',
                    }}>
                        {trendUp ? '↑' : '↓'} {trend}
                    </div>
                )}
            </div>
        </div>
    )
}

function StatusBadge({ status }) {
    const cfg = STATUS_CONFIG[status] || { label: status, color: '#94a3b8', bg: '#f1f5f9' }
    return (
        <span style={{
            display: 'inline-block',
            padding: '4px 10px',
            borderRadius: 20,
            fontSize: 11,
            fontWeight: 700,
            background: cfg.bg,
            color: cfg.color,
        }}>
            {cfg.label}
        </span>
    )
}

export default function DashboardExportateur() {
    const navigate = useNavigate()
    const username = authStore.getUsername()
    const [search, setSearch] = useState('')

    const filtered = MOCK_DEMANDES.filter(d =>
        d.id.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>

            {/* Page header */}
            <div style={{ marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                    <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>
                        Tableau de Bord
                    </h1>
                    <p style={{ color: '#94a3b8', fontSize: 13 }}>
                        Bienvenue, <strong style={{ color: '#475569' }}>{username}</strong> — voici un aperçu de vos activités
                    </p>
                </div>
                <button
                    onClick={() => navigate('/export/bill-purchase/create')}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        padding: '10px 18px',
                        background: 'linear-gradient(135deg, #1e3c72, #2a5298)',
                        color: '#fff', border: 'none', borderRadius: 10,
                        fontSize: 13, fontWeight: 600, cursor: 'pointer',
                        boxShadow: '0 4px 12px rgba(30,60,114,0.25)',
                        fontFamily: 'inherit',
                    }}
                >
                    + Nouvelle Demande
                </button>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
                <StatCard icon="📋" label="En attente" value="12" trend="3% par rapport au mois dernier" trendUp={false} color="#f59e0b" />
                <StatCard icon="✅" label="Approuvées" value="20" trend="2% par rapport au mois dernier" trendUp={true} color="#22c55e" />
                <StatCard icon="💰" label="Montant financé" value="2 502 067 MAD" trend="5% par rapport au mois dernier" trendUp={true} color="#3b82f6" />
                <StatCard icon="📈" label="Taux d'approbation" value="89%" trend="2% par rapport au mois dernier" trendUp={true} color="#8b5cf6" />
            </div>

            {/* Draft resume banner */}
            <div style={{
                background: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: 12,
                padding: '14px 20px',
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
            }}>
                <div style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: '#fef3c7',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                }}>
                    📝
                </div>
                <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: '#475569' }}>
                        Continuer la modification
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#0f172a' }}>
                        Demande d'escompte #REQ-003
                    </div>
                </div>
                <button
                    onClick={() => navigate('/export/bill-purchase/REQ-003')}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        padding: '7px 14px',
                        background: '#f8fafc', border: '1px solid #e2e8f0',
                        borderRadius: 8, fontSize: 12, fontWeight: 600,
                        color: '#1e3c72', cursor: 'pointer', fontFamily: 'inherit',
                    }}
                >
                    ouvrir le brouillon →
                </button>
            </div>

            {/* Demandes table */}
            <div style={{
                background: '#fff',
                borderRadius: 14,
                border: '1px solid #f1f5f9',
                boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                overflow: 'hidden',
            }}>
                {/* Table header */}
                <div style={{
                    padding: '16px 20px',
                    borderBottom: '1px solid #f1f5f9',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                }}>
                    <div style={{ flex: 1 }}>
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search..."
                            style={{
                                padding: '8px 14px',
                                border: '1.5px solid #e2e8f0',
                                borderRadius: 8, fontSize: 13,
                                color: '#0f172a', outline: 'none',
                                fontFamily: 'inherit', width: 240,
                                background: '#f8fafc',
                            }}
                        />
                    </div>
                    <button style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        padding: '8px 14px', background: '#f8fafc',
                        border: '1.5px solid #e2e8f0', borderRadius: 8,
                        fontSize: 13, cursor: 'pointer', color: '#475569',
                        fontFamily: 'inherit',
                    }}>
                        🔽 Filter
                    </button>
                    <button
                        onClick={() => navigate('/export/bill-purchase/create')}
                        style={{
                            padding: '8px 16px',
                            background: '#0f172a', color: '#fff',
                            border: 'none', borderRadius: 8,
                            fontSize: 13, fontWeight: 600,
                            cursor: 'pointer', fontFamily: 'inherit',
                        }}
                    >
                        + New Appointment
                    </button>
                </div>

                {/* Rows */}
                {filtered.map((d, i) => (
                    <div
                        key={d.id}
                        onClick={() => navigate(`/export/bill-purchase/${d.id}`)}
                        style={{
                            display: 'flex', alignItems: 'center',
                            padding: '14px 20px',
                            borderBottom: i < filtered.length - 1 ? '1px solid #f8fafc' : 'none',
                            cursor: 'pointer',
                            transition: 'background 0.1s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                        onMouseLeave={e => e.currentTarget.style.background = '#fff'}
                    >
                        <div style={{ flex: 1, fontWeight: 600, color: '#1e293b', fontSize: 14 }}>
                            {d.id}
                        </div>
                        <div style={{ width: 140, fontSize: 13, color: '#64748b' }}>{d.date}</div>
                        <div style={{ width: 160, fontSize: 13, color: '#1e293b', fontWeight: 500 }}>
                            {d.amount}
                            <span style={{
                                marginLeft: 8, fontSize: 11,
                                color: d.paid ? '#22c55e' : '#94a3b8',
                            }}>
                                · {d.paid ? 'Payé' : 'Non Payé'}
                            </span>
                        </div>
                        <div style={{ width: 120 }}>
                            <StatusBadge status={d.status} />
                        </div>
                        <div style={{ width: 32 }}>
                            <button
                                onClick={e => { e.stopPropagation() }}
                                style={{
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    fontSize: 18, color: '#94a3b8', padding: '2px 6px',
                                }}
                            >
                                ⋮
                            </button>
                        </div>
                    </div>
                ))}

                {/* Pagination */}
                <div style={{
                    padding: '14px 20px',
                    borderTop: '1px solid #f1f5f9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: 6,
                }}>
                    {['‹', '1', '2', '3', '...', '10', '›'].map((p, i) => (
                        <button key={i} style={{
                            width: 32, height: 32,
                            borderRadius: 8,
                            border: p === '1' ? 'none' : '1px solid #e2e8f0',
                            background: p === '1' ? '#0f172a' : 'transparent',
                            color: p === '1' ? '#fff' : '#64748b',
                            fontSize: 13, cursor: 'pointer',
                            fontFamily: 'inherit',
                        }}>
                            {p}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}