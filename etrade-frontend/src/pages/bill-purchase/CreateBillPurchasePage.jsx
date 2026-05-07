import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Save, Send, X } from "lucide-react"
import AppLayout from "../../components/layout/AppLayout"
import StepSidebar from "../../components/forms/StepSidebar"
import FormSection from "../../components/forms/FormSection"
import TextField from "../../components/forms/TextField"
import SelectField from "../../components/forms/SelectField"
import FileDropZone from "../../components/forms/FileDropZone"
import { authStore } from "../../store/authStore"

const STEPS = [
    { id: "base", title: "Base", description: "Contexte et référence" },
    { id: "parties", title: "Parties", description: "Exportateur, importateur, banques" },
    { id: "documents", title: "Documents", description: "Traite et pièces commerciales" },
    { id: "fees", title: "Frais", description: "Montant net et conditions" },
    { id: "review", title: "Révision", description: "Contrôle avant soumission" },
]

const DEFAULT_FORM = {
    billContext: "LC_ACCEPTANCE",
    lcDcReference: "LC20260211001",
    draftReference: "DRAFT/2026/001234",
    internalReference: "",
    exporterName: "EXPORT MAROC TEXTILE SA",
    exporterIce: "002512345000067",
    exporterAccount: "350780000000000123456789",
    importerName: "EURO DISTRIBUTION GMBH",
    importerCountry: "DE",
    importerBank: "DEUTSCHE BANK AG",
    importerBankBic: "DEUTDEFFXXX",
    draftAmount: "500000",
    currency: "EUR",
    maturityDate: "2026-08-30",
    purchaseType: "WITHOUT_RECOURSE",
    discountRate: "8",
    negotiationCommissionRate: "0.5",
    swiftFees: "30",
    courierFees: "100",
    comments: "",
}

function toNumber(value) {
    const number = Number(String(value || "").replace(/\s/g, "").replace(",", "."))
    return Number.isFinite(number) ? number : 0
}

function formatMoney(value, currency = "MAD") {
    return new Intl.NumberFormat("fr-FR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value) + ` ${currency}`
}

function differenceInDays(dateString) {
    if (!dateString) return 0

    const today = new Date()
    const maturity = new Date(`${dateString}T00:00:00`)

    today.setHours(0, 0, 0, 0)

    const diff = maturity.getTime() - today.getTime()

    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

export default function CreateBillPurchasePage() {
    const navigate = useNavigate()
    const username = authStore.getUsername()

    const [currentStep, setCurrentStep] = useState(0)
    const [form, setForm] = useState(DEFAULT_FORM)
    const [draftFiles, setDraftFiles] = useState([])
    const [commercialFiles, setCommercialFiles] = useState([])
    const [savedNotice, setSavedNotice] = useState(false)

    const calculations = useMemo(() => {
        const nominal = toNumber(form.draftAmount)
        const days = differenceInDays(form.maturityDate)
        const rate = toNumber(form.discountRate)
        const commissionRate = toNumber(form.negotiationCommissionRate)

        const discount = (nominal * rate * days) / 36000
        const negotiationCommission = nominal * (commissionRate / 100)
        const swiftFees = toNumber(form.swiftFees)
        const courierFees = toNumber(form.courierFees)
        const totalDeductions = discount + negotiationCommission + swiftFees + courierFees
        const netAmount = Math.max(0, nominal - totalDeductions)

        return {
            nominal,
            days,
            discount,
            negotiationCommission,
            swiftFees,
            courierFees,
            totalDeductions,
            netAmount,
        }
    }, [form])

    const updateField = (field, value) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }))
    }

    const saveDraft = () => {
        const payload = {
            ...form,
            status: "DRAFT",
            savedAt: new Date().toISOString(),
            calculations,
            files: {
                draft: draftFiles.map((file) => file.name),
                commercial: commercialFiles.map((file) => file.name),
            },
        }

        localStorage.setItem("etrade_bill_purchase_draft", JSON.stringify(payload))

        setSavedNotice(true)
        window.setTimeout(() => setSavedNotice(false), 2500)
    }

    const submitRequest = () => {
        saveDraft()
        alert("Demande soumise avec succès. Statut : SUBMITTED")
        navigate("/dashboard")
    }

    const next = () => {
        setCurrentStep((step) => Math.min(step + 1, STEPS.length - 1))
    }

    const previous = () => {
        setCurrentStep((step) => Math.max(step - 1, 0))
    }

    return (
        <AppLayout>
            <div className="page-header bill-page-header">
                <div>
                    <p className="eyebrow">Export Bill Purchase</p>
                    <h1>Création et soumission de la demande</h1>
                    <p>
                        Préparez une demande d’achat de traite à l’export.
                        La demande reste en brouillon jusqu’à la soumission.
                    </p>
                </div>

                <div className="page-header-actions">
                    {savedNotice && <span className="save-notice">Brouillon sauvegardé</span>}

                    <button className="btn-secondary" onClick={() => navigate("/dashboard")}>
                        <X size={16} />
                        Annuler
                    </button>

                    <button className="btn-secondary" onClick={saveDraft}>
                        <Save size={16} />
                        Sauvegarder brouillon
                    </button>
                </div>
            </div>

            <div className="bill-create-layout">
                <StepSidebar
                    steps={STEPS}
                    currentStep={currentStep}
                    onStepClick={setCurrentStep}
                />

                <div className="bill-form-panel">
                    {currentStep === 0 && (
                        <BaseStep form={form} updateField={updateField} />
                    )}

                    {currentStep === 1 && (
                        <PartiesStep
                            form={form}
                            updateField={updateField}
                            username={username}
                        />
                    )}

                    {currentStep === 2 && (
                        <DocumentsStep
                            draftFiles={draftFiles}
                            setDraftFiles={setDraftFiles}
                            commercialFiles={commercialFiles}
                            setCommercialFiles={setCommercialFiles}
                        />
                    )}

                    {currentStep === 3 && (
                        <FeesStep
                            form={form}
                            updateField={updateField}
                            calculations={calculations}
                        />
                    )}

                    {currentStep === 4 && (
                        <ReviewStep
                            form={form}
                            updateField={updateField}
                            calculations={calculations}
                            draftFiles={draftFiles}
                            commercialFiles={commercialFiles}
                        />
                    )}

                    <div className="wizard-actions">
                        <button
                            className="btn-secondary"
                            onClick={previous}
                            disabled={currentStep === 0}
                        >
                            Retour
                        </button>

                        {currentStep < STEPS.length - 1 ? (
                            <button className="btn-primary" onClick={next}>
                                Suivant
                            </button>
                        ) : (
                            <button className="btn-primary" onClick={submitRequest}>
                                <Send size={16} />
                                Soumettre la demande
                            </button>
                        )}
                    </div>
                </div>

                <SummaryPanel form={form} calculations={calculations} />
            </div>
        </AppLayout>
    )
}

