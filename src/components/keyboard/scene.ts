import headingMetrics from "./heading-metrics.json";
import { addCounterModel, type CounterModel } from "./counter-model";
import { createKeyWell } from "./key-well";
import {
  createDocument, createMaterial, newId,
  type ChibiDocument, type ChibiMaterial, type ChibiNode, type Vec3,
} from "@chibi3d/runtime/schema";

export type KeyboardSkill = {
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  keyboardColor?: string;
  keyStyle?: "standard" | "clearSwitch";
  stemColor?: string;
  icon: string;
  shortcut?: string;
};

export type KeyboardKey = {
  skill: KeyboardSkill;
  nodeId: string;
  motionId: string;
  materialId: string;
  pressedStateId: string;
  labelId: string;
};

export type KeyboardScene = {
  document: ChibiDocument;
  keys: KeyboardKey[];
  boardId: string;
  spinId: string;
  revealId: string;
  catId: string;
  frameIds: [string, string];
  labelsId: string;
  defaultLabelId: string;
  pointerTargets: string[];
  counter: CounterModel;
  counterId: string;
  columns: number;
};

// Geometry contract of assets/keyboard/keycaps.glb, in key-width units.
const KIT = {
  pitch: 1.04468, keyY: 1.21117, keyHeight: 0.7629, logoY: 0.13985,
  keyTop: 0.13102987408638,
  cutX: 3.189, cutZ: 2.053, halfW: 3.67448, halfD: 2.57744,
};

export const KEYBOARD_MODEL_URL = "/assets/keyboard/keycaps.glb";

