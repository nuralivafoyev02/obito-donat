export function createIdempotencyKey(prefix = "obito") {
  return `${prefix}_${crypto.randomUUID().replaceAll("-", "")}`;
}
