export default function TextField({
                                      label,
                                      value,
                                      onChange,
                                      type = "text",
                                      placeholder = "",
                                      required = false,
                                      disabled = false,
                                      helper,
                                      error,
                                      suffix,
                                      ...props
                                  }) {
    return (
        <div className="field">
            <label className="field-label">
                {label}
                {required && <b>*</b>}
            </label>

            <div className={`field-input-wrap ${disabled ? "disabled" : ""} ${error ? "error" : ""}`}>
                <input
                    type={type}
                    value={value}
                    onChange={(event) => onChange?.(event.target.value)}
                    placeholder={placeholder}
                    disabled={disabled}
                    {...props}
                />

                {suffix && <span className="field-suffix">{suffix}</span>}
            </div>

            {helper && !error && <small className="field-helper">{helper}</small>}
            {error && <small className="field-error">{error}</small>}
        </div>
    )
}