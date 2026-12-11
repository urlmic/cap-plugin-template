export type PluginConfig = Readonly<{ enabled: boolean }>;

export function parseConfig(value: unknown): PluginConfig {
  if (value === undefined) return { enabled: false };

  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new TypeError("capPluginTemplate must be an object");
  }

  const { enabled } = value as Record<string, unknown>;
  if (enabled !== undefined && typeof enabled !== "boolean") {
    throw new TypeError("capPluginTemplate.enabled must be a boolean");
  }
  return { enabled: enabled ?? false };
}
