import { UploadCloud, X } from "lucide-react"

function formatFileSize(size) {
    if (!size) return "0 Ko"
    if (size < 1024 * 1024) return `${Math.round(size / 1024)} Ko`
    return `${(size / (1024 * 1024)).toFixed(1)} Mo`
}

export default function FileDropZone({
                                         label,
                                         description,
                                         required = false,
                                         files = [],
                                         onChange,
                                     }) {
    const handleFiles = (event) => {
        const selectedFiles = Array.from(event.target.files || [])
        onChange?.([...files, ...selectedFiles])
        event.target.value = ""
    }

    const removeFile = (index) => {
        onChange?.(files.filter((_, currentIndex) => currentIndex !== index))
    }

    return (
        <div className="upload-block">
            <label className="upload-label">
                {label}
                {required && <b>*</b>}
            </label>

            {description && <p className="upload-description">{description}</p>}

            <label className="dropzone">
                <input
                    type="file"
                    multiple
                    onChange={handleFiles}
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                />

                <UploadCloud size={34} />
                <strong>Glisser-déposer les fichiers ici</strong>
                <small>ou cliquez pour sélectionner — PDF, images, Word</small>
            </label>

            {files.length > 0 && (
                <div className="uploaded-files">
                    {files.map((file, index) => (
                        <div className="uploaded-file" key={`${file.name}-${index}`}>
                            <span>{file.name}</span>
                            <small>{formatFileSize(file.size)}</small>

                            <button type="button" onClick={() => removeFile(index)}>
                                <X size={14} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}