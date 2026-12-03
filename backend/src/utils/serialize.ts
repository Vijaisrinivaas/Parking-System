export function serialize<T extends Record<string, unknown>>(document: T): T {
  const result = { ...document } as Record<string, unknown>;
  delete result._id;
  delete result.__v;
  for (const [key, value] of Object.entries(result)) {
    if (value instanceof Date) result[key] = value.toISOString();
  }
  return result as T;
}
