import AppLayout from "../components/layout/AppLayout"

export default function NotFoundPage() {
    return (
        <AppLayout>
            <div className="empty-card">
                <h1>404</h1>
                <p>Page introuvable.</p>
                <a href="/dashboard">Retour au tableau de bord</a>
            </div>
        </AppLayout>
    )
}