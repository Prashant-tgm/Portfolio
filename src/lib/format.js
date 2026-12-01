/**
 * Shared pure formatting & validation helpers safe for both Server and Client Components.
 */

export function isPlaceholder(val) {
  return !val || String(val).trim().startsWith("[");
}

export function stripPlaceholders(text = "") {
  return String(text).replace(/\[PLACEHOLDER[^\]]*\]/gi, "").trim();
}

export function getInitials(name = "") {
  return String(name)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

/**
 * Extracts the bare Formspree form hash ID whether supplied as "xnpdkjkd"
 * or as a full endpoint URL like "https://formspree.io/f/xnpdkjkd".
 */
export function normalizeFormspreeId(raw = "") {
  const value = String(raw || "").trim().replace(/^["']|["']$/g, "");
  if (!value || value.startsWith("[") || value.startsWith("YOUR_")) {
    return "";
  }
  const match = value.match(/formspree\.io\/f\/([a-zA-Z0-9_-]+)/i);
  if (match?.[1]) {
    return match[1];
  }
  return value.replace(/^\/+|\/+$/g, "");
}
