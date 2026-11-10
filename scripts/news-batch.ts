/**
 * `bun run news-batch <batch.json> [--tts] [--build]`
 *
 * Industrial Batch News Video Generator for create-video-v2.0.
 * Takes a JSON file containing one or more Editorial News video specs,
 * registers their verified sources & facts into docs/facts/, scaffolds
 * each video under src/videos/<id>/ with the Editorial Paper theme,
 * and optionally runs TTS + render + cover + loudness normalization (-13 LUFS)
 * + platform encode + social caption generation in one automated pipeline.
 */
import {existsSync, mkdirSync, readFileSync} from "node:fs";
import {join} from "node:path";
import type {EditorialCoverStyle, EditorialSceneSpec} from "../src/shared/editorial/EditorialNews";
import {estimateVoice, writeVoice, type Narration} from "./lib/narration";
import {die, flag, p, videoDir} from "./lib/paths";
import {must} from "./lib/proc";

export type NewsBatchItem = {
  id: string;
  title: string;
  theme?: "editorial" | "dark" | "medical";
  flow?: string;
  visual?: string[];
  language?: string;
  voice?: {
    engine: string;
    voice: string;
    tempo?: number;
  };
  pronounce?: Record<string, string>;
  spelling?: Record<string, string>;
  source: {
    id: string;
    title: string;
    url: string;
    publisher: string;
    licence?: string;
    accessed?: string;
  };
  facts: Array<{
    id: string;
    claim: string;
    value: string;
  }>;
  cover: {
    style?: EditorialCoverStyle;
    kicker: string;
    headline: string[];
    stat: string;
    stamp: string;
    mediaSrc?: string;
    polaroid?: {
      src: string;
      caption: string;
    };
    splitVs?: {
      leftLabel: string;
      leftPoints: string[];
      rightLabel: string;
      rightPoints: string[];
    };
    dossier?: {
      code?: string;
      quote: string;
      source: string;
    };
    spotlight?: {
      percent?: number;
      statLabel: string;
      points: string[];
    };
  };
  channelBadge?: {
    logoSrc: string;
    handle: string;
    hashtag?: string;
    position?: "top-left" | "bottom";
  };
  scenes: Array<{
    id: string;
    lines: Array<{text: string; fact?: string}>;
    visualSpec: EditorialSceneSpec;
  }>;
  caption?: string;
  hashtags?: string[];
};

const batchPath = process.argv.slice(2).find((a) => !a.startsWith("-"));
if (!batchPath || !existsSync(batchPath)) {
  die("usage: bun run news-batch <path/to/batch.json> [--tts] [--build]");
}

const runTts = Boolean(flag("tts")) || Boolean(flag("build"));
const runBuild = Boolean(flag("build"));

const raw = JSON.parse(readFileSync(batchPath!, "utf8"));
const items: NewsBatchItem[] = Array.isArray(raw) ? raw : [raw];

const sourcesPath = p("docs/facts/sources.json");
const factsPath = p("docs/facts/facts.json");
const sources = JSON.parse(readFileSync(sourcesPath, "utf8")) as Array<Record<string, unknown>>;
const facts = JSON.parse(readFileSync(factsPath, "utf8")) as Array<Record<string, unknown>>;

const today = new Date().toISOString().slice(0, 10);