function BaseStep({ form, updateField }) {
    const isOpenAccount = form.billContext === "OPEN_ACCOUNT"

    const contexts = [
        {
            value: "LC_ACCEPTANCE",
            title: "LC Acceptance",
            desc: "Traite issue d’une LC avec paiement différé",
        },
        {
            value: "LC_DEFERRED_PAYMENT",
            title: "LC Deferred Payment",
            desc: "Paiement différé sans traite physique",
        },
        {
            value: "DC_ACCEPTANCE_DA",
            title: "DC Acceptance D/A",
            desc: "Remise documentaire contre acceptation",
        },
        {
            value: "OPEN_ACCOUNT",
            title: "Open Account",
            desc: "Saisie manuelle complète",
        },
    ]

    return (
        <FormSection
            title="Informations de base"
            description="Choisissez le contexte commercial et identifiez la traite à acheter."
        >
            <div className="context-options">
                {contexts.map((option) => (
                    <button
                        key={option.value}
                        type="button"
                        className={`context-card ${form.billContext === option.value ? "selected" : ""}`}
                        onClick={() => updateField("billContext", option.value)}
                    >
                        <strong>{option.title}</strong>
                        <span>{option.desc}</span>
                    </button>
                ))}
            </div>

            <div className="form-grid two">
                <TextField
                    label="Référence LC/DC"
                    value={form.lcDcReference}
                    onChange={(value) => updateField("lcDcReference", value.toUpperCase())}
                    required={!isOpenAccount}
                    disabled={isOpenAccount}
                    placeholder="LC20260211001"
                    helper={
                        isOpenAccount
                            ? "Non applicable dans le cas Open Account."
                            : "Format attendu : LC ou DC suivi de 11 chiffres."
                    }
                />

                <TextField
                    label="Référence traite"
                    value={form.draftReference}
                    onChange={(value) => updateField("draftReference", value.toUpperCase())}
                    required
                    placeholder="DRAFT/2026/001234"
                />

                <TextField
                    label="Référence interne"
                    value={form.internalReference}
                    onChange={(value) => updateField("internalReference", value.toUpperCase())}
                    placeholder="BP-2026-001"
                    helper="Optionnelle. Si vide, elle sera générée côté backend."
                />

                <SelectField
                    label="Type d’achat"
                    value={form.purchaseType}
                    onChange={(value) => updateField("purchaseType", value)}
                    required
                    options={[
                        { value: "WITHOUT_RECOURSE", label: "Sans recours" },
                        { value: "WITH_RECOURSE", label: "Avec recours" },
                    ]}
                />
            </div>

            {form.purchaseType === "WITH_RECOURSE" && (
                <div className="warning-box">
                    Attention : avec recours, l’exportateur garde le risque de non-paiement.
                </div>
            )}
        </FormSection>
    )
}

