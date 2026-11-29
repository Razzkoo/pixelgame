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
 * Memasang game Kaboom.js ke <canvas>.
 * - Kanvas selalu 4:3 (sesuai background 480x360), di-fit & di-tengah di area yang tersedia.
 * - Aman terhadap React StrictMode; callback selalu memakai versi terbaru (ref).
 * - Prop `paused` diteruskan lewat event window "game_set_paused".
 * - Klik kiri mouse pada kanvas = serang (ditangani di lib/kaboomGame.ts). Popup/tombol berada di luar
 *   elemen <canvas>, sehingga kliknya tidak memicu serangan.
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
function KaboomCanvas({ character, callbacks, paused = false, className = '', topOffset = 52 }) {
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const callbacksRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(callbacks);
    const pausedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(paused);
    const readyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    callbacksRef.current = callbacks;
    pausedRef.current = paused;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "KaboomCanvas.useEffect": ()=>{
            let cancelled = false;
            let cleanup = null;
            readyRef.current = false;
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
            __turbopack_context__.A("[project]/lib/kaboomGame.ts [app-client] (ecmascript, async loader)").then({
                "KaboomCanvas.useEffect": async ({ initKaboomGame })=>{
                    if (cancelled || !canvasRef.current) return;
                    const canvas = canvasRef.current;
                    const dispose = await initKaboomGame(canvas, character, proxy);
                    if (cancelled) {
                        dispose();
                        return;
                    }
                    cleanup = dispose;
                    readyRef.current = true;
                    canvas.style.width = '100%';
                    canvas.style.height = '100%';
                    canvas.focus();
                    if (pausedRef.current) setPausedEvent(true);
                }
            }["KaboomCanvas.useEffect"]).catch({
                "KaboomCanvas.useEffect": (err)=>console.error('[KaboomCanvas] Gagal memuat modul game:', err)
            }["KaboomCanvas.useEffect"]);
            return ({
                "KaboomCanvas.useEffect": ()=>{
                    cancelled = true;
                    readyRef.current = false;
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
        className: "flex h-full w-full items-center justify-center",
        style: {
            background: '#1a1a2e'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: className,
            style: {
                aspectRatio: '4 / 3',
                width: `min(100%, calc((100svh - ${topOffset}px) * 4 / 3))`,
                maxHeight: `calc(100svh - ${topOffset}px)`,
                boxShadow: '0 0 0 3px #3d8b37'
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                className: "pixel-art",
                style: {
                    width: '100%',
                    height: '100%',
                    display: 'block',
                    imageRendering: 'pixelated',
                    outline: 'none'
                },
                tabIndex: 0,
                "aria-label": "Game canvas - WASD / panah, SPACE lompat, klik kiri serang"
            }, void 0, false, {
                fileName: "[project]/components/KaboomCanvas.tsx",
                lineNumber: 100,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/KaboomCanvas.tsx",
            lineNumber: 91,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/KaboomCanvas.tsx",
        lineNumber: 90,
        columnNumber: 5
    }, this);
}
_s(KaboomCanvas, "8d5L+SMWo1T9l75zWzWGa3f52bQ=");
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