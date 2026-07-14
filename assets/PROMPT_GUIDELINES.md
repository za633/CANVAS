Prompt Guidelines for Consistent Sandwich Assets

1) Global camera & composition settings (use these in every prompt):
- Angle: 45-degree three-quarter view
- Camera equivalent focal length: 50mm
- Lens: medium aperture (f/4 - f/5.6) for shallow but not extreme depth of field
- Distance: ingredient fills ~70-80% of canvas
- Canvas: 2048x2048, centered composition
- Lighting: natural-looking soft studio light (one key softbox + fill), soft shadows
- Background: transparent (no plate, no table)
- Color grading: neutral, slightly warm, high-fidelity
- Output: PNG or WebP with alpha, 16-bit if possible

2) Style and quality tokens (append to each asset prompt):
- "ultra-realistic, photorealistic, studio food photography, 8k detail, photoreal texture, minimal post-processing, premium cafe presentation"

3) Negative tokens (to avoid artifacts):
- "no text, no logo, no watermark, no hands, no plate, no table, no utensils, no extra props, avoid herbs unless part of ingredient"

4) Alignment and scale:
- Use the same seed or the same reference image when possible to keep perspective consistent.
- If your generator supports "reference image" or "camera parameters", set identical parameters.
- After generation, ensure exact canvas of 2048x2048 and center the subject. If needed, use an editor to nudge layers by identical pixel offsets until visual alignment is perfect.

5) Post-processing tips:
- If model outputs non-transparent backgrounds, run a background removal pass (automatic tools like remove.bg or an alpha-aware inpainting model).
- Trim any stray halos by expanding the alpha by 1-2px and feathering 0.5-1px.
- Normalize shadows across assets: if shadows differ too much, create a subtle shadow layer mask with identical shape and opacity across assets and composite.

6) File naming (must match exactly):
See list provided by user. Place under `assets/` subfolders.

7) QA checklist (manual or automated):
- Resolution: 2048x2048
- Format: PNG/WebP with alpha channel
- Transparent background
- Centering: subject centered within canvas
- Angle: consistent 45-degree view
- Shadow: soft studio shadow present and consistent
- No unwanted elements (text, plate, etc.)

