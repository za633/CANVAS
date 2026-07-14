Professional Sandwich Builder Assets

This folder contains the assets spec and prompts to generate a complete set of photo-realistic transparent PNG/WebP ingredients for a live sandwich builder.

Goal: Produce square (2048×2048) transparent images with consistent camera, lighting, perspective and scale so layers can be stacked automatically.

What I added:
- folders: `breads/`, `sauces/`, `fillings/`, `cheese/`, `vegetables/`
- `asset-prompts.json`: per-file prompts (use with image-generation service)
- `generate_assets.ps1`: example PowerShell script to batch-generate assets via an API (replace placeholders with your API keys)
- `README.md` (this file) with guidance and QA checklist

Important notes:
- I cannot generate photo-realistic images directly from this environment.
- Use the prompts in `asset-prompts.json` with an image-generation service (Stable Diffusion XL, DALL·E, Midjourney, or a professional photographer) and then post-process to ensure alpha transparency and exact 2048×2048 canvas with center alignment.

QA checklist (run after generation):
- Files are 2048×2048 PNG/WebP with alpha
- Transparent background (no halos)
- Camera angle: 45° (three-quarter) consistent across all assets
- Centered composition; the sandwich footprint occupies ~70-80% of canvas
- Soft studio shadow under ingredient consistent across assets
- No plates/hands/text/logos
- Top/bottom breads are separated (top with underside visible)
- Sauces are transparent layers with natural spread
- Save files using exact filenames and folders per spec

If you want, I can run an automated generation script for you — provide an API key for the image generation provider you prefer, or I can prepare a finer-tuned prompt set for a specific model.
