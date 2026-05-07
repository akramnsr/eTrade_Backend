export default function StepSidebar({ steps, currentStep, onStepClick }) {
    return (
        <aside className="step-sidebar">
            <div className="step-sidebar-title">Étapes de la demande</div>

            <div className="step-list">
                {steps.map((step, index) => (
                    <button
                        key={step.id}
                        type="button"
                        className={`step-item ${index === currentStep ? "active" : ""} ${index < currentStep ? "done" : ""}`}
                        onClick={() => onStepClick(index)}
                    >
                        <span className="step-index">
                            {index < currentStep ? "✓" : index + 1}
                        </span>

                        <span className="step-text">
                            <strong>{step.title}</strong>
                            <small>{step.description}</small>
                        </span>
                    </button>
                ))}
            </div>
        </aside>
    )
}