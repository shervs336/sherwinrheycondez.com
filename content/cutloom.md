# Cutloom: case study

**Role:** Design and development (solo)
**Type:** On-device AI web app (PWA)
**Stack:** Next.js 16, TypeScript, Tailwind CSS v4, Transformers.js v4, ONNX Runtime Web (WebGPU/WebAssembly), service worker, Vercel
**Links:** [Live site](https://cutloom-blush.vercel.app) · [Code](https://github.com/shervs336/cutloom)

![Cutloom](thumbnail@2x.png)

---

## Short version (for a portfolio card)

> A background remover and 4× upscaler that runs entirely in the browser on WebGPU, with a CPU fallback. Nothing is uploaded, it works offline as an installable app, and a live network panel proves no image ever leaves the device.

---

## Problem

Most background-removal and upscaling sites upload your photo to a server. That's a problem for product shots under NDA, personal photos, or anyone on a slow connection. They also tend to need accounts and credits.

The goal was the same results with no upload, no account and no running cost, plus proof of the privacy claim rather than a promise.

## Approach

- **Run the models on the visitor's device.**
  - Transformers.js and ONNX Runtime Web run in a Web Worker, so the page stays smooth.
  - WebGPU is used when available, with a multi-threaded WebAssembly fallback.
- **Pick models that are both permissive and practical in a browser.** This ruled out the most popular choices (see below).
- **Make privacy visible.** The worker reports every request it makes, and the page shows them grouped by destination, with "anywhere else" expected to stay at zero.
- **Work offline.**
  - A service worker caches the app and the self-hosted runtime.
  - Model weights stay in the browser's storage.
  - The app is installable.

![Privacy panel](screenshots/desktop/06-privacy.png)

## Key decisions

| Decision | Why |
|---|---|
| BiRefNet-lite at 512 px (MIT) for "any object" | RMBG is non-commercial and ISNet is AGPL. The 1024 px BiRefNet exceeded a GPU limit and ran out of memory on the CPU; the 512 px export runs on both. |
| MODNet (Apache-2.0) as a fast "People" option | 13 MB and about 1 s, but it only recognizes people, so samples always use "Any object" and the app offers to switch when the People model keeps almost nothing. |
| Real-ESRGAN x4v3 (BSD-3) instead of Swin2SR | About 6× faster in the browser (2 s vs 13 s per tile). Swin2SR's older exports also had broken output shapes. |
| Fixed metadata in the upscaler's ONNX file | Its output reused the input's symbolic size names. ONNX Runtime's WebGPU backend rejected that; renaming two strings fixed it without touching the weights. |
| Fixed-size overlapping tiles | Flat memory, shaders compile once, no seams, and a real progress count. |
| Automatic CPU fallback, at load and mid-run | GPUs differ; a model that fails on one GPU should still finish, more slowly, instead of erroring. |
| Self-hosted ONNX Runtime and upscaler | No third-party CDN, cacheable for offline use, and nothing to break if a mirror disappears. |
| Cross-origin isolation headers | Unlocks threads for the CPU path while still allowing model downloads (CORS). |

## Testing

- **28 browser tests (headless Chrome), all passing:**
  - **Results:** cutout transparency, backgrounds, export, the slider keyboard, upscaling with tile progress, and pasting
  - **Guards:** non-image files are refused
  - **Privacy panel:** "anywhere else" stays at 0, and models are listed as saved
  - **Offline:** the app loads and cuts out an image with no connection
  - **Phone layout:** a check that would have caught a real overflow bug, which it did
- **Forced CPU runs:** both tools work without WebGPU.

## Result

- Live, free to run, and no backend at all: a fully static site.
- **Lighthouse:** Desktop 100 / 100 / 100 / 100. Mobile 92 / 100 / 100 / 100.
- Typical times on an integrated-GPU laptop:
  - people cutout: about 1 s
  - any-object cutout: about 7 s
  - 4× upscale of a 320 px image: about 9 s

| Upscale 4× | Mobile |
|---|---|
| ![Upscale](screenshots/desktop/05-upscale.png) | ![Mobile](screenshots/mobile/02-cutout.png) |

## What I'd do next

- A brush to refine edges by hand where the mask is unsure (hair, glass).
- Batch processing of a folder, with a ZIP download.
- Detect slow devices and suggest the portrait model or a smaller size first.
