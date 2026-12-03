(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * app/page.tsx  —  PAGE 1: Landing / Index
 * Popup selamat datang memakai gambar /ui/popups/popup_welcome.png (240x162 px seni, dari memori_pack_v2).
 * Tombol "Mulai Petualangan" sudah ter-bake di gambar, jadi cukup diberi area klik transparan
 * tepat di atasnya. Bila gambar gagal dimuat, tampil panel CSS cadangan seperti versi sebelumnya.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SunnyLandBackground$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SunnyLandBackground.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/contexts/GameContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
// ── UKURAN & HOTSPOT POPUP (satuan px seni pada popup_welcome.png) ──
const POPUP_SRC = '/ui/popups/popup_welcome.png';
const POPUP_W = 240;
const POPUP_H = 162;
const START_BTN = {
    x: 54,
    y: 118,
    w: 128,
    h: 24
}; // posisi tombol "MULAI PETUALANGAN" di dalam gambar
/** Skala bilangan bulat agar pixel tetap tajam; mengikuti lebar & tinggi layar. */ function usePopupScale(maxScale = 4) {
    _s();
    const [scale, setScale] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(3);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePopupScale.useEffect": ()=>{
            const update = {
                "usePopupScale.useEffect.update": ()=>{
                    const byWidth = Math.floor((window.innerWidth - 32) / POPUP_W);
                    const byHeight = Math.floor(window.innerHeight * 0.6 / POPUP_H);
                    setScale(Math.max(1, Math.min(maxScale, byWidth, byHeight)));
                }
            }["usePopupScale.useEffect.update"];
            update();
            window.addEventListener('resize', update);
            return ({
                "usePopupScale.useEffect": ()=>window.removeEventListener('resize', update)
            })["usePopupScale.useEffect"];
        }
    }["usePopupScale.useEffect"], [
        maxScale
    ]);
    return scale;
}
_s(usePopupScale, "LXARW/WAD5D8OvTTrZ6xk10AHt8=");
// ── POPUP SELAMAT DATANG (gambar + area klik) ─────────────────
function WelcomePopup({ onStart, fallback }) {
    _s1();
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [hover, setHover] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [pressed, setPressed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const scale = usePopupScale();
    if (failed) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: fallback
    }, void 0, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 44,
        columnNumber: 22
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative mx-auto select-none",
        style: {
            width: POPUP_W * scale,
            height: POPUP_H * scale
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: POPUP_SRC,
                alt: "Selamat datang di Memori & Ingatan",
                width: POPUP_W * scale,
                height: POPUP_H * scale,
                draggable: false,
                onError: ()=>setFailed(true),
                style: {
                    display: 'block',
                    imageRendering: 'pixelated'
                }
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-label": "Mulai Petualangan",
                onClick: onStart,
                onMouseEnter: ()=>setHover(true),
                onMouseLeave: ()=>{
                    setHover(false);
                    setPressed(false);
                },
                onMouseDown: ()=>setPressed(true),
                onMouseUp: ()=>setPressed(false),
                onTouchStart: ()=>setPressed(true),
                onTouchEnd: ()=>setPressed(false),
                className: "absolute cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300",
                style: {
                    left: START_BTN.x * scale,
                    top: START_BTN.y * scale,
                    width: START_BTN.w * scale,
                    height: START_BTN.h * scale,
                    border: 0,
                    padding: 0,
                    background: pressed ? 'rgba(0,0,0,0.22)' : hover ? 'rgba(255,255,255,0.16)' : 'transparent',
                    transition: 'background 80ms'
                }
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
_s1(WelcomePopup, "0AL8Kb0LBDuEcQjOC2t+WhDTnFc=", false, function() {
    return [
        usePopupScale
    ];
});
_c = WelcomePopup;
// ── PANEL CSS CADANGAN (dipakai bila popup_welcome.png tidak ditemukan) ──
function WelcomeFallbackPanel({ onStart, showPress }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pixel-panel mx-auto w-full max-w-2xl rounded-none p-6 text-center md:p-10",
        style: {
            border: '4px solid #FFD700'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-pixel mb-4 text-xs md:text-sm",
                style: {
                    color: '#87CEEB',
                    letterSpacing: 2
                },
                children: "✦ PIXEL GAME 2D ✦"
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "font-pixel mb-2 leading-relaxed",
                style: {
                    fontSize: 'clamp(18px, 4vw, 36px)',
                    color: '#FFD700',
                    textShadow: '4px 4px 0 #8B6355, 2px 2px 0 #000',
                    lineHeight: 1.5
                },
                children: "MEMORI"
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "font-pixel mb-6",
                style: {
                    fontSize: 'clamp(10px, 2.5vw, 20px)',
                    color: '#98FB98',
                    letterSpacing: 3,
                    textShadow: '2px 2px 0 #2d6a27'
                },
                children: "& INGATAN"
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    height: 3,
                    background: 'linear-gradient(90deg, transparent, #FFD700, transparent)',
                    marginBottom: 20
                }
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 109,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-pixel mb-8",
                style: {
                    fontSize: 'clamp(7px, 1.5vw, 10px)',
                    color: '#DDA0DD',
                    lineHeight: 2.2
                },
                children: [
                    "Kumpulkan serpihan kenangan yang tersebar",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this),
                    "di Negeri Sunny Land yang cerah."
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: onStart,
                className: "btn-pixel mx-auto",
                style: {
                    fontSize: 'clamp(8px, 2vw, 12px)'
                },
                children: "▶ MULAI PETUALANGAN"
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-pixel mt-6",
                style: {
                    fontSize: 8,
                    color: '#87CEEB',
                    opacity: showPress ? 1 : 0,
                    transition: 'opacity 0.1s'
                },
                children: "Tekan ENTER atau SPACE untuk mulai"
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 118,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 90,
        columnNumber: 5
    }, this);
}
_c1 = WelcomeFallbackPanel;
// ── SERPIHAN KENANGAN (frame dari serpihan_kenangan_sheet.png) ──
const GEM_SHEET = '/sprites/items/serpihan_kenangan_sheet.png'; // 16 frame 16x16: tiap jenis 4 frame kilau
const GEM_SCALE = 2;
function GemSprite({ typeIndex, tick, color }) {
    _s2();
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    if (failed) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MemoryGem, {
        color: color
    }, void 0, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 131,
        columnNumber: 22
    }, this);
    const frame = typeIndex * 4 + tick % 4;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: GEM_SHEET,
                alt: "",
                onError: ()=>setFailed(true),
                style: {
                    display: 'none'
                }
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 136,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "mx-auto",
                style: {
                    width: 16 * GEM_SCALE,
                    height: 16 * GEM_SCALE,
                    backgroundImage: `url(${GEM_SHEET})`,
                    backgroundSize: `${16 * 16 * GEM_SCALE}px ${16 * GEM_SCALE}px`,
                    backgroundPosition: `-${frame * 16 * GEM_SCALE}px 0`,
                    backgroundRepeat: 'no-repeat',
                    imageRendering: 'pixelated'
                }
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 137,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 134,
        columnNumber: 5
    }, this);
}
_s2(GemSprite, "BFa/7w0IiJnSoWJxZHxuU4kOwF4=");
_c2 = GemSprite;
function MemoryGem({ color }) {
    const box = (top, left, w, h, bg)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                position: 'absolute',
                top,
                left,
                width: w,
                height: h,
                background: bg
            }
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 156,
            columnNumber: 5
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            position: 'relative',
            width: 20,
            height: 24,
            imageRendering: 'pixelated',
            margin: '0 auto'
        },
        children: [
            box(0, 6, 8, 4, color),
            box(4, 2, 16, 10, color),
            box(4, 2, 8, 10, `${color}CC`),
            box(14, 4, 12, 6, color),
            box(20, 8, 4, 4, color),
            box(5, 4, 4, 4, 'rgba(255,255,255,0.6)')
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 159,
        columnNumber: 5
    }, this);
}
_c3 = MemoryGem;
// ── HALAMAN ───────────────────────────────────────────────────
function LandingContent() {
    _s3();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [showPress, setShowPress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [gemTick, setGemTick] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // teks "tekan ENTER" berkedip
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LandingContent.useEffect": ()=>{
            const timer = setInterval({
                "LandingContent.useEffect.timer": ()=>setShowPress({
                        "LandingContent.useEffect.timer": (v)=>!v
                    }["LandingContent.useEffect.timer"])
            }["LandingContent.useEffect.timer"], 700);
            return ({
                "LandingContent.useEffect": ()=>clearInterval(timer)
            })["LandingContent.useEffect"];
        }
    }["LandingContent.useEffect"], []);
    // animasi kilau serpihan
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LandingContent.useEffect": ()=>{
            const timer = setInterval({
                "LandingContent.useEffect.timer": ()=>setGemTick({
                        "LandingContent.useEffect.timer": (t)=>t + 1
                    }["LandingContent.useEffect.timer"])
            }["LandingContent.useEffect.timer"], 180);
            return ({
                "LandingContent.useEffect": ()=>clearInterval(timer)
            })["LandingContent.useEffect"];
        }
    }["LandingContent.useEffect"], []);
    const start = ()=>router.push('/menu');
    // pintasan keyboard
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LandingContent.useEffect": ()=>{
            const onKey = {
                "LandingContent.useEffect.onKey": (e)=>{
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        router.push('/menu');
                    }
                }
            }["LandingContent.useEffect.onKey"];
            window.addEventListener('keydown', onKey);
            return ({
                "LandingContent.useEffect": ()=>window.removeEventListener('keydown', onKey)
            })["LandingContent.useEffect"];
        }
    }["LandingContent.useEffect"], [
        router
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden",
        style: {
            minHeight: '100svh'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SunnyLandBackground$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                variant: "title",
                animateAtmosphere: true
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 208,
                columnNumber: 7
            }, this),
            sparklePositions.map((pos, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "pointer-events-none absolute rounded-none",
                    style: {
                        left: `${pos.x}%`,
                        top: `${pos.y}%`,
                        width: 4,
                        height: 4,
                        background: '#FFD700',
                        opacity: 0.8,
                        animation: `twinkle ${pos.delay}s step-end infinite`,
                        animationDelay: `${pos.offset}s`,
                        imageRendering: 'pixelated'
                    }
                }, i, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 212,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 flex w-full flex-1 flex-col items-center justify-center px-4 pt-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WelcomePopup, {
                        onStart: start,
                        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WelcomeFallbackPanel, {
                            onStart: start,
                            showPress: showPress
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 231,
                            columnNumber: 49
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 231,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-pixel mt-4 text-center",
                        style: {
                            fontSize: 8,
                            color: '#fff',
                            textShadow: '1px 1px 0 #000',
                            opacity: showPress ? 1 : 0,
                            transition: 'opacity 0.1s'
                        },
                        children: "Tekan ENTER atau SPACE untuk mulai"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 234,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-5 flex flex-wrap justify-center gap-6",
                        children: memoryGems.map((gem, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "font-pixel text-center",
                                style: {
                                    animation: `float ${2 + i * 0.4}s ease-in-out infinite`,
                                    animationDelay: `${i * 0.3}s`
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GemSprite, {
                                        typeIndex: i,
                                        tick: gemTick,
                                        color: gem.color
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 255,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            fontSize: 6,
                                            color: '#fff',
                                            marginTop: 4,
                                            textShadow: '1px 1px 0 #000'
                                        },
                                        children: gem.label
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 256,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, gem.label, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 250,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 248,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 230,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 w-full py-3 text-center",
                style: {
                    background: 'rgba(0,0,0,0.5)'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "font-pixel",
                    style: {
                        fontSize: 7,
                        color: '#5db85b'
                    },
                    children: "⌨ WASD / ARROW KEYS  |  SPACE to JUMP  |  KLIK KIRI to ATTACK  |  📱 TOUCH CONTROLS SUPPORTED"
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 264,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 263,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 203,
        columnNumber: 5
    }, this);
}
_s3(LandingContent, "1/y6uXT9WInmYY8QCzLfWPRypmY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c4 = LandingContent;
// ── DATA STATIS ───────────────────────────────────────────────
const sparklePositions = [
    {
        x: 10,
        y: 20,
        delay: 1.2,
        offset: 0
    },
    {
        x: 85,
        y: 15,
        delay: 0.8,
        offset: 0.3
    },
    {
        x: 50,
        y: 10,
        delay: 1.5,
        offset: 0.6
    },
    {
        x: 25,
        y: 60,
        delay: 1.0,
        offset: 0.9
    },
    {
        x: 75,
        y: 55,
        delay: 1.3,
        offset: 0.2
    },
    {
        x: 15,
        y: 75,
        delay: 0.9,
        offset: 0.5
    },
    {
        x: 90,
        y: 70,
        delay: 1.1,
        offset: 0.8
    }
];
// urutan sama dengan baris pada serpihan_kenangan_sheet.png: kenangan, memori, ingatan, kisah
const memoryGems = [
    {
        color: '#FFD700',
        label: 'KENANGAN'
    },
    {
        color: '#F48FB1',
        label: 'MEMORI'
    },
    {
        color: '#4FC3F7',
        label: 'INGATAN'
    },
    {
        color: '#8CF060',
        label: 'KISAH'
    }
];
function HomePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GameProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LandingContent, {}, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 296,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 295,
        columnNumber: 5
    }, this);
}
_c5 = HomePage;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "WelcomePopup");
__turbopack_context__.k.register(_c1, "WelcomeFallbackPanel");
__turbopack_context__.k.register(_c2, "GemSprite");
__turbopack_context__.k.register(_c3, "MemoryGem");
__turbopack_context__.k.register(_c4, "LandingContent");
__turbopack_context__.k.register(_c5, "HomePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/SunnyLandBackground.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SunnyLandBackground
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const BG_MAP = {
    title: '/tilesets/backgrounds/title_bg.png',
    menu: '/tilesets/backgrounds/menu_bg.png',
    game: '/tilesets/backgrounds/game_bg.png'
};
const BIRD_SHEET_SRC = '/tilesets/backgrounds/bird_fly_sheet.png';
const BIRD_FRAMES = 4; // Jumlah frame pada bird_fly_sheet.png
const MOVING_CLOUDS = [
    {
        id: 'c1',
        topPercent: 9,
        startXPercent: 12,
        speed: 1.6,
        scale: 1.15,
        opacity: 0.92
    },
    {
        id: 'c2',
        topPercent: 21,
        startXPercent: 58,
        speed: 2.3,
        scale: 0.95,
        opacity: 0.88
    },
    {
        id: 'c3',
        topPercent: 31,
        startXPercent: 85,
        speed: 1.25,
        scale: 0.8,
        opacity: 0.82
    },
    {
        id: 'c4',
        topPercent: 15,
        startXPercent: 38,
        speed: 2.8,
        scale: 0.7,
        opacity: 0.78
    }
];
const FLOCK_BIRDS = [
    {
        id: 'b1',
        topPercent: 14,
        startXPercent: 10,
        speed: 7.5,
        scale: 2.0,
        frameOffset: 0,
        bobAmp: 4,
        bobFreq: 4.5
    },
    {
        id: 'b2',
        topPercent: 19,
        startXPercent: 3,
        speed: 7.2,
        scale: 1.7,
        frameOffset: 1,
        bobAmp: 3,
        bobFreq: 4.8
    },
    {
        id: 'b3',
        topPercent: 26,
        startXPercent: 45,
        speed: 9.2,
        scale: 1.85,
        frameOffset: 2,
        bobAmp: 5,
        bobFreq: 5.2
    },
    {
        id: 'b4',
        topPercent: 11,
        startXPercent: 72,
        speed: 6.2,
        scale: 1.5,
        frameOffset: 3,
        bobAmp: 3,
        bobFreq: 4.0
    },
    {
        id: 'b5',
        topPercent: 30,
        startXPercent: 65,
        speed: 8.4,
        scale: 1.65,
        frameOffset: 1,
        bobAmp: 4,
        bobFreq: 5.0
    }
];
function SunnyLandBackground({ variant = 'title', skyOnly = false, animateAtmosphere = true, fit = 'cover', scrollEvent, worldHeight = 360, tileHeight, skyFill = '#3fb8f5', className = '' }) {
    _s();
    const [failedAssets, setFailedAssets] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [elapsed, setElapsed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [baseFrame, setBaseFrame] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const tileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const camXRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const handleError = (key)=>{
        setFailedAssets((prev)=>({
                ...prev,
                [key]: true
            }));
    };
    const bgSrc = BG_MAP[variant] ?? BG_MAP.title;
    const bgFailed = Boolean(failedAssets[bgSrc]);
    const birdFailed = Boolean(failedAssets[BIRD_SHEET_SRC]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SunnyLandBackground.useEffect": ()=>{
            if (!animateAtmosphere) return;
            let rafId;
            let lastTime = performance.now();
            let frameTimer = 0;
            const tick = {
                "SunnyLandBackground.useEffect.tick": (now)=>{
                    const dt = Math.min((now - lastTime) / 1000, 0.05);
                    lastTime = now;
                    frameTimer += dt;
                    if (frameTimer >= 0.12) {
                        frameTimer = 0;
                        setBaseFrame({
                            "SunnyLandBackground.useEffect.tick": (prev)=>(prev + 1) % BIRD_FRAMES
                        }["SunnyLandBackground.useEffect.tick"]);
                    }
                    setElapsed({
                        "SunnyLandBackground.useEffect.tick": (prev)=>prev + dt
                    }["SunnyLandBackground.useEffect.tick"]);
                    rafId = requestAnimationFrame(tick);
                }
            }["SunnyLandBackground.useEffect.tick"];
            rafId = requestAnimationFrame(tick);
            return ({
                "SunnyLandBackground.useEffect": ()=>cancelAnimationFrame(rafId)
            })["SunnyLandBackground.useEffect"];
        }
    }["SunnyLandBackground.useEffect"], [
        animateAtmosphere
    ]);
    // Geser latar mengikuti kamera game (hanya mode 'tile'); diubah langsung pada elemen agar tanpa re-render
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SunnyLandBackground.useEffect": ()=>{
            if (fit !== 'tile' || !scrollEvent) return;
            const apply = {
                "SunnyLandBackground.useEffect.apply": ()=>{
                    const el = tileRef.current;
                    if (!el) return;
                    const scale = (tileHeight ?? el.clientHeight) / worldHeight;
                    el.style.backgroundPositionX = `${Math.round(-camXRef.current * scale)}px`;
                }
            }["SunnyLandBackground.useEffect.apply"];
            const onCam = {
                "SunnyLandBackground.useEffect.onCam": (e)=>{
                    camXRef.current = e.detail.x;
                    apply();
                }
            }["SunnyLandBackground.useEffect.onCam"];
            window.addEventListener(scrollEvent, onCam);
            window.addEventListener('resize', apply);
            apply();
            return ({
                "SunnyLandBackground.useEffect": ()=>{
                    window.removeEventListener(scrollEvent, onCam);
                    window.removeEventListener('resize', apply);
                }
            })["SunnyLandBackground.useEffect"];
        }
    }["SunnyLandBackground.useEffect"], [
        fit,
        scrollEvent,
        worldHeight,
        tileHeight
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `pointer-events-none absolute inset-0 select-none overflow-hidden ${className}`,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0",
                style: {
                    background: fit === 'tile' && tileHeight ? skyFill : 'linear-gradient(180deg, #4fc3f7 0%, #81d4fa 52%, #b9f6ca 100%)'
                }
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            !bgFailed && fit === 'cover' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: bgSrc,
                alt: "",
                onError: ()=>handleError(bgSrc),
                className: "absolute inset-0 h-full w-full object-cover [image-rendering:pixelated]"
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 172,
                columnNumber: 9
            }, this),
            !bgFailed && fit === 'tile' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: tileRef,
                        className: "absolute inset-0",
                        style: {
                            backgroundImage: `url(${bgSrc})`,
                            backgroundRepeat: 'repeat-x',
                            backgroundSize: tileHeight ? `auto ${tileHeight}px` : 'auto 100%',
                            backgroundPosition: tileHeight ? '0px 100%' : '0px 0px',
                            imageRendering: 'pixelated'
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/SunnyLandBackground.tsx",
                        lineNumber: 183,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: bgSrc,
                        alt: "",
                        onError: ()=>handleError(bgSrc),
                        className: "hidden"
                    }, void 0, false, {
                        fileName: "[project]/components/SunnyLandBackground.tsx",
                        lineNumber: 195,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 182,
                columnNumber: 9
            }, this),
            MOVING_CLOUDS.map((cloud)=>{
                const xPercent = (cloud.startXPercent + elapsed * cloud.speed + 20) % 130 - 20;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute",
                    style: {
                        top: `${cloud.topPercent}%`,
                        left: 0,
                        opacity: cloud.opacity,
                        transform: `translate3d(${xPercent}vw, 0, 0) scale(${cloud.scale})`,
                        transformOrigin: 'top left',
                        imageRendering: 'pixelated'
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelCloud, {}, void 0, false, {
                        fileName: "[project]/components/SunnyLandBackground.tsx",
                        lineNumber: 215,
                        columnNumber: 13
                    }, this)
                }, cloud.id, false, {
                    fileName: "[project]/components/SunnyLandBackground.tsx",
                    lineNumber: 203,
                    columnNumber: 11
                }, this);
            }),
            !skyOnly && FLOCK_BIRDS.map((bird)=>{
                const xPercent = (bird.startXPercent + elapsed * bird.speed + 12) % 122 - 12;
                const bobY = Math.round(Math.sin(elapsed * bird.bobFreq + bird.frameOffset) * bird.bobAmp);
                const frame = (baseFrame + bird.frameOffset) % BIRD_FRAMES;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute",
                    style: {
                        top: `${bird.topPercent}%`,
                        left: 0,
                        width: 16,
                        height: 16,
                        transform: `translate3d(${xPercent}vw, ${bobY}px, 0) scale(${bird.scale})`,
                        transformOrigin: 'top left',
                        imageRendering: 'pixelated'
                    },
                    children: !birdFailed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            width: 16,
                            height: 16,
                            backgroundImage: `url(${BIRD_SHEET_SRC})`,
                            backgroundRepeat: 'no-repeat',
                            backgroundSize: `${BIRD_FRAMES * 100}% 100%`,
                            backgroundPosition: `${frame / (BIRD_FRAMES - 1) * 100}% 0%`,
                            imageRendering: 'pixelated'
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/SunnyLandBackground.tsx",
                        lineNumber: 242,
                        columnNumber: 17
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelBirdFallback, {
                        frame: frame
                    }, void 0, false, {
                        fileName: "[project]/components/SunnyLandBackground.tsx",
                        lineNumber: 254,
                        columnNumber: 17
                    }, this)
                }, bird.id, false, {
                    fileName: "[project]/components/SunnyLandBackground.tsx",
                    lineNumber: 228,
                    columnNumber: 13
                }, this);
            }),
            !birdFailed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: BIRD_SHEET_SRC,
                alt: "",
                onError: ()=>handleError(BIRD_SHEET_SRC),
                className: "hidden"
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 262,
                columnNumber: 9
            }, this),
            bgFailed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute",
                        style: {
                            top: '7%',
                            right: '9%',
                            width: 56,
                            height: 56,
                            background: '#FFD700',
                            boxShadow: '0 0 0 8px #FFF176, 0 0 0 16px rgba(255,235,59,0.3)'
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/SunnyLandBackground.tsx",
                        lineNumber: 273,
                        columnNumber: 11
                    }, this),
                    !skyOnly && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute right-0 left-0",
                                style: {
                                    bottom: '20%',
                                    height: 24,
                                    background: '#5db85b'
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/SunnyLandBackground.tsx",
                                lineNumber: 286,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute right-0 left-0",
                                style: {
                                    bottom: 0,
                                    height: '20%',
                                    background: '#8b6355'
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/SunnyLandBackground.tsx",
                                lineNumber: 290,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SunnyLandBackground.tsx",
                        lineNumber: 285,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 272,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SunnyLandBackground.tsx",
        lineNumber: 155,
        columnNumber: 5
    }, this);
}
_s(SunnyLandBackground, "Tc7D5+11vCXXC/MuB6MSON7TdS4=");
_c = SunnyLandBackground;
/** Awan pixel art bergaya Sunny Land */ function PixelCloud() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            position: 'relative',
            width: 96,
            height: 36,
            imageRendering: 'pixelated'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    left: 8,
                    top: 24,
                    width: 80,
                    height: 8,
                    background: '#D8EEF8'
                }
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 314,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    left: 4,
                    top: 20,
                    width: 88,
                    height: 6,
                    background: '#EBF7FD'
                }
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 315,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    left: 12,
                    top: 12,
                    width: 72,
                    height: 12,
                    background: '#FFFFFF'
                }
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 317,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    left: 22,
                    top: 4,
                    width: 28,
                    height: 12,
                    background: '#FFFFFF'
                }
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 318,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    left: 46,
                    top: 8,
                    width: 24,
                    height: 10,
                    background: '#FFFFFF'
                }
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 319,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    left: 6,
                    top: 16,
                    width: 12,
                    height: 8,
                    background: '#FFFFFF'
                }
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 320,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    left: 78,
                    top: 16,
                    width: 12,
                    height: 8,
                    background: '#FFFFFF'
                }
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 321,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SunnyLandBackground.tsx",
        lineNumber: 305,
        columnNumber: 5
    }, this);
}
_c1 = PixelCloud;
/** Fallback burung pixel kecil jika sprite sheet burung tidak ditemukan */ function PixelBirdFallback({ frame }) {
    const wingUp = frame === 0 || frame === 1;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            position: 'relative',
            width: 16,
            height: 16,
            imageRendering: 'pixelated'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    left: 6,
                    top: 7,
                    width: 4,
                    height: 3,
                    background: '#1E293B'
                }
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 332,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    left: 10,
                    top: 8,
                    width: 2,
                    height: 2,
                    background: '#FB923C'
                }
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 334,
                columnNumber: 7
            }, this),
            wingUp ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: 'absolute',
                            left: 4,
                            top: 4,
                            width: 3,
                            height: 3,
                            background: '#1E293B'
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/SunnyLandBackground.tsx",
                        lineNumber: 338,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: 'absolute',
                            left: 2,
                            top: 2,
                            width: 2,
                            height: 2,
                            background: '#1E293B'
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/SunnyLandBackground.tsx",
                        lineNumber: 339,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 337,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: 'absolute',
                            left: 4,
                            top: 10,
                            width: 3,
                            height: 3,
                            background: '#1E293B'
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/SunnyLandBackground.tsx",
                        lineNumber: 343,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: 'absolute',
                            left: 2,
                            top: 12,
                            width: 2,
                            height: 2,
                            background: '#1E293B'
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/SunnyLandBackground.tsx",
                        lineNumber: 344,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 342,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SunnyLandBackground.tsx",
        lineNumber: 330,
        columnNumber: 5
    }, this);
}
_c2 = PixelBirdFallback;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "SunnyLandBackground");
__turbopack_context__.k.register(_c1, "PixelCloud");
__turbopack_context__.k.register(_c2, "PixelBirdFallback");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_0r3iijfj294d9._.js.map