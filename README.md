# stephanieuu.github.io

Personal portfolio of **Jiahui Xu** (MSc Computer Science — Computer Graphics, Linköping University), published at <https://stephanieuu.github.io/>.

## Structure
- `/` — Aurora portfolio with an interactive day and night landscape, selected projects, about and contact.
- `/work/stereospace/` — StereoSpace stereo depth & 3D back-projection case study with interactive 15-scene Middlebury `trainingQ` benchmark.
- `/work/motion/` — Motion Android training-plan import UX case study.
- `/work/signtrack/` — SignTrack CPU hand tracking & participant-separated ASL baseline case study.
- `/work/issuepilot/` — IssuePilot human-in-the-loop GitHub issue triage & cross-repo audit case study.
- `/data/stereospace-benchmark.json` — Local benchmark JSON derived from StereoSpace's canonical `trainingQ` run.
- `/assets/` — Static CSS, lightweight JS, and optimized WebP figures.

## Homepage case studies

- [StereoSpace](https://stephanieuu.github.io/#case-stereospace) — stereo depth, point clouds and evaluation
- [Autumn Terrain](https://stephanieuu.github.io/#case-blender) — procedural modelling and shading in Blender
- [Motion](https://stephanieuu.github.io/#case-motion) — Android training plan import
- [Onyx Data](https://stephanieuu.github.io/#case-onyx) — marketing channel analysis
- [IssuePilot](https://stephanieuu.github.io/#case-issuepilot) — issue classification with human review

Use the sun or moon to change the light and the wave button to pause animation. The homepage respects reduced motion preferences.

## Maintenance
This repository hosts pre-built static HTML, CSS, JS, and verified media served directly from the `main` branch root with `.nojekyll`. The Aurora homepage is a standalone index.html built from a separate source directory. Retain the work directories and their dependencies when updating it. See [ATTRIBUTIONS.md](ATTRIBUTIONS.md) for dataset and media notices.
