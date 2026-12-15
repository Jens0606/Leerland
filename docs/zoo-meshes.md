# Real 3D models in the zoo (Meshy AI GLB files)

## Add an animal
1. Make the model in Meshy AI and download it as GLB (one mesh, one material, standing, no skin or animation).
2. Shrink it (optional but recommended; needs Python Pillow):
   `python3 scripts/shrink-glb.py in.glb public/zoo/models/<name>.glb 1024`
   This keeps the mesh, shrinks the colour and normal pictures to 1024 px, drops the metal/roughness picture and stores the
   indices as 16 bit. The lion went from 7.9 MB to 3.4 MB, the zebra from 8.4 MB to 2.8 MB.
3. Add one line to `MESH_MODELS` in `src/zoo/3d/meshmodels.ts`, keyed by the species id:
   `'plains-zebra': { url: 'zoo/models/zebra.glb', scale: 1, yawOffset: 90, groundY: 0 }`
   - `yawOffset`: Meshy models face +Z, the zoo wants them facing right (+X), so 90 is normal.
   - `scale`: 1 is as big as the drawn animal of that species; change it if the picture looks too big or small.
   - `groundY`: lifts (+) or sinks (-) the feet, in the file's units (0 puts the lowest point on the ground).
   - `sleepSquash` (0.8) how low it lies when asleep; `gain` (1) brightness.
4. Look at it: `node tests/browser/zoo-mesh-pic.cjs /tmp/pics <species-id> 2 40 idle 0 68,0,90`, then run `tests/browser/zoo-lion.cjs` (lion and zebra in a pen).
5. Add a line to the credits in `src/i18n.ts` (`creditsMeshes`).

## How it works
- The file is fetched, parsed (`3d/glb.ts`, no libraries) and put on the GPU (`3d/mesh.ts`) the first time such an animal is
  drawn. Until then the flat art is shown. If anything fails the old shape-built animal is drawn.
- Sprites, not live 3D: each pose, frame and facing is rendered once into the shared sprite cache (walk 12 frames for big
  animals, 8 for small; idle 8; eat 6; sleep 1; each also mirrored for the other direction). Nothing is rendered per frame.
- Light and colours match the other 3D animals (warm sun from the upper left, cool fill, grass bounce, rim light). The
  ground shadow is the zoo's usual blob shadow.
- Baby and elderly animals are the same model scaled and made a little wider by the zoo (`growth.ts`).
- 3D tick box off: the old flat art is used (the mesh is not even downloaded).

## Size and speed advice
- Up to about 150,000 triangles is fine (sprites are rendered once). Textures 1024 px are plenty: animals are small on screen.
- Standing pose, legs apart, feet flat on the same level, facing straight ahead, tail not too long (it widens the picture).
- The files are precached by the service worker (`glb` in `vite.config.ts`, limit 5 MB each).

## Numbers
- Lion: 61,232 vertices, 109,000 triangles, long axis Z, faces +Z, 3.4 MB after shrinking; `yawOffset 90`, `scale 1`.
- Zebra: 34,471 vertices, 62,576 triangles, 2.8 MB after shrinking; `yawOffset 90`, `scale 1`.
