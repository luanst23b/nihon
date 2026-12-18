export type AtmosphereMotif =
  | "sakura"
  | "bamboo"
  | "crimson"
  | "wisteria"
  | "matsuri"
  | "tea"
  | "imperial";

export interface RouteAtmosphere {
  id: string;
  nameVi: string;
  kanji: string;
  motif: AtmosphereMotif;
  accentHex: string;
  secondaryHex: string;
  accentSoftBg: string;
  accentBorder: string;
  glowRgba: string;
  tintARgba: string;
  tintBRgba: string;
  shaderColorA: string;
  shaderColorB: string;
  shaderColorC: string;
  particleHex: string;
  origamiHex: string;
  crystalHex: string;
}

const ATMOSPHERES: Record<AtmosphereMotif, RouteAtmosphere> = {
  sakura: {
    id: "sakura",
    nameVi: "Bình minh Phú Sĩ",
    kanji: "春",
    motif: "sakura",
    accentHex: "#c9372c",
    secondaryHex: "#1e6b52",
    accentSoftBg: "rgba(253, 243, 241, 0.92)",
    accentBorder: "rgba(201, 55, 44, 0.35)",
    glowRgba: "rgba(201, 55, 44, 0.16)",
    tintARgba: "rgba(232, 125, 146, 0.14)",
    tintBRgba: "rgba(30, 107, 82, 0.12)",
    shaderColorA: "#faf6ec",
    shaderColorB: "#f6dfe2",
    shaderColorC: "#dcece2",
    particleHex: "#f48fa8",
    origamiHex: "#fff7ea",
    crystalHex: "#e6b84c",
  },
  bamboo: {
    id: "bamboo",
    nameVi: "Lâm Trúc Arashiyama",
    kanji: "竹",
    motif: "bamboo",
    accentHex: "#1e6b52",
    secondaryHex: "#b8872f",
    accentSoftBg: "rgba(237, 246, 241, 0.92)",
    accentBorder: "rgba(30, 107, 82, 0.38)",
    glowRgba: "rgba(30, 107, 82, 0.18)",
    tintARgba: "rgba(42, 129, 101, 0.16)",
    tintBRgba: "rgba(212, 183, 118, 0.14)",
    shaderColorA: "#f6f8f1",
    shaderColorB: "#d6ebde",
    shaderColorC: "#f3ead2",
    particleHex: "#499e7d",
    origamiHex: "#f4efe0",
    crystalHex: "#2a8165",
  },
  crimson: {
    id: "crimson",
    nameVi: "Mực Nho & Chu Sa",
    kanji: "漢",
    motif: "crimson",
    accentHex: "#b33022",
    secondaryHex: "#8c6534",
    accentSoftBg: "rgba(253, 240, 238, 0.92)",
    accentBorder: "rgba(179, 48, 34, 0.38)",
    glowRgba: "rgba(179, 48, 34, 0.18)",
    tintARgba: "rgba(201, 55, 44, 0.16)",
    tintBRgba: "rgba(184, 135, 47, 0.15)",
    shaderColorA: "#fbf6ef",
    shaderColorB: "#f6ded7",
    shaderColorC: "#eee2c6",
    particleHex: "#dc5a4d",
    origamiHex: "#fff5ea",
    crystalHex: "#c9372c",
  },
  wisteria: {
    id: "wisteria",
    nameVi: "Tử Đằng Kyoto",
    kanji: "藤",
    motif: "wisteria",
    accentHex: "#6d4496",
    secondaryHex: "#a32c55",
    accentSoftBg: "rgba(244, 238, 252, 0.92)",
    accentBorder: "rgba(109, 68, 150, 0.35)",
    glowRgba: "rgba(109, 68, 150, 0.16)",
    tintARgba: "rgba(139, 98, 184, 0.16)",
    tintBRgba: "rgba(201, 90, 134, 0.13)",
    shaderColorA: "#faf7fc",
    shaderColorB: "#e6dcf5",
    shaderColorC: "#f4dde7",
    particleHex: "#a77ed4",
    origamiHex: "#fdf7ff",
    crystalHex: "#8b5fbf",
  },
  matsuri: {
    id: "matsuri",
    nameVi: "Đêm Hội Matsuri",
    kanji: "祭",
    motif: "matsuri",
    accentHex: "#c9372c",
    secondaryHex: "#24355a",
    accentSoftBg: "rgba(238, 241, 251, 0.92)",
    accentBorder: "rgba(36, 53, 90, 0.35)",
    glowRgba: "rgba(230, 184, 76, 0.22)",
    tintARgba: "rgba(43, 68, 128, 0.16)",
    tintBRgba: "rgba(230, 175, 65, 0.16)",
    shaderColorA: "#f5f4f8",
    shaderColorB: "#dbe2f3",
    shaderColorC: "#f7e5c6",
    particleHex: "#f0b443",
    origamiHex: "#fff3db",
    crystalHex: "#31497d",
  },
  tea: {
    id: "tea",
    nameVi: "Trà Thất Uji",
    kanji: "茶",
    motif: "tea",
    accentHex: "#235c47",
    secondaryHex: "#b8742a",
    accentSoftBg: "rgba(240, 247, 243, 0.92)",
    accentBorder: "rgba(35, 92, 71, 0.36)",
    glowRgba: "rgba(35, 92, 71, 0.17)",
    tintARgba: "rgba(55, 133, 102, 0.15)",
    tintBRgba: "rgba(214, 152, 78, 0.14)",
    shaderColorA: "#f8f7f0",
    shaderColorB: "#dcebe2",
    shaderColorC: "#f5e6d0",
    particleHex: "#55a385",
    origamiHex: "#fffaf0",
    crystalHex: "#d4984e",
  },
  imperial: {
    id: "imperial",
    nameVi: "Hoàng Kim Sơn Mài",
    kanji: "金",
    motif: "imperial",
    accentHex: "#a8741e",
    secondaryHex: "#b33022",
    accentSoftBg: "rgba(253, 246, 229, 0.94)",
    accentBorder: "rgba(184, 135, 47, 0.42)",
    glowRgba: "rgba(184, 135, 47, 0.22)",
    tintARgba: "rgba(222, 174, 72, 0.18)",
    tintBRgba: "rgba(201, 55, 44, 0.11)",
    shaderColorA: "#fcf9ef",
    shaderColorB: "#f6e7c4",
    shaderColorC: "#f6dcd6",
    particleHex: "#e6b84c",
    origamiHex: "#fff8e2",
    crystalHex: "#d49b2b",
  },
};

