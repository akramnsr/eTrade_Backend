import AppLayout from "../components/layout/AppLayout"

export default function ReportsPage() {
    return (
        <AppLayout>
            <div className="page-header">
                <div>
                    <h1>Rapports</h1>
                    <p>Suivi des demandes, volumes financés et performance opérationnelle.</p>
                </div>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">📋</div>
                    <div>
                        <p>Demandes</p>
                        <strong>128</strong>
                        <small>+12% ce mois</small>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">💰</div>
                    <div>
                        <p>Volume financé</p>
                        <strong>12.4M MAD</strong>
                        <small>+8% ce mois</small>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">✅</div>
                    <div>
                        <p>Taux approbation</p>
                        <strong>87%</strong>
                        <small>stable</small>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">⏱️</div>
                    <div>
                        <p>Délai moyen</p>
                        <strong>2.4 jours</strong>
                        <small>-0.6 jour</small>
                    </div>
                </div>
            </div>

            <div className="content-card">
                <div className="content-card-header">
                    <h2>Évolution des volumes</h2>
                    <button className="btn-secondary">Exporter</button>
                </div>

                <div className="report-placeholder">
                    <div className="report-bars">
                        {[50, 80, 45, 110, 90, 130, 100].map((height, index) => (
                            <span key={index} style={{ height }} />
                        ))}
                    </div>
                    <p>Graphique temporaire — à connecter avec les données backend.</p>
                </div>
            </div>
        </AppLayout>
    )
}