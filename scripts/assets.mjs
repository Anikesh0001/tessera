// Copies the engines that must be served as plain files into public/. Run by `npm install` and before builds.
import fs from 'fs'; import path from 'path';
const R = new URL('..', import.meta.url).pathname, N = R + 'node_modules/', P = R + 'public/'; const cp = (a, b) => { fs.mkdirSync(path.dirname(P + b), { recursive: true }); fs.cpSync(N + a, P + b, { recursive: true }); };
for (const d of ['cmaps', 'standard_fonts', 'wasm', 'iccs']) cp('pdfjs-dist/' + d, 'pdfjs/' + d);
for (const f of ['lstm', 'simd-lstm', 'relaxedsimd-lstm']) for (const e of ['wasm.js', 'wasm']) cp(`tesseract.js-core/tesseract-core-${f}.${e}`, `ocr/tesseract-core-${f}.${e}`);
cp('tesseract.js/dist/worker.min.js', 'ocr/worker.min.js'); cp('@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz', 'ocr/eng.traineddata.gz');
for (const f of ['vision_wasm_internal.js', 'vision_wasm_internal.wasm', 'vision_wasm_module_internal.js', 'vision_wasm_module_internal.wasm']) cp('@mediapipe/tasks-vision/wasm/' + f, 'vision/' + f);
for (const [a, b] of [['noto-sans/400Regular/NotoSans_400Regular', 'sans'], ['noto-sans/700Bold/NotoSans_700Bold', 'sans-b'], ['noto-sans/400Regular_Italic/NotoSans_400Regular_Italic', 'sans-i'], ['noto-sans/700Bold_Italic/NotoSans_700Bold_Italic', 'sans-bi'], ['noto-serif/400Regular/NotoSerif_400Regular', 'serif'], ['noto-serif/700Bold/NotoSerif_700Bold', 'serif-b'], ['noto-serif/400Regular_Italic/NotoSerif_400Regular_Italic', 'serif-i'], ['noto-serif/700Bold_Italic/NotoSerif_700Bold_Italic', 'serif-bi'], ['noto-sans-mono/400Regular/NotoSansMono_400Regular', 'mono'], ['noto-sans-mono/700Bold/NotoSansMono_700Bold', 'mono-b']]) cp(`@expo-google-fonts/${a}.ttf`, `fonts/${b}.ttf`);
console.log('assets ready');