export function getRouteAtmosphere(pathname: string | null): RouteAtmosphere {
  const path = pathname || "/";
  if (path === "/" || path === "") return ATMOSPHERES.sakura;
  if (
    path.startsWith("/courses") ||
    path.startsWith("/lessons") ||
    path.startsWith("/grammar") ||
    path.startsWith("/vocabulary") ||
    path.startsWith("/search") ||
    path.startsWith("/dashboard")
  ) {
    return ATMOSPHERES.bamboo;
  }
  if (path.startsWith("/kanji") || path.startsWith("/conjugation")) {
    return ATMOSPHERES.crimson;
  }
  if (path.startsWith("/reading") || path.startsWith("/video")) {
    return ATMOSPHERES.wisteria;
  }
  if (
    path.startsWith("/games") ||
    path.startsWith("/jlpt") ||
    path.startsWith("/quiz")
  ) {
    return ATMOSPHERES.matsuri;
  }
  if (
    path.startsWith("/ai-tutor") ||
    path.startsWith("/flashcard") ||
    path.startsWith("/progress")
  ) {
    return ATMOSPHERES.tea;
  }
  if (path.startsWith("/pricing") || path.startsWith("/settings")) {
    return ATMOSPHERES.imperial;
  }
  return ATMOSPHERES.sakura;
}

