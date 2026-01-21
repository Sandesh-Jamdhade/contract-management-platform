export function id(prefix = "id") {
  return `${prefix}_${crypto.randomUUID()}`;
}
