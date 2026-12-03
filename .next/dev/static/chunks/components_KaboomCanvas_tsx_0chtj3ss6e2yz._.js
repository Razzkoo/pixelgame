(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/KaboomCanvas.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>KaboomCanvas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * components/KaboomCanvas.tsx
 * Memasang game Kaboom.js ke <canvas> yang responsif (desktop, tablet, ponsel portrait & landscape).
 * - Kanvas logis berukuran tetap GAME_VIEW_W x GAME_H; tinggi tampilan = tinggi kontainer, bagian tengah yang terlihat.
 * - Lebar area terlihat dikirim ke Kaboom (EVT.view) dan diperbarui otomatis saat ukuran/orientasi berubah,
 *   jadi tidak perlu memuat ulang game ketika layar diputar.
 * - Kanvas transparan: latar dirender <SunnyLandBackground fit="tile"> di belakangnya.
 * - Aman terhadap React StrictMode; callback selalu versi terbaru (ref); prop `paused` lewat event window.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/gameData.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function setPausedEvent(value) {
    window.dispatchEvent(new CustomEvent(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EVT"].setPaused, {
        detail: value
    }));
}
function KaboomCanvas({ character, callbacks, paused = false, className = '' }) {
    _s();
    const wrapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const callbacksRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(callbacks);
    const pausedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(paused);
    const readyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('loading');
    const [errorMsg, setErrorMsg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    callbacksRef.current = callbacks;
    pausedRef.current = paused;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "KaboomCanvas.useEffect": ()=>{
            let cancelled = false;
            let cleanup = null;
            let observer = null;
            readyRef.current = false;
            setStatus('loading');
            const proxy = {
                onMemoryCollect: {
                    "KaboomCanvas.useEffect": (f)=>callbacksRef.current.onMemoryCollect(f)
                }["KaboomCanvas.useEffect"],
                onHpChange: {
                    "KaboomCanvas.useEffect": (hp, max)=>callbacksRef.current.onHpChange(hp, max)
                }["KaboomCanvas.useEffect"],
                onBattleStart: {
                    "KaboomCanvas.useEffect": (i)=>callbacksRef.current.onBattleStart(i)
                }["KaboomCanvas.useEffect"],
                onGameOver: {
                    "KaboomCanvas.useEffect": ()=>callbacksRef.current.onGameOver()
                }["KaboomCanvas.useEffect"]
            };
            /** lebar area terlihat dalam px logis = lebar kontainer / skala (skala = tinggi kontainer / GAME_H) */ const visibleW = {
                "KaboomCanvas.useEffect.visibleW": ()=>{
                    const el = wrapRef.current;
                    if (!el || el.clientHeight <= 0) return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_W"];
                    return Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_VIEW_W"], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_H"] * el.clientWidth / el.clientHeight);
                }
            }["KaboomCanvas.useEffect.visibleW"];
            __turbopack_context__.A("[project]/lib/kaboomGame.ts [app-client] (ecmascript, async loader)").then({
                "KaboomCanvas.useEffect": async ({ initKaboomGame })=>{
                    if (cancelled || !canvasRef.current || !wrapRef.current) return;
                    const canvas = canvasRef.current;
                    const dispose = await initKaboomGame(canvas, character, proxy, {
                        visibleW: visibleW()
                    });
                    if (cancelled) {
                        dispose();
                        return;
                    }
                    cleanup = dispose;
                    readyRef.current = true;
                    setStatus('ready');
                    // tinggi kanvas = tinggi kontainer; lebar mengikuti rasio logis, dipusatkan & dipotong oleh kontainer
                    canvas.style.height = '100%';
                    canvas.style.width = 'auto';
                    canvas.style.maxWidth = 'none';
                    canvas.style.flexShrink = '0';
                    canvas.style.aspectRatio = `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_VIEW_W"]} / ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_H"]}`;
                    canvas.focus();
                    if (pausedRef.current) setPausedEvent(true);
                    // perbarui lebar area terlihat saat ukuran / orientasi berubah
                    const send = {
                        "KaboomCanvas.useEffect.send": ()=>window.dispatchEvent(new CustomEvent(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EVT"].view, {
                                detail: {
                                    w: visibleW()
                                }
                            }))
                    }["KaboomCanvas.useEffect.send"];
                    send();
                    observer = new ResizeObserver(send);
                    observer.observe(wrapRef.current);
                }
            }["KaboomCanvas.useEffect"]).catch({
                "KaboomCanvas.useEffect": (err)=>{
                    console.error('[KaboomCanvas] Gagal memuat modul game:', err);
                    if (!cancelled) {
                        setErrorMsg(String(err?.message ?? err));
                        setStatus('error');
                    }
                }
            }["KaboomCanvas.useEffect"]);
            return ({
                "KaboomCanvas.useEffect": ()=>{
                    cancelled = true;
                    readyRef.current = false;
                    observer?.disconnect();
                    cleanup?.();
                    cleanup = null;
                }
            })["KaboomCanvas.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["KaboomCanvas.useEffect"], [
        character.id
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "KaboomCanvas.useEffect": ()=>{
            if (readyRef.current) setPausedEvent(paused);
        }
    }["KaboomCanvas.useEffect"], [
        paused
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: wrapRef,
        className: `relative flex h-full w-full items-center justify-center overflow-hidden ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                className: "pixel-art",
                style: {
                    height: '100%',
                    display: 'block',
                    imageRendering: 'pixelated',
                    outline: 'none',
                    background: 'transparent',
                    touchAction: 'none'
                },
                tabIndex: 0,
                "aria-label": "Game canvas - WASD / panah, SPACE lompat, klik kiri serang, atau kontrol sentuh"
            }, void 0, false, {
                fileName: "[project]/components/KaboomCanvas.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            status !== 'ready' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "font-pixel pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-center",
                style: {
                    fontSize: 9,
                    color: '#fff',
                    textShadow: '1px 1px 0 #000'
                },
                children: status === 'loading' ? 'MEMUAT DUNIA MEMORI...' : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                color: '#ff9a90'
                            },
                            children: "GAME GAGAL DIMUAT"
                        }, void 0, false, {
                            fileName: "[project]/components/KaboomCanvas.tsx",
                            lineNumber: 126,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontSize: 7,
                                maxWidth: 480,
                                lineHeight: 1.8
                            },
                            children: [
                                errorMsg,
                                " (lihat Console browser)"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/KaboomCanvas.tsx",
                            lineNumber: 127,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/KaboomCanvas.tsx",
                    lineNumber: 125,
                    columnNumber: 13
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/KaboomCanvas.tsx",
                lineNumber: 123,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/KaboomCanvas.tsx",
        lineNumber: 114,
        columnNumber: 5
    }, this);
}
_s(KaboomCanvas, "31oYPwdxDfXMR+HmVsOe2FWtVwM=");
_c = KaboomCanvas;
var _c;
__turbopack_context__.k.register(_c, "KaboomCanvas");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/KaboomCanvas.tsx [app-client] (ecmascript, next/dynamic entry)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/components/KaboomCanvas.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=components_KaboomCanvas_tsx_0chtj3ss6e2yz._.js.map