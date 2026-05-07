import { Routes, Route, Navigate } from "react-router-dom"
import ProtectedRoute from "./components/ProtectedRoute"
import DashboardPage from "./pages/DashboardPage"
import LoginPage from "./pages/LoginPage"
import NotFoundPage from "./pages/NotFoundPage"
import ReportsPage from "./pages/ReportsPage"
import CreateBillPurchasePage from "./pages/bill-purchase/CreateBillPurchasePage"
import AppLayout from "./components/layout/AppLayout"
import { ROLES } from "./utils/roleUtils"

function Page403() {
    return (
        <div className="auth-error-page">
            <div className="auth-error-card">
                <h1>403</h1>
                <p>Accès refusé — rôle insuffisant.</p>
                <a href="/dashboard">Retour au tableau de bord</a>
            </div>
        </div>
    )
}

function PlaceholderPage({ title, description = "Cette interface sera connectée prochainement." }) {
    return (
        <AppLayout>
            <div className="page-header">
                <div>
                    <h1>{title}</h1>
                    <p>{description}</p>
                </div>
            </div>

            <div className="empty-card">
                <h2>Module en préparation</h2>
                <p>La route est prête. Il reste à connecter les composants métier et les endpoints backend.</p>
            </div>
        </AppLayout>
    )
}

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/403" element={<Page403 />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <DashboardPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/analyse"
                element={
                    <ProtectedRoute requiredRoles={[ROLES.BANQUE_EXPORTATEUR]}>
                        <DashboardPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/reglement"
                element={
                    <ProtectedRoute requiredRoles={[ROLES.BANQUE_IMPORTATEUR]}>
                        <DashboardPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/admin"
                element={
                    <ProtectedRoute requiredRoles={[ROLES.ADMINISTRATEUR]}>
                        <DashboardPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/export/bill-purchase/create"
                element={
                    <ProtectedRoute requiredRoles={[ROLES.EXPORTATEUR]}>
                        <CreateBillPurchasePage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/export/bill-purchase"
                element={
                    <ProtectedRoute requiredRoles={[ROLES.EXPORTATEUR]}>
                        <Navigate to="/export/bill-purchase/create" replace />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/reports"
                element={
                    <ProtectedRoute>
                        <ReportsPage />
                    </ProtectedRoute>
                }
            />

            <Route path="/remise" element={<ProtectedRoute><PlaceholderPage title="Remise Documentaire" /></ProtectedRoute>} />
            <Route path="/export/bill-discount" element={<ProtectedRoute><PlaceholderPage title="Export Bill Discount" /></ProtectedRoute>} />
            <Route path="/garantie" element={<ProtectedRoute><PlaceholderPage title="Garantie bancaire" /></ProtectedRoute>} />
            <Route path="/lc" element={<ProtectedRoute><PlaceholderPage title="Lettre de crédit" /></ProtectedRoute>} />
            <Route path="/payment" element={<ProtectedRoute><PlaceholderPage title="Ordre de paiement" /></ProtectedRoute>} />
            <Route path="/demandes" element={<ProtectedRoute><PlaceholderPage title="Demandes à traiter" /></ProtectedRoute>} />
            <Route path="/urgentes" element={<ProtectedRoute><PlaceholderPage title="Demandes urgentes" /></ProtectedRoute>} />
            <Route path="/traites" element={<ProtectedRoute><PlaceholderPage title="Traites" /></ProtectedRoute>} />
            <Route path="/users" element={<ProtectedRoute requiredRoles={[ROLES.ADMINISTRATEUR]}><PlaceholderPage title="Utilisateurs" /></ProtectedRoute>} />
            <Route path="/config" element={<ProtectedRoute requiredRoles={[ROLES.ADMINISTRATEUR]}><PlaceholderPage title="Configuration" /></ProtectedRoute>} />

            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}