export function createKeyboardScene(skills: readonly KeyboardSkill[], columns = 6): KeyboardScene {
  if (!skills.length || skills.length > 96) throw new RangeError("Choose between 1 and 96 keyboard skills");
  if (!Number.isInteger(columns) || columns < 1 || columns > 12) throw new RangeError("Keyboard columns must be between 1 and 12");
  if (new Set(skills.map((s) => s.name)).size !== skills.length) throw new Error("Keyboard skill names must be unique");
  const cols = Math.min(columns, skills.length);
  const rows = Math.ceil(skills.length / cols);
  const doc = createDocument("Portfolio skills");
  doc.root = [];
  doc.nodes = {};
  doc.materials = {};
  doc.environment = {
    ...doc.environment, preset: "product", shadows: true, softShadows: true,
    exposure: 0.94, toneMapping: "linear", ao: false, bloom: false,
  };
  doc.camera = { position: [-9, 9.6, 9], target: [0, 0.6, 0], fov: 36, parallax: 0 };
  doc.editor.grid = false;
  const assetId = newId("as");
  doc.assets[assetId] = { id: assetId, kind: "glb", name: "keycaps.glb", hash: "0101f5f6f7ac426e0cca9bdbc1c96a752b06b03d9d24d3553209a44b028f3b8e", size: 204284 };

  const add = (node: ChibiNode, parent?: string) => {
    doc.nodes[node.id] = node;
    (parent ? doc.nodes[parent].children : doc.root).push(node.id);
    return node.id;
  };
  const transform = (position: Vec3 = [0, 0, 0], scale: Vec3 = [1, 1, 1]) => ({ position, rotation: [0, 0, 0] as Vec3, scale });
  const group = (name: string, parent?: string, position?: Vec3, scale?: Vec3) => add({
    id: newId("nd"), name, type: "group", visible: true, transform: transform(position, scale), children: [],
  }, parent);
  const material = (name: string, patch: Partial<ChibiMaterial>) => {
    const id = newId("mt"); doc.materials[id] = { ...createMaterial(id, name), ...patch }; return id;
  };
  const model = (name: string, path: string, materialId: string, parent: string, position?: Vec3, scale?: Vec3) => add({
    id: newId("nd"), name, type: "model", assetId, path, materialId,
    visible: true, castShadow: true, receiveShadow: true, children: [], transform: transform(position, scale),
  }, parent);
  for (const [name, position, intensity, castShadow] of [
    ["Key light", [-6, 8, -3], 2.9, true], ["Fill", [5, 7, 6], 0.35, false],
  ] as const) add({ id: newId("nd"), name, type: "light", visible: true, children: [],
    transform: transform([...position]), light: { kind: "directional", color: "#fff7fa", intensity, castShadow } });

  const boardId = group("Keyboard placement");
  doc.nodes[boardId].visible = false;
  const revealId = group("Keyboard reveal", boardId);
  const spinId = group("Keyboard rotation", revealId);
  const innerX = KIT.cutX + (cols - 6) * KIT.pitch / 2;
  const innerZ = KIT.cutZ + (rows - 4) * KIT.pitch / 2;
  const span = innerX + innerZ + KIT.halfW - KIT.cutX + KIT.halfD - KIT.cutZ;
  const fit = Math.min(1.2, (KIT.halfW + KIT.halfD) / span);
  // Resting case + keycaps span y=0 through keyY + keyTop. Text and cat are excluded.
  const keyboardCenterY = (KIT.keyY + KIT.keyTop) / 2;
  const layout = group("Keyboard layout", spinId, [0, -keyboardCenterY * fit, 0], [fit, fit, fit]);

  // Pastel rose-pink molded macro-pad shell + warm amber-lit switch plate (inspired by reference keypad)
  const caseMaterial = material("Case", {
    color: "#e898b6",
    roughness: 0.38,
    clearcoat: 0.2,
    clearcoatRoughness: 0.28,
    sheen: 0.25,
    sheenColor: "#ffdbe9",
  });
  const counterId = group("Left side counter", layout);
  doc.nodes[counterId].visible = false;
  const outerX = innerX + KIT.halfW - KIT.cutX;
  const outerZ = innerZ + KIT.halfD - KIT.cutZ;
  const counter = addCounterModel(doc, counterId, [-outerX - 0.003, 0.36, -0.3]);
  const well = createKeyWell(outerX, outerZ, (cols - 1) * KIT.pitch + 1, (rows - 1) * KIT.pitch + 1);
  const plateMaterial = material("Recessed switch plate", {
    color: "#b55d7d",
    roughness: 0.56,
    emissive: "#ff9b54",
    emissiveIntensity: 0.14,
  });
  for (const [name, geometry, materialId, x] of [
    ["Case left edge", well.edge, caseMaterial, 0],
    ["Case top rim", well.shelf, caseMaterial, well.shelfCenter],
    ["Case body", well.body, caseMaterial, 0],
    ["Recessed switch plate", well.plate, plateMaterial, 0],
  ] as const) {
    const position: Vec3 = [x, 0, 0];
    const scale: Vec3 = [1, 1, 1];
    add({
      id: newId("nd"), name, type: "mesh", geometry, materialId,
      visible: true, castShadow: true, receiveShadow: true, children: [], transform: transform(position, scale),
    }, layout);
  }

  // Ribbed pastel-pink USB cord connector at the top-right back edge of the case
  const cableGroup = group("Pink USB cable", layout, [outerX - 0.9, 0.38, -outerZ + 0.02]);
  const plugMetal = material("USB collar", { color: "#e4e4e7", metalness: 0.85, roughness: 0.22 });
  const bootPink = material("Cable strain relief", { color: "#df7fa2", roughness: 0.42, clearcoat: 0.15 });
  const cordPink = material("Pink cord", { color: "#ea9ab8", roughness: 0.48 });
  add({
    id: newId("nd"), name: "USB metal collar", type: "mesh", materialId: plugMetal,
    geometry: { kind: "cylinder", params: { radiusTop: 0.16, radiusBottom: 0.16, height: 0.09, radialSegments: 24 } },
    transform: { ...transform([0, 0, -0.04]), rotation: [Math.PI / 2, 0, 0] },
    visible: true, castShadow: true, receiveShadow: true, children: [],
  }, cableGroup);
  add({
    id: newId("nd"), name: "Strain relief core", type: "mesh", materialId: bootPink,
    geometry: { kind: "cylinder", params: { radiusTop: 0.09, radiusBottom: 0.125, height: 0.32, radialSegments: 20 } },
    transform: { ...transform([0, 0, -0.23]), rotation: [Math.PI / 2, 0, 0] },
    visible: true, castShadow: true, receiveShadow: true, children: [],
  }, cableGroup);
  [0, 1, 2, 3].forEach((rib) => {
    add({
      id: newId("nd"), name: `Strain relief rib ${rib + 1}`, type: "mesh", materialId: bootPink,
      geometry: { kind: "torus", params: { radius: 0.125 - rib * 0.009, tube: 0.024, radialSegments: 12, tubularSegments: 24 } },
      transform: transform([0, 0, -0.11 - rib * 0.072]),
      visible: true, castShadow: true, receiveShadow: true, children: [],
    }, cableGroup);
  });
  add({
    id: newId("nd"), name: "Pink cord lead", type: "mesh", materialId: cordPink,
    geometry: { kind: "capsule", params: { radius: 0.078, length: 0.62, capSegments: 8, radialSegments: 20 } },
    transform: { ...transform([0.04, 0.08, -0.66]), rotation: [Math.PI / 2 + 0.24, 0, -0.12] },
    visible: true, castShadow: true, receiveShadow: true, children: [],
  }, cableGroup);

  const labelsId = group("Skill labels", layout, [-outerX + KIT.pitch / 2, 1.15, -outerZ - 0.72]);
  doc.nodes[labelsId].visible = false;
  const textMaterial = material("Skill text", { color: "#fff5f8", emissive: "#ffd6e6", emissiveIntensity: 0.42, roughness: 0.75 });
  const label = (title: string, description: string) => {
    const id = group(`Label ${title}`, labelsId);
    doc.nodes[id].visible = false;
    const bounds = headingBounds(title);
    const size = Math.min(0.6, 5.1 / Math.max(bounds.width, 1));
    add({ id: newId("nd"), name: `Heading ${title}`, type: "mesh", materialId: textMaterial,
      geometry: { kind: "text3d", params: { text: title, size, depth: 0.09, bevel: 0.005 } },
      transform: { ...transform([-bounds.left * size, 0, -0.65]), rotation: [-Math.PI / 2, 0, 0] },
      visible: true, castShadow: true, receiveShadow: true, children: [] }, id);
    const descriptionId = newId("as");
    doc.assets[descriptionId] = { id: descriptionId, kind: "texture", name: descriptionArtwork(description),
      hash: `description-${id}`, size: 0 };
    const descriptionMaterial = material(`Description ${title}`, { color: "#ffffff", emissive: "#ffe4ef", emissiveIntensity: 0.45, roughness: 1,
      transparent: true, maps: { map: descriptionId, normalMap: null, roughnessMap: null } });
    add({ id: newId("nd"), name: `Description ${title}`, type: "mesh", materialId: descriptionMaterial,
      geometry: { kind: "plane", params: { width: 5.2, height: 1.45 } },
      transform: { ...transform([2.6, 0, 0.16]), rotation: [-Math.PI / 2, 0, 0] },
      visible: true, castShadow: false, receiveShadow: false, children: [] }, id);
    return id;
  };
  const defaultLabelId = label("Tap or press a key", "Hobbies & projects open when clicked");
  doc.nodes[defaultLabelId].visible = true;

  const switchHousingMaterial = material("Switch housing", { color: "#261e23", roughness: 0.55 });
  const switchBasePlateMaterial = material("Switch top housing", { color: "#e5e0d8", roughness: 0.35 });

  const keys = skills.map((skill, index): KeyboardKey => {
    // separate groups let placement, motion, and presses compose
    const slot = group(`Slot ${skill.name}`, layout, [
      (index % cols - (cols - 1) / 2) * KIT.pitch, KIT.keyY,
      (Math.floor(index / cols) - (rows - 1) / 2) * KIT.pitch,
    ]);
    const motionId = group(`Motion ${skill.name}`, slot);
    const isClear = skill.keyStyle === "clearSwitch";
    const capColor = skill.keyboardColor ?? skill.color;
    const color = /^#[0-9a-f]{3}$/i.test(capColor)
      ? `#${capColor.slice(1).split("").map((c) => c + c).join("")}` : capColor;

    const materialId = isClear
      ? material(`Key ${skill.name}`, {
          color: "#fff7fb",
          transparent: true,
          opacity: 0.36,
          roughness: 0.14,
          metalness: 0.02,
          clearcoat: 0.92,
          clearcoatRoughness: 0.08,
        })
      : material(`Key ${skill.name}`, {
          color,
          roughness: 0.32,
          clearcoat: 0.18,
          clearcoatRoughness: 0.32,
        });

    if (isClear) {
      // Stationary mechanical switch housing mounted in the switch plate
      add({
        id: newId("nd"), name: `Switch housing ${skill.name}`, type: "mesh", materialId: switchHousingMaterial,
        geometry: { kind: "box", params: { width: 0.62, height: 0.22, depth: 0.62, radius: 0.05 } },
        transform: transform([0, -0.46, 0]),
        visible: true, castShadow: false, receiveShadow: true, children: [],
      }, motionId);
      add({
        id: newId("nd"), name: `Switch collar ${skill.name}`, type: "mesh", materialId: switchBasePlateMaterial,
        geometry: { kind: "box", params: { width: 0.48, height: 0.14, depth: 0.48, radius: 0.04 } },
        transform: transform([0, -0.31, 0]),
        visible: true, castShadow: false, receiveShadow: true, children: [],
      }, motionId);
    }

    const nodeId = model(skill.name, "0", materialId, motionId);

    if (isClear) {
      // 3D yellow Kailh box-switch cross-stem visible right through the translucent keycap
      const stemHex = skill.stemColor ?? "#facc15";
      const stemMat = material(`Switch stem ${skill.name}`, {
        color: stemHex,
        roughness: 0.28,
        emissive: stemHex,
        emissiveIntensity: 0.18,
      });
      const stemCrossDark = material(`Switch cross recess ${skill.name}`, {
        color: "#b47800",
        roughness: 0.5,
      });
      add({
        id: newId("nd"), name: `Stem box ${skill.name}`, type: "mesh", materialId: stemMat,
        geometry: { kind: "box", params: { width: 0.38, height: 0.2, depth: 0.38, radius: 0.04 } },
        transform: transform([0, -0.07, 0]),
        visible: true, castShadow: false, receiveShadow: false, children: [],
      }, nodeId);
      add({
        id: newId("nd"), name: `Stem cross H ${skill.name}`, type: "mesh", materialId: stemCrossDark,
        geometry: { kind: "box", params: { width: 0.24, height: 0.05, depth: 0.065, radius: 0.01 } },
        transform: transform([0, 0.025, 0]),
        visible: true, castShadow: false, receiveShadow: false, children: [],
      }, nodeId);
      add({
        id: newId("nd"), name: `Stem cross V ${skill.name}`, type: "mesh", materialId: stemCrossDark,
        geometry: { kind: "box", params: { width: 0.065, height: 0.05, depth: 0.24, radius: 0.01 } },
        transform: transform([0, 0.025, 0]),
        visible: true, castShadow: false, receiveShadow: false, children: [],
      }, nodeId);
    } else if (skill.icon) {
      const iconId = newId("as");
      doc.assets[iconId] = { id: iconId, kind: "texture", name: skill.icon, hash: `icon-${skill.name}-v5`, size: 0 };
      const logoMaterial = material(`Logo ${skill.name}`, {
        color: "#ffffff", roughness: 0.2, transparent: true,
        maps: { map: iconId, normalMap: null, roughnessMap: null },
      });
      add({ id: newId("nd"), name: `Logo ${skill.name}`, type: "mesh", materialId: logoMaterial,
        geometry: { kind: "plane", params: { width: 0.64, height: 0.64 } },
        transform: { ...transform([0, KIT.logoY + 0.004, 0]), rotation: [-Math.PI / 2, 0, 0] },
        visible: true, castShadow: false, receiveShadow: false, children: [] }, nodeId);
    }

    const pressedStateId = newId("st");
    doc.states[pressedStateId] = { id: pressedStateId, nodeId, name: "Pressed", overrides: {
      [nodeId]: { "transform.position": [0, -KIT.keyHeight * 0.6, 0] },
    } };
    return { skill, nodeId, motionId, materialId, pressedStateId, labelId: label(skill.label, skill.shortDescription) };
  });

  // Unlit image planes preserve the original artwork under any scene lighting.
  // Original Spline frame center/rotation, converted from 296.7413-unit caps.
  const catId = group("Bongo cat", layout, [-0.277, 2.356, outerZ - 0.631]);
  doc.nodes[catId].transform.rotation = [-141.199253, -1.535221, -167.469916].map((angle) => angle * Math.PI / 180) as Vec3;
  doc.nodes[catId].visible = false;
  const catAssetId = newId("as");
  doc.assets[catAssetId] = { id: catAssetId, kind: "glb", name: "/assets/keyboard/bongo-frames.glb",
    hash: "2a16506ae6e6b571fc02a73e6822345a73e15de05a5a13b86a391fafd94fa908", size: 28292 };
  const frameIds = [0, 1].map((frame) => add({
    id: newId("nd"), name: `Bongo frame ${frame + 1}`, type: "model", assetId: catAssetId, path: String(frame),
    transform: transform([0, -5.336 * 289 / 457 / 2, 0], [5.336, 5.336 * 289 / 457, 1]),
    visible: frame === 0, castShadow: false, receiveShadow: false, children: [],
  }, catId)) as [string, string];
  return { document: doc, keys, boardId, spinId, revealId, catId, frameIds, labelsId, defaultLabelId, counter, counterId, columns: cols,
    pointerTargets: keys.map((k) => k.nodeId) };
}

