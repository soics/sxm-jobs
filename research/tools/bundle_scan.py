"""Read a site's downloaded JS/CSS bundles as plain text and report which libraries and techniques appear.

Usage: python3 -I bundle_scan.py <visit_dir>
Nothing is executed; files are only searched for known identifiers.
"""
import sys, os, re, json

d = os.path.join(sys.argv[1], "bundles")
SIGS = {
    "three.js": [r"WebGLRenderer", r"__THREE__"], "three REVISION": [r'REVISION\s*=\s*"(\d+)"', r'"(\d{3})(?:dev)?"\s*;\s*const\s+\w+\s*=\s*\{\s*LEFT'],
    "WebGPURenderer": [r"WebGPURenderer", r"WebGPUBackend"], "TSL nodes": [r"\bMeshStandardNodeMaterial\b|\bNodeMaterial\b|\buniform\(\s*"],
    "R3F": [r"@react-three/fiber|useFrame\b|__r3f"], "drei": [r"@react-three/drei|useGLTF|PerformanceMonitor"],
    "OGL": [r"\bnew\s+Renderer\(\{[^}]*dpr|ogl\b"], "PixiJS": [r"PIXI\.|pixi\.js"], "Babylon": [r"BABYLON\."],
    "GSAP": [r"gsap\.|GreenSock|_gsScope"], "ScrollTrigger": [r"ScrollTrigger"], "SplitText": [r"SplitText"], "Observer": [r"Observer\.create|gsap\.Observer"],
    "Lenis": [r"lenis", r"Lenis"], "Howler": [r"Howler|howler"], "Tone.js": [r"Tone\.js|ToneAudioNode"], "Web Audio": [r"AudioContext|createBiquadFilter|createOscillator"],
    "Rapier": [r"rapier"], "cannon": [r"cannon-es|CANNON\."], "Matter.js": [r"Matter\.Engine|matter-js"], "three-mesh-bvh": [r"acceleratedRaycast|MeshBVH"],
    "Draco": [r"DRACOLoader|draco_decoder"], "KTX2/Basis": [r"KTX2Loader|basis_transcoder"], "Meshopt": [r"MeshoptDecoder|meshopt"],
    "GLTFLoader": [r"GLTFLoader"], "RGBE/HDR": [r"RGBELoader|HDRLoader|EXRLoader"], "CSS3DRenderer": [r"CSS3DRenderer|CSS3DObject"],
    "EffectComposer": [r"EffectComposer"], "pmndrs postprocessing": [r"BloomEffect|EffectPass"], "RenderPipeline/PostProcessing": [r"\bPostProcessing\b|RenderPipeline"],
    "InstancedMesh": [r"InstancedMesh"], "BatchedMesh": [r"BatchedMesh"], "RenderTarget": [r"WebGLRenderTarget|RenderTarget"],
    "CatmullRomCurve3": [r"CatmullRomCurve3"], "AnimationMixer": [r"AnimationMixer"], "Raycaster": [r"Raycaster"],
    "Tweakpane": [r"tweakpane|Tweakpane"], "lil-gui": [r"lil-gui|GUI\("], "stats": [r"stats-gl|Stats\(\)"], "Theatre.js": [r"@theatre|theatre"],
    "React": [r"react\.production|__REACT_DEVTOOLS|react-dom|\$\$typeof"], "Vue": [r"__VUE__|createApp\("], "Nuxt": [r"__NUXT__|nuxt"], "Next.js": [r"__NEXT_DATA__|next/dist"],
    "Svelte": [r"svelte"], "Astro": [r"astro"], "Barba": [r"barba"], "Webflow": [r"Webflow"], "Framer": [r"framerusercontent|__framer"],
    "Sanity": [r"sanity\.io|cdn\.sanity"], "PostHog": [r"posthog"], "Google Analytics": [r"gtag\(|googletagmanager"], "Vercel analytics": [r"/_vercel/insights|vercel-analytics"],
    "View Transitions": [r"startViewTransition"], "OffscreenCanvas/Worker": [r"OffscreenCanvas|new Worker\("], "createImageBitmap": [r"createImageBitmap"],
    "compileAsync": [r"compileAsync"], "requestIdleCallback": [r"requestIdleCallback"], "prefers-reduced-motion": [r"prefers-reduced-motion"],
    "devicePixelRatio cap": [r"Math\.min\(\s*(?:window\.)?devicePixelRatio\s*,\s*[\d.]+"], "deviceMemory/hardwareConcurrency": [r"deviceMemory|hardwareConcurrency"],
    "gyroscope": [r"DeviceOrientationEvent|deviceorientation"], "gamepad": [r"getGamepads"], "WebSocket": [r"new WebSocket|socket\.io"],
    "localStorage": [r"localStorage"], "GLSL in bundle": [r"gl_FragColor|gl_Position|precision\s+(?:high|medium)p\s+float"], "WGSL in bundle": [r"@fragment|@vertex|@compute"],
}
found, sizes, revisions, dpr = {}, 0, set(), set()
files = sorted(os.listdir(d)) if os.path.isdir(d) else []
shader_count = 0
for f in files:
    s = open(os.path.join(d, f), "r", encoding="utf-8", errors="ignore").read()
    sizes += len(s)
    for k, pats in SIGS.items():
        for p in pats:
            m = re.search(p, s)
            if m:
                found.setdefault(k, set()).add(f[:40])
                if k == "three REVISION" and m.groups():
                    revisions.add(m.group(1))
                if k == "devicePixelRatio cap":
                    dpr.add(m.group(0)[:60])
                break
    shader_count += len(re.findall(r"void\s+main\s*\(\s*\)", s))
print(json.dumps({"files": len(files), "text_kb": round(sizes / 1024), "three_revision": sorted(revisions), "dpr_caps": sorted(dpr)[:5],
                  "glsl_main_functions": shader_count, "found": sorted(found.keys())}, indent=0))
