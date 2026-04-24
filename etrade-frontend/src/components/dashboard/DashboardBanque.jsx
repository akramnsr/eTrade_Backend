import { useState } from "react"
import { useNavigate } from "react-router-dom"

const STATUS_CONFIG = {
    DRAFT:        { label: 'Brouillon',          color: '#f59e0b', bg: '#fef3c7' },
    SUBMITTED:    { label: 'En validation doc.',  color: '#3b82f6', bg: '#dbeafe' },
    IN_ANALYSIS:  { label: 'En analyse',          color: '#8b5cf6', bg: '#ede9fe' },
    APPROVED:     { label: 'Approuvée',           color: '#22c55e', bg: '#dcfce7' },
    REJECTED:     { label: 'Rejetée',             color: '#ef4444', bg: '#fee2e2' },
    FINANCED:     { label: 'Financée',            color: '#14b8a6', bg: '#ccfbf1' },
}

const MOCK_DEMANDES = [
    {
        id: 'REQ-2026-005',
        company: 'EXPORT MAROC TEXTILE SA',
        amount: '750 000 EUR',
        date: '02/02/2026',
        status: 'SUBMITTED',
        urgent: true,
        type: 'Bill Purchase',
    },
    {
        id: 'REQ-2026-004',
        company: 'ATLAS PHOSPHATES EXPORT',
        amount: '1 200 000 USD',
        date: '01/02/2026',
        status: 'IN_ANALYSIS',
        urgent: false,
        type: 'Bill Purchase',
    },
    {
        id: 'REQ-2026-003',
        company: 'MAROC AGRO EXPORT SARL',
        amount: '320 000 EUR',
        date: '28/01/2026',
        status: 'IN_ANALYSIS',
        urgent: false,
        type: 'Bill Discount',
    },
    {
        id: 'REQ-2026-002',
        company: 'CASABLANCA TEXTILE GROUP',
        amount: '480 000 USD',
        date: '25/01/2026',
        status: 'APPROVED',
        urgent: false,
        type: 'Bill Purchase',
    },
]

const STATS = [
    { icon: '📋', label: 'Total', value: '5', color: '#64748b', bg: '#f1f5f9' },
    { icon: '⏳', label: 'En attente', value: '1', color: '#f59e0b', bg: '#fef3c7' },
    { icon: '✅', label: 'Approuvées', value: '1', color: '#22c55e', bg: '#dcfce7' },
    { icon: '✔️', label: 'Complétées', value: '3', color: '#3b82f6', bg: '#dbeafe' },
    { icon: '❌', label: 'Annulées', value: '0', color: '#ef4444', bg: '#fee2e2' },
]

function StatusBadge({ status }) {
    const cfg = STATUS_CONFIG[status] || { label: status, color: '#94a3b8', bg: '#f1f5f9' }
    return (
        <span style={{
            display: 'inline-block',
            padding: '4px 10px', borderRadius: 20,
            fontSize: 11, fontWeight: 700,
            background: cfg.bg, color: cfg.color,
        }}>
            {cfg.label}
        </span>
    )
}