function PartiesStep({ form, updateField, username }) {
    return (
        <FormSection
            title="Parties de l’opération"
            description="Renseignez les informations exportateur, importateur et banque tirée."
        >
            <div className="form-subtitle">Exportateur</div>

            <div className="form-grid two">
                <TextField
                    label="Nom exportateur"
                    value={form.exporterName}
                    onChange={(value) => updateField("exporterName", value)}
                    required
                />

                <TextField
                    label="ICE"
                    value={form.exporterIce}
                    onChange={(value) => updateField("exporterIce", value)}
                    required
                />

                <TextField
                    label="Compte à créditer"
                    value={form.exporterAccount}
                    onChange={(value) => updateField("exporterAccount", value)}
                    required
                />

                <TextField
                    label="Utilisateur connecté"
                    value={username}
                    disabled
                    helper="Récupéré depuis Keycloak."
                />
            </div>

            <div className="form-subtitle">Importateur et banque tirée</div>

            <div className="form-grid two">
                <TextField
                    label="Nom importateur"
                    value={form.importerName}
                    onChange={(value) => updateField("importerName", value)}
                    required
                />

                <SelectField
                    label="Pays importateur"
                    value={form.importerCountry}
                    onChange={(value) => updateField("importerCountry", value)}
                    required
                    options={[
                        { value: "DE", label: "Allemagne" },
                        { value: "FR", label: "France" },
                        { value: "ES", label: "Espagne" },
                        { value: "IT", label: "Italie" },
                        { value: "US", label: "États-Unis" },
                    ]}
                />

                <TextField
                    label="Banque importateur"
                    value={form.importerBank}
                    onChange={(value) => updateField("importerBank", value)}
                    required
                />

                <TextField
                    label="BIC / SWIFT"
                    value={form.importerBankBic}
                    onChange={(value) => updateField("importerBankBic", value.toUpperCase())}
                    required
                />
            </div>
        </FormSection>
    )
}

function DocumentsStep({
                           draftFiles,
                           setDraftFiles,
                           commercialFiles,
                           setCommercialFiles,
                       }) {
    return (
        <FormSection
            title="Documents à joindre"
            description="Ajoutez la traite acceptée et les documents commerciaux nécessaires à l’analyse bancaire."
        >
            <FileDropZone
                label="Traite acceptée"
                required
                description="Document principal signé/accepté par le tiré ou sa banque."
                files={draftFiles}
                onChange={setDraftFiles}
            />

            <FileDropZone
                label="Documents commerciaux"
                required
                description="Facture commerciale, document de transport, certificat d’origine, packing list, etc."
                files={commercialFiles}
                onChange={setCommercialFiles}
            />
        </FormSection>
    )
}

function FeesStep({ form, updateField, calculations }) {
    return (
        <FormSection
            title="Conditions d’achat et frais"
            description="Vérifiez le montant nominal, l’échéance, les frais et le montant net à recevoir."
        >
            <div className="form-grid two">
                <TextField
                    label="Montant nominal"
                    type="number"
                    value={form.draftAmount}
                    onChange={(value) => updateField("draftAmount", value)}
                    required
                    suffix={form.currency}
                    min="1000"
                    step="0.01"
                />

                <SelectField
                    label="Devise"
                    value={form.currency}
                    onChange={(value) => updateField("currency", value)}
                    required
                    options={[
                        { value: "MAD", label: "MAD" },
                        { value: "EUR", label: "EUR" },
                        { value: "USD", label: "USD" },
                        { value: "GBP", label: "GBP" },
                    ]}
                />

                <TextField
                    label="Date d’échéance"
                    type="date"
                    value={form.maturityDate}
                    onChange={(value) => updateField("maturityDate", value)}
                    required
                    helper={`${calculations.days} jour(s) jusqu’à échéance`}
                />

                <TextField
                    label="Taux d’escompte annuel"
                    type="number"
                    value={form.discountRate}
                    onChange={(value) => updateField("discountRate", value)}
                    required
                    suffix="%"
                    step="0.01"
                />

                <TextField
                    label="Commission de négociation"
                    type="number"
                    value={form.negotiationCommissionRate}
                    onChange={(value) => updateField("negotiationCommissionRate", value)}
                    required
                    suffix="%"
                    step="0.01"
                />

                <TextField
                    label="Frais SWIFT"
                    type="number"
                    value={form.swiftFees}
                    onChange={(value) => updateField("swiftFees", value)}
                    suffix={form.currency}
                    step="0.01"
                />

                <TextField
                    label="Frais courrier"
                    type="number"
                    value={form.courierFees}
                    onChange={(value) => updateField("courierFees", value)}
                    suffix={form.currency}
                    step="0.01"
                />
            </div>

            <div className="calculation-grid">
                <CalcCard label="Escompte" value={formatMoney(calculations.discount, form.currency)} />
                <CalcCard label="Commission" value={formatMoney(calculations.negotiationCommission, form.currency)} />
                <CalcCard label="Déductions totales" value={formatMoney(calculations.totalDeductions, form.currency)} />
                <CalcCard label="Montant net à recevoir" value={formatMoney(calculations.netAmount, form.currency)} highlight />
            </div>
        </FormSection>
    )
}

