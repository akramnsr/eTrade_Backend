export default function FormSection({ title, description, action, children }) {
    return (
        <section className="form-section">
            <div className="form-section-header">
                <div>
                    <h2>{title}</h2>
                    {description && <p>{description}</p>}
                </div>

                {action}
            </div>

            <div className="form-section-body">
                {children}
            </div>
        </section>
    )
}