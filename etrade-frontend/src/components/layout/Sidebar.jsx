import React from 'react';
import {
    Home, FileText, Truck, PlusSquare, Shield, CreditCard,
    DollarSign, BarChart2, ChevronRight, Bell, LogOut
} from 'lucide-react';

const navItems = [
    { icon: Home, label: 'Tableau de bord', path: 'dashboard' },
    { icon: FileText, label: 'Remise Documentaire', path: 'remise', hasChildren: true },
    { icon: Truck, label: 'Export', path: 'export', hasChildren: true },
    { icon: PlusSquare, label: 'Créer', path: 'create' },
    { icon: Shield, label: 'Garantie bancaire', path: 'garantie' },
    { icon: CreditCard, label: 'Lettre de crédit', path: 'lc' },
    { icon: DollarSign, label: 'Ordre de paiement', path: 'payment' },
    { icon: BarChart2, label: 'Rapports', path: 'reports' },
];

export default function Sidebar({ activePage, onNavigate }) {
    return (
        <aside style={{
            width: 'var(--sidebar-width)',
            background: 'var(--sidebar-bg)',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed',
            left: 0,
            top: 0,
            zIndex: 100,
            borderRight: '1px solid rgba(255,255,255,0.04)',
        }}>
            {/* Logo */}
            <div style={{
                padding: '20px 16px',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
            }}>
                <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </div>
                <div>
                    <div style={{ color: '#fff', fontWeight: 700, fontSize: 15, letterSpacing: '-0.3px' }}>
                        TRADE DIRECT
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: 10, letterSpacing: '0.5px' }}>
                        by PortNet
                    </div>
                </div>
            </div>

            {/* Nav */}
            <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto' }}>
                {navItems.map(({ icon: Icon, label, path, hasChildren }) => {
                    const isActive = activePage === path;
                    return (
                        <button
                            key={path}
                            onClick={() => onNavigate(path)}
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 10,
                                padding: '9px 12px',
                                borderRadius: 'var(--radius-sm)',
                                border: 'none',
                                background: isActive
                                    ? 'rgba(34,197,94,0.12)'
                                    : 'transparent',
                                color: isActive ? 'var(--accent)' : 'var(--sidebar-text)',
                                cursor: 'pointer',
                                marginBottom: 2,
                                fontSize: 13.5,
                                fontWeight: isActive ? 600 : 400,
                                fontFamily: 'var(--font-sans)',
                                textAlign: 'left',
                                transition: 'all 0.15s',
                                position: 'relative',
                            }}
                            onMouseEnter={e => {
                                if (!isActive) e.currentTarget.style.background = 'var(--sidebar-hover)';
                            }}
                            onMouseLeave={e => {
                                if (!isActive) e.currentTarget.style.background = 'transparent';
                            }}
                        >
                            {isActive && (
                                <div style={{
                                    position: 'absolute',
                                    left: 0,
                                    top: '20%',
                                    height: '60%',
                                    width: 3,
                                    borderRadius: '0 3px 3px 0',
                                    background: 'var(--accent)',
                                }}/>
                            )}
                            <Icon size={16} strokeWidth={isActive ? 2.5 : 1.8} style={{ flexShrink: 0 }} />
                            <span style={{ flex: 1 }}>{label}</span>
                            {hasChildren && <ChevronRight size={13} style={{ opacity: 0.4 }} />}
                        </button>
                    );
                })}
            </nav>

            {/* Footer */}
            <div style={{
                padding: '12px 8px',
                borderTop: '1px solid rgba(255,255,255,0.06)',
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                }}>
                    <div style={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--primary-light), var(--accent))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 12,
                        fontWeight: 700,
                        color: '#fff',
                        flexShrink: 0,
                    }}>
                        AY
                    </div>
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                        <div style={{ color: '#e2e8f0', fontSize: 12.5, fontWeight: 500 }} className="truncate">
                            Ayoub Yousfi
                        </div>
                        <div style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                            EXPORTATEUR
                        </div>
                    </div>
                    <LogOut size={14} style={{ color: 'var(--text-muted)', cursor: 'pointer', flexShrink: 0 }} />
                </div>
            </div>
        </aside>
    );
}