function CalcCard({ label, value, highlight = false }) {
    return (
        <div className={`calc-card ${highlight ? "highlight" : ""}`}>
            <span>{label}</span>
            <strong>{value}</strong>
        </div>
    )
}

function ReviewStep({
                        form,
                        updateField,
                        calculations,
                        draftFiles,
                        commercialFiles,
                    }) {
    const rows = [
        ["Contexte", form.billContext],
        ["Référence LC/DC", form.lcDcReference || "—"],
        ["Référence traite", form.draftReference],
        ["Exportateur", form.exporterName],
        ["Importateur", form.importerName],
        ["Banque importateur", form.importerBank],
        ["Montant nominal", formatMoney(calculations.nominal, form.currency)],
        ["Échéance", form.maturityDate],
        ["Jours jusqu’à échéance", calculations.days],
        ["Type d’achat", form.purchaseType === "WITHOUT_RECOURSE" ? "Sans recours" : "Avec recours"],
        ["Montant net estimé", formatMoney(calculations.netAmount, form.currency)],
        ["Traite acceptée", `${draftFiles.length} fichier(s)`],
        ["Documents commerciaux", `${commercialFiles.length} fichier(s)`],
    ]

    return (
        <FormSection
            title="Révision avant soumission"
            description="Contrôlez les informations. La soumission fera passer la demande au statut SUBMITTED."
        >
            <div className="review-table">
                {rows.map(([label, value]) => (
                    <div className="review-row" key={label}>
                        <span>{label}</span>
                        <strong>{value}</strong>
                    </div>
                ))}
            </div>

            <textarea
                className="textarea"
                value={form.comments}
                onChange={(event) => updateField("comments", event.target.value)}
                placeholder="Commentaires internes ou instructions complémentaires..."
            />

            <div className="info-box">
                La demande sera transmise à la banque exportateur pour vérification documentaire,
                analyse de risque et décision.
            </div>
        </FormSection>
    )
}

function SummaryPanel({ form, calculations }) {
    return (
        <aside className="summary-panel">
            <div className="summary-card main">
                <span>Montant net estimé</span>
                <strong>{formatMoney(calculations.netAmount, form.currency)}</strong>
                <small>Calculé en temps réel selon les frais saisis.</small>
            </div>

            <div className="summary-card">
                <h3>Résumé</h3>

                <div className="summary-line">
                    <span>Nominal</span>
                    <strong>{formatMoney(calculations.nominal, form.currency)}</strong>
                </div>

                <div className="summary-line">
                    <span>Échéance</span>
                    <strong>{calculations.days} jours</strong>
                </div>

                <div className="summary-line">
                    <span>Escompte</span>
                    <strong>{formatMoney(calculations.discount, form.currency)}</strong>
                </div>

                <div className="summary-line">
                    <span>Commission</span>
                    <strong>{formatMoney(calculations.negotiationCommission, form.currency)}</strong>
                </div>

                <div className="summary-line total">
                    <span>Déductions</span>
                    <strong>{formatMoney(calculations.totalDeductions, form.currency)}</strong>
                </div>
            </div>

            <div className="summary-card muted">
                <h3>Workflow</h3>

                <ol className="mini-workflow">
                    <li className="active">DRAFT</li>
                    <li>SUBMITTED</li>
                    <li>IN_ANALYSIS</li>
                    <li>APPROVED / REJECTED</li>
                    <li>FINANCED</li>
                </ol>
            </div>
        </aside>
    )
}