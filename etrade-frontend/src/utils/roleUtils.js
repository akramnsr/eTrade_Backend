export const ROLES = {
    EXPORTATEUR: "EXPORTATEUR",
    BANQUE_EXPORTATEUR: "BANQUE_EXPORTATEUR",
    BANQUE_IMPORTATEUR: "BANQUE_IMPORTATEUR",
    ADMINISTRATEUR: "ADMINISTRATEUR",
}

export const ROLE_LABELS = {
    [ROLES.EXPORTATEUR]: "Exportateur",
    [ROLES.BANQUE_EXPORTATEUR]: "Banque Export.",
    [ROLES.BANQUE_IMPORTATEUR]: "Banque Import.",
    [ROLES.ADMINISTRATEUR]: "Administrateur",
}

export const ROLE_COLORS = {
    [ROLES.EXPORTATEUR]: "#22c55e",
    [ROLES.BANQUE_EXPORTATEUR]: "#3b82f6",
    [ROLES.BANQUE_IMPORTATEUR]: "#8b5cf6",
    [ROLES.ADMINISTRATEUR]: "#f59e0b",
}

export function getRoleLabel(role) {
    return ROLE_LABELS[role] || role || "Utilisateur"
}

export function getRoleColor(role) {
    return ROLE_COLORS[role] || "#64748b"
}

export function isBankRole(role) {
    return role === ROLES.BANQUE_EXPORTATEUR || role === ROLES.BANQUE_IMPORTATEUR
}