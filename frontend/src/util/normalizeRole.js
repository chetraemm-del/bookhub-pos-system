export const normalizeRole = (role) =>
  typeof role === "string" ? role.trim().toLowerCase() : "";
