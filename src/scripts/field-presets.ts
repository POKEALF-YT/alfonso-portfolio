// Color presets and deterministic seeds from the Long Exposure template.
export type FieldPreset = "ember" | "moss" | "copper" | "redline" | "glacier" | "dusk" | "noir" | "sand"
export type LxField = FieldPreset | { colors: [string, string, string, string, string]; seed?: number; angle?: number }
function hashStr(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}
// sky, far, mid, glow, shadow — the five stops every landscape is drawn from
const FIELDS: Record<FieldPreset, { colors: [string, string, string, string, string]; angle: number }> = {
  ember: { colors: ["#2a1519", "#7a3036", "#c23a2a", "#ff6a2c", "#070505"], angle: 0.12 },
  moss: { colors: ["#d8dac8", "#9fa47c", "#56602c", "#e4e2b4", "#151a0a"], angle: -0.35 },
  copper: { colors: ["#3e4d6c", "#9a5530", "#c87038", "#ffb070", "#2b0f06"], angle: 0.5 },
  redline: { colors: ["#f1efeb", "#c9c3c0", "#c51f26", "#ff6a4a", "#141b33"], angle: -0.08 },
  glacier: { colors: ["#e3ebef", "#9fb6c6", "#4d6c88", "#d6ecfa", "#0f1a28"], angle: 0.22 },
  dusk: { colors: ["#2c2442", "#5c3b6e", "#b0567a", "#ff9a6a", "#0d0814"], angle: 0.18 },
  noir: { colors: ["#1d2126", "#2e3843", "#55687a", "#ff8a4a", "#060708"], angle: 0.0 },
  sand: { colors: ["#efe6d8", "#d6b48a", "#b0703e", "#fff0d0", "#2a160a"], angle: -0.2 },
}
const PRESETS = Object.keys(FIELDS) as FieldPreset[]

export function resolveField(field: LxField | undefined, salt: string): { colors: string[]; seed: number; angle: number } {
  const h = hashStr(salt)
  const seed = ((h % 1000) / 1000) * 9 + 0.5
  if (!field) field = PRESETS[h % PRESETS.length]
  if (typeof field === "string") {
    const p = FIELDS[field] ?? FIELDS.ember
    return { colors: p.colors, seed, angle: p.angle }
  }
  return { colors: field.colors, seed: field.seed ?? seed, angle: field.angle ?? 0 }
}
export const fieldBackground = (colors: string[]) =>
  "radial-gradient(80% 90% at 40% 45%, " + colors[3] + "66, transparent 60%), linear-gradient(170deg, " + colors[0] + ", " + colors[2] + " 55%, " + colors[4] + ")"