for (const item of items) {
  console.log(`\n=== [news-batch] Scaffolding "${item.id}" (${item.title}) ===`);

  // 1. Upsert source in docs/facts/sources.json
  const existingSourceIdx = sources.findIndex((s) => s.id === item.source.id);
  const sourceRecord = {
    id: item.source.id,
    title: item.source.title,
    url: item.source.url,
    publisher: item.source.publisher,
    licence: item.source.licence ?? "Public statistical data / fair news reporting; cited on frame",
    accessed: item.source.accessed ?? today,
  };
  if (existingSourceIdx >= 0) sources[existingSourceIdx] = sourceRecord;
  else sources.push(sourceRecord);

  // 2. Upsert facts in docs/facts/facts.json with usedIn tracking
  for (const f of item.facts) {
    const usedScenes = item.scenes
      .filter((s) => s.lines.some((l) => l.fact === f.id))
      .map((s) => s.id);
    const existingFactIdx = facts.findIndex((x) => x.id === f.id);
    const prevUsedIn =
      existingFactIdx >= 0 && Array.isArray(facts[existingFactIdx].usedIn)
        ? (facts[existingFactIdx].usedIn as Array<{video: string; scenes: string[]}>).filter((u) => u.video !== item.id)
        : [];
    const mergedUsedIn = usedScenes.length ? [...prevUsedIn, {video: item.id, scenes: usedScenes}] : prevUsedIn;
    const factRecord = {
      id: f.id,
      claim: f.claim,
      value: f.value,
      status: "verified",
      sources: [item.source.id],
      checkedAt: today,
      usedIn: mergedUsedIn,
    };
    if (existingFactIdx >= 0) facts[existingFactIdx] = factRecord;
    else facts.push(factRecord);
  }

  // 3. Create brief in briefs/<id>.md
  mkdirSync(p("briefs"), {recursive: true});
  const briefContent = `# Brief: ${item.title}

- **ID:** \`${item.id}\`
- **Flow:** \`${item.flow ?? "L"}\` (Editorial News & Data Explainer)
- **Visuals:** \`${(item.visual ?? ["news-photo", "archive-plate"]).join(", ")}\`
- **Source:** ${item.source.title} (${item.source.publisher}) — ${item.source.url}

## Social Post Caption
${item.caption ?? item.title}

${(item.hashtags ?? ["#tintuc", "#kinhte", "#xuatnhapkhau", "#fyp"]).join(" ")}
`;
  await Bun.write(p("briefs", `${item.id}.md`), briefContent);

  // 4. Create video directory and files under src/videos/<id>/
  const dir = videoDir(item.id);
  mkdirSync(dir, {recursive: true});

  await Bun.write(join(dir, "video.json"), `${JSON.stringify({format: "portrait", mode: "short"}, null, 2)}\n`);

  const narration: Narration = {
    id: item.id,
    flow: item.flow ?? "L",
    visual: item.visual ?? ["news-photo", "archive-plate"],
    language: item.language ?? "vi",
    voice: item.voice ?? {
      engine: "vieneu",
      voice: "Exim",
      tempo: 1,
    },
    pause: {line: 0.4, scene: 0.75},
    outroHold: 3,
    pronounce: item.pronounce ?? {},
    spelling: item.spelling ?? {},
    scenes: item.scenes.map((s) => ({
      id: s.id,
      lines: s.lines,
    })),
  };
  await Bun.write(join(dir, "narration.json"), `${JSON.stringify(narration, null, 2)}\n`);

  const sceneSpecs: Record<string, EditorialSceneSpec> = {};
  for (const s of item.scenes) {
    sceneSpecs[s.id] = s.visualSpec;
  }
  await Bun.write(join(dir, "scene-specs.json"), `${JSON.stringify(sceneSpecs, null, 2)}\n`);

  const scenesTsx = `import {buildEditorialScenes, type EditorialSceneSpec} from "../../shared/editorial/EditorialNews";
import type {SceneComponent} from "../../shared/frame/ShortsTemplate";
import rawSpecs from "./scene-specs.json";

export const scenes: Record<string, SceneComponent> = buildEditorialScenes(
  rawSpecs as unknown as Record<string, EditorialSceneSpec>,
);
`;
  await Bun.write(join(dir, "scenes.tsx"), scenesTsx);

  const isDarkTheme = item.theme === "dark";
  const isMedicalTheme = item.theme === "medical";
  const backdropName = isDarkTheme
    ? "DarkDataBackdrop"
    : isMedicalTheme
      ? "MedicalBackdrop"
      : "EditorialPaperBackdrop";
  const paletteName = isDarkTheme
    ? "DARK_PALETTE"
    : isMedicalTheme
      ? "MEDICAL_PALETTE"
      : "EDITORIAL_PALETTE";
  const badgeJsx = item.channelBadge
    ? `<EditorialChannelBadge logoSrc=${JSON.stringify(item.channelBadge.logoSrc)} handle=${JSON.stringify(item.channelBadge.handle)}${item.channelBadge.hashtag ? ` hashtag=${JSON.stringify(item.channelBadge.hashtag)}` : ""}${item.channelBadge.position ? ` position=${JSON.stringify(item.channelBadge.position)}` : ""} palette={${paletteName}} />`
    : "";

  const videoTsx = `import React from "react";
import {AbsoluteFill} from "remotion";
import {${backdropName}${item.channelBadge ? ", EditorialChannelBadge" : ""}} from "../../shared/editorial/EditorialNews";
import {SafeZones} from "../../shared/frame/SafeZones";
import {ShortsTemplate} from "../../shared/frame/ShortsTemplate";
import {${paletteName}} from "../../shared/theme";
import {scenes} from "./scenes";
import {FPS, OUTRO_HOLD, VOICE} from "./timing";

export const Video: React.FC<{safe: boolean}> = ({safe}) => (
  <AbsoluteFill>
    <ShortsTemplate
      voice={VOICE}
      fps={FPS}
      outroHold={OUTRO_HOLD}
      scenes={scenes}
      palette={${paletteName}}
      background={<${backdropName} />}
      safe={false}
    />
    ${badgeJsx}
    {safe ? <SafeZones /> : null}
  </AbsoluteFill>
);
`;
  await Bun.write(join(dir, "Video.tsx"), videoTsx);

  const coverChannelBadgeObj = item.channelBadge
    ? {
        logoSrc: item.channelBadge.logoSrc,
        handle: item.channelBadge.handle,
        ...(item.channelBadge.hashtag ? {hashtag: item.channelBadge.hashtag} : {}),
      }
    : undefined;

  const coverTsx = `import React from "react";
import {AbsoluteFill} from "remotion";
import {
  ${backdropName},
  EditorialCoverCard,
} from "../../shared/editorial/EditorialNews";
import {SafeCheck} from "../../shared/frame/SafeCheck";
import {${paletteName}} from "../../shared/theme";

const p = ${paletteName};

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <${backdropName} palette={p} />
      <EditorialCoverCard
        style=${JSON.stringify(item.cover.style ?? "polaroid")}
        kicker=${JSON.stringify(item.cover.kicker)}
        headline={${JSON.stringify(item.cover.headline)}}
        stat=${JSON.stringify(item.cover.stat)}
        stamp=${JSON.stringify(item.cover.stamp)}${item.cover.mediaSrc ? `\n        mediaSrc=${JSON.stringify(item.cover.mediaSrc)}` : ""}${item.cover.polaroid ? `\n        polaroid={${JSON.stringify(item.cover.polaroid)}}` : ""}${item.cover.splitVs ? `\n        splitVs={${JSON.stringify(item.cover.splitVs)}}` : ""}${item.cover.dossier ? `\n        dossier={${JSON.stringify(item.cover.dossier)}}` : ""}${item.cover.spotlight ? `\n        spotlight={${JSON.stringify(item.cover.spotlight)}}` : ""}${coverChannelBadgeObj ? `\n        channelBadge={${JSON.stringify(coverChannelBadgeObj)}}` : ""}
        palette={p}
      />
    </AbsoluteFill>
  </SafeCheck>
);
`;
  await Bun.write(join(dir, "Cover.tsx"), coverTsx);

  const timingTs = `import {FPS} from "../../shared/theme";
import {sceneTimings, totalFrames, withCaptions, type Voice} from "../../shared/timings";
import narration from "./narration.json";
import rawVoice from "./voice.json";

export {FPS};
export const VOICE: Voice = withCaptions(rawVoice as unknown as Voice, narration);
export const OUTRO_HOLD = narration.outroHold;
export const DURATION = totalFrames(VOICE, FPS, OUTRO_HOLD);
export const TIMINGS = sceneTimings(VOICE, FPS, OUTRO_HOLD);
`;
  await Bun.write(join(dir, "timing.ts"), timingTs);

  const entryTsx = `import React from "react";
import {Composition, registerRoot, Still} from "remotion";
import {loadFont} from "../../shared/font";
import {H, W} from "../../shared/theme";
import {Cover} from "./Cover";
import {DURATION, FPS} from "./timing";
import {Video} from "./Video";

loadFont();

const Root: React.FC = () => (
  <>
    <Composition id="Video" component={Video} durationInFrames={DURATION} fps={FPS} width={W} height={H} defaultProps={{safe: false}} />
    <Still id="Cover" component={Cover} width={W} height={H} defaultProps={{safe: false}} />
  </>
);

registerRoot(Root);
`;
  await Bun.write(join(dir, "entry.tsx"), entryTsx);

  if (!existsSync(join(dir, "voice.json"))) {
    await writeVoice(join(dir, "voice.json"), estimateVoice(narration));
  }
}

