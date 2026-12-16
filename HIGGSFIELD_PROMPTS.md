# Higgsfield 3D Motion Asset Manifest

The site renders an interactive Three.js hero out of the box (using the real logo). To upgrade to rendered footage:

1. Generate the clips below in Higgsfield, **attaching `/public/brand/tizy-mark.png` as the reference image** for Stage 1 so the logo shape stays accurate.
2. Export MP4 (H.264) or WebM, 1080x1080 or larger, under 6 MB each.
3. Drop the files into `/public/assets/3d/`.
4. Set the paths in `config/assets.ts` (`heroStage1`, `heroStage2`). The hero then plays the video in place of the WebGL scene.

## Hero Stage 1: Logo core (use this one)
File: `/public/assets/3d/hero-stage-1.mp4`. Reference image: `/public/brand/tizy-mark.png`

```
Ultra-clean 3D studio render of the attached logo: a glossy folded-ribbon letter 'Z' in electric royal blue (#1E2BFF) and cyan (#00E5FF) with a rising white arrow along its diagonal and two floating code brackets '< >' inside, keeping the exact shape of the reference. Floating over a soft ice-blue and white curved architectural studio background, slow smooth rotation, Apple keynote lighting, 60fps, 8k.
```

### Original spec prompt (does NOT match the supplied logo)
It describes a "TT" monogram with an orbital ring and two spheres, which is not the logo you provided. Kept for reference only.

```
Ultra-clean 3D studio render of interlocking geometric 'TT' monogram crafted from brushed midnight navy titanium (#04152D) and translucent glowing sky-blue glass (#56B4E9), encircled by a sleek metallic orbital ring with two luminous spheres, floating over a soft ice-blue and white curved architectural studio background, 60fps smooth rotation, Apple keynote lighting, 8k.
```

## Hero Stage 2: Floating Laptop & Holographic Dashboard (scroll-scrubbed)
File: `/public/assets/3d/hero-stage-2.mp4`

```
Sleek silver and midnight-navy aluminum laptop floating at a 3/4 angle over a reflective ice-blue surface, screen displaying a glowing futuristic AI automation and analytics dashboard, surrounded by floating frosted-glass UI widgets and sky-blue data nodes, smooth scroll-driven camera orbit and zoom, soft studio shadows, 60fps.
```

## 3D service icons
Built in code (`components/icons-3d/`): glossy clay rounded-square tiles with idle bobbing and mouse-tilt parallax. No render needed.

## Performance notes
- WebGL canvas DPR is capped at 1.5, mounts lazily, and pauses when off-screen.
- Blur orbs and tilt are disabled on coarse pointers.
- Reduced-motion users get the static logo.
