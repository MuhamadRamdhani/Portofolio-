// Words that must never appear in public copy (spec §3)
export const BANNED: RegExp[] = [
  /\bROSA\b/, /klipflow/i, /kosalla/i, /\bITAM\b/, /bi-?fast/i, /superset/i, /konekin/i, /\bPOTT\b/, /promokan/i,
  /\bCCBI\b/, /\bKLH\b/, /kemenlh/i, /eprisi/i, /neuroncdc/i, /vivantech/i, /viriyadb\.com/i,
  /disaster.?recovery/i, /\bDR\b/, /open to freelance/i, /available for work/i, /tersedia untuk bekerja/i, /\bsolo\b/i, /857/,
];

export const strings = (o: unknown): string[] =>
  typeof o === "string" ? [o]
  : Array.isArray(o) ? o.flatMap(strings)
  : o && typeof o === "object" ? Object.values(o).flatMap(strings)
  : [];