await Bun.write(sourcesPath, `${JSON.stringify(sources, null, 2)}\n`);
await Bun.write(factsPath, `${JSON.stringify(facts, null, 2)}\n`);
console.log(`\n✓ Updated docs/facts/sources.json and docs/facts/facts.json`);

for (const item of items) {
  if (runTts) {
    console.log(`\n→ Synthesising TTS for "${item.id}"...`);
    await must("bun", ["scripts/tts.ts", item.id], {inherit: true, timeoutMs: 30 * 60_000});
    const sbPath = join(videoDir(item.id), "storyboard.json");
    if (!existsSync(sbPath)) {
      await must("bun", ["scripts/storyboard.ts", item.id, "--init"], {inherit: true});
    } else {
      await must("bun", ["scripts/storyboard.ts", item.id, "--sync"], {inherit: true});
    }
    if (existsSync(sbPath)) {
      const sb = JSON.parse(readFileSync(sbPath, "utf8")) as {shots?: Array<Record<string, unknown>>};
      const defaultSizes = ["MS", "CU", "WS", "CU", "MS", "ECU"];
      for (const [idx, s] of (sb.shots ?? []).entries()) {
        if (!s.size || s.size === "wide") s.size = defaultSizes[idx % defaultSizes.length];
        if (!s.camera) s.camera = "push-in 1.0 -> 1.06";
        if (!s.onScreen) s.onScreen = `${String(s.lineText ?? "").slice(0, 72)}...`;
        s.status = "built";
      }
      await Bun.write(sbPath, `${JSON.stringify(sb, null, 2)}\n`);
    }
  }
  if (runBuild) {
    console.log(`\n→ Rendering video & cover for "${item.id}"...`);
    await must("bun", ["scripts/remotion.ts", "render", item.id], {inherit: true, timeoutMs: 30 * 60_000});
    await must("bun", ["scripts/remotion.ts", "cover", item.id], {inherit: true, timeoutMs: 10 * 60_000});
    await must("bun", ["scripts/normalize.ts", item.id], {inherit: true, timeoutMs: 10 * 60_000});
    await must("bun", ["scripts/encode.ts", item.id], {inherit: true, timeoutMs: 10 * 60_000});
    const outDir = p("out", item.id);
    mkdirSync(outDir, {recursive: true});
    const postTxt = `${item.title}\n\n${item.caption ?? ""}\n\n${(item.hashtags ?? []).join(" ")}\n`;
    const pinnedTxt = `📌 Nguồn đối chiếu: ${item.source.title} (${item.source.publisher})\n👉 ${item.source.url}\n`;
    await Bun.write(join(outDir, "caption.txt"), postTxt);
    await Bun.write(join(outDir, "pinned-comment.txt"), pinnedTxt);
    console.log(`✓ Completed full build for "${item.id}" -> out/${item.id}/${item.id}-upload.mp4`);
  }
}
