import {buildEditorialScenes, type EditorialSceneSpec} from "../../shared/editorial/EditorialNews";
import type {SceneComponent} from "../../shared/frame/ShortsTemplate";
import rawSpecs from "./scene-specs.json";

export const scenes: Record<string, SceneComponent> = buildEditorialScenes(
  rawSpecs as unknown as Record<string, EditorialSceneSpec>,
);