export default function DashboardBanque() {
    const navigate = useNavigate()
    const [activeView, setActiveView] = useState('list')

    return (
        <div style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>

            {/* Header */}
            <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                    <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>
                        Tableau de Bord — Banque
                    </h1>
                    <p style={{ color: '#94a3b8', fontSize: 13 }}>
                        Gestion des demandes de financement export
                    </p>
                </div>
            </div>

            {/* Stats bar */}
            <div style={{
                display: 'flex', gap: 12, marginBottom: 20,
            }}>
                {STATS.map(s => (
                    <div key={s.label} style={{
                        flex: 1,
                        background: '#fff',
                        borderRadius: 10,
                        padding: '14px 16px',
                        border: '1px solid #f1f5f9',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                    }}>
                        <div style={{
                            width: 36, height: 36, borderRadius: 8,
                            background: s.bg,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 16,
                        }}>
                            {s.icon}
                        </div>
                        <div>
                            <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.value}</div>
                            <div style={{ fontSize: 11, color: '#94a3b8' }}>{s.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Demandes table */}
            <div style={{
                background: '#fff',
                borderRadius: 14,
                border: '1px solid #f1f5f9',
                boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                overflow: 'hidden',
            }}>
                {/* Toolbar */}
                <div style={{
                    padding: '14px 20px',
                    borderBottom: '1px solid #f1f5f9',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                }}>
                    <div style={{ flex: 1, display: 'flex', gap: 8 }}>
                        {/* View toggle */}
                        <div style={{
                            display: 'flex', gap: 2,
                            background: '#f1f5f9', borderRadius: 8, padding: 3,
                        }}>
                            {[
                                { id: 'list', icon: '☰' },
                                { id: 'calendar', icon: '📅' },
                            ].map(v => (
                                <button
                                    key={v.id}
                                    onClick={() => setActiveView(v.id)}
                                    style={{
                                        padding: '5px 10px',
                                        borderRadius: 6, border: 'none',
                                        background: activeView === v.id ? '#fff' : 'transparent',
                                        cursor: 'pointer', fontSize: 13,
                                        boxShadow: activeView === v.id ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                                    }}
                                >
                                    {v.icon}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Urgent filter */}
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        padding: '6px 12px',
                        background: '#fef2f2', border: '1px solid #fecaca',
                        borderRadius: 8, fontSize: 12, color: '#dc2626', fontWeight: 600,
                    }}>
                        🔴 1 Urgente
                    </div>
                </div>

                {/* Column headers */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 180px 160px 120px 160px 40px',
                    padding: '10px 20px',
                    background: '#f8fafc',
                    borderBottom: '1px solid #f1f5f9',
                    fontSize: 11,
                    fontWeight: 700,
                    color: '#94a3b8',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                }}>
                    <div>Référence / Entreprise</div>
                    <div>Date</div>
                    <div>Montant</div>
                    <div>Type</div>
                    <div>Statut</div>
                    <div></div>
                </div>

                {/* Rows */}
                {MOCK_DEMANDES.map((d, i) => (
                    <div
                        key={d.id}
                        onClick={() => navigate(`/demandes/${d.id}`)}
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 180px 160px 120px 160px 40px',
                            padding: '14px 20px',
                            borderBottom: i < MOCK_DEMANDES.length - 1 ? '1px solid #f8fafc' : 'none',
                            cursor: 'pointer',
                            alignItems: 'center',
                            borderLeft: d.urgent ? '3px solid #ef4444' : '3px solid transparent',
                            transition: 'background 0.1s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                        onMouseLeave={e => e.currentTarget.style.background = '#fff'}
                    >
                        <div>
                            <div style={{ fontWeight: 600, color: '#1e293b', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
                                {d.id}
                                {d.urgent && (
                                    <span style={{
                                        fontSize: 10, fontWeight: 700,
                                        background: '#fee2e2', color: '#dc2626',
                                        padding: '2px 7px', borderRadius: 99,
                                    }}>
                                        URGENT
                                    </span>
                                )}
                            </div>
                            <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{d.company}</div>
                        </div>
                        <div style={{ fontSize: 13, color: '#64748b' }}>{d.date}</div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: '#1e293b' }}>{d.amount}</div>
                        <div style={{ fontSize: 12, color: '#64748b' }}>{d.type}</div>
                        <div><StatusBadge status={d.status} /></div>
                        <div>
                            <button
                                onClick={e => e.stopPropagation()}
                                style={{
                                    background: 'none', border: 'none',
                                    cursor: 'pointer', fontSize: 18,
                                    color: '#94a3b8', padding: '2px 6px',
                                }}
                            >⋮</button>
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
                            width: 32, height: 32, borderRadius: 8,
                            border: p === '1' ? 'none' : '1px solid #e2e8f0',
                            background: p === '1' ? '#0f172a' : 'transparent',
                            color: p === '1' ? '#fff' : '#64748b',
                            fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
                        }}>
                            {p}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}