export const resolveKeyboardAsset = async (asset: ChibiDocument["assets"][string]): Promise<string> =>
  asset.name === "keycaps.glb" ? KEYBOARD_MODEL_URL : asset.name;

/** Rasterized by the texture loader, then rendered on a scene mesh. */
function descriptionArtwork(text: string): string {
  const lines: string[] = [];
  const caption = text.replace(/\p{Extended_Pictographic}|[\uFE0F\u200D]/gu, "").trim();
  for (const word of caption.split(/\s+/)) {
    if (!lines.length || lines[lines.length - 1].length + word.length > 32) lines.push(word);
    else lines[lines.length - 1] += ` ${word}`;
  }
  const escape = (line: string) => line.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const size = Math.min(62, 244 / Math.max(lines.length, 1));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="300" viewBox="0 0 1120 300"><g fill="#ffdbe9" font-family="Arial, sans-serif" font-size="${size}" text-anchor="start">${lines.map((line, index) => `<text x="0" y="${78 + index * size * 1.2}">${escape(line)}</text>`).join("")}</g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function headingBounds(text: string): { width: number; left: number } {
  const metrics: Record<string, number[]> = headingMetrics;
  let advance = 0;
  let left = Infinity;
  let right = -Infinity;
  for (const character of text) {
    const [width, min, max] = metrics[character] ?? metrics["?"];
    left = Math.min(left, advance + min);
    right = Math.max(right, advance + max);
    advance += width;
  }
  return text ? { width: right - left, left } : { width: 0, left: 0 };
}
