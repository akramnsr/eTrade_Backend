export default function SelectField({
                                        label,
                                        value,
                                        onChange,
                                        options = [],
                                        required = false,
                                        disabled = false,
                                        helper,
                                        error,
                                    }) {
    return (
        <div className="field">
            <label className="field-label">
                {label}
                {required && <b>*</b>}
            </label>

            <div className={`field-input-wrap ${disabled ? "disabled" : ""} ${error ? "error" : ""}`}>
                <select
                    value={value}
                    onChange={(event) => onChange?.(event.target.value)}
                    disabled={disabled}
                >
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>

            {helper && !error && <small className="field-helper">{helper}</small>}
            {error && <small className="field-error">{error}</small>}
        </div>
    )
}