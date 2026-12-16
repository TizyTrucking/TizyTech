/**
 * Higgsfield drop-in slots. Put rendered files in /public/assets/3d/ and set the
 * path here (e.g. "/assets/3d/hero-stage-1.mp4"). When a slot is set, the hero
 * plays the video instead of the built-in WebGL scene for that stage.
 * See HIGGSFIELD_PROMPTS.md for the exact generation prompts.
 */
export const higgsfieldAssets: { heroStage1: string | null; heroStage2: string | null } = {
  heroStage1: null,
  heroStage2: null,
};
