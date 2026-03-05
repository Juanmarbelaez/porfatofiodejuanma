

## Plan: Add 6 Real Experiences with Photos

### What changes

1. **Copy 6 uploaded images** to `src/assets/experiencias/` folder, one per experience.

2. **Update `Experiencia` interface** in `src/lib/cas-data.ts` to add an optional `imagen?: string` field for the hero photo of each experience.

3. **Replace `experienciasIniciales`** in `cas-data.ts`: remove the example experience and add the 6 real ones. Each will have:
   - The provided data (fecha, titulo, tipo, LO, resumen as descripcion)
   - `proposito`, `desafiosHabilidades`, `reflexion`, `loDemostracion` filled with coherent placeholder text marked "Pendiente por completar" (since the user only provided summaries, not full reflections)
   - `imagen` pointing to the imported asset
   - Appropriate tags

   Photo-to-experience mapping (in order):
   - `IMG_0406.jpeg` → Representante del curso
   - `WhatsApp_Image_2026-03-05...jpeg` → Presidente del Comité Escolar
   - `IMG_5531.jpeg` → Entrenamiento en el gimnasio
   - `IMG_1107.jpeg` → Podcast con Dra. Dayana
   - `image.png` → Macroproyecto Made in Colombia
   - `IMG_4726.jpeg` → Pre-lanzamiento Fundamental Academy

4. **Update `ExperienciaDetallePage.tsx`** to display the experience image as a hero/banner at the top of the detail view.

5. **Update `ExperienciasPage.tsx`** to show a thumbnail of the image in each experience card if available.

6. **Update `HomePage.tsx`** timeline section to reflect the new 6 experiences (no code logic change needed since it reads from `experienciasIniciales`, but the counts and LO coverage will auto-update).

### Technical detail

- Images imported via ES6 modules from `@/assets/experiencias/` for proper Vite bundling.
- The `imagen` field is optional so existing code won't break.
- Experience IDs will be slug-based: `representante-curso`, `presidente-comite`, `entrenamiento-gimnasio`, `podcast-dayana`, `macroproyecto-colombia`, `prelanzamiento-fundamental`.

