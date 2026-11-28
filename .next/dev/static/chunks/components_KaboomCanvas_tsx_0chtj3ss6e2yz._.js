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
 * - Kanvas selalu berukuran 4:3 (sesuai background 480x360), di-fit & di-tengah pada area yang tersedia.
 * - Aman terhadap React StrictMode (init ganda dibatalkan).
 * - Callback selalu memakai versi terbaru (ref) tanpa me-restart game.
 * - Prop `paused` diteruskan lewat event window "game_set_paused".
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function setPausedEvent(value) {
    window.dispatchEvent(new CustomEvent('game_set_paused', {
        detail: value
    }));
}
function KaboomCanvas({ character, callbacks, paused = false, className = '', topOffset = 42 }) {
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const callbacksRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(callbacks);
    const pausedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(paused);
    callbacksRef.current = callbacks;
    pausedRef.current = paused;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "KaboomCanvas.useEffect": ()=>{
            let cancelled = false;
            let cleanup = null;
            const proxy = {
                onScoreChange: {
                    "KaboomCanvas.useEffect": (s)=>callbacksRef.current.onScoreChange(s)
                }["KaboomCanvas.useEffect"],
                onMemoryCollect: {
                    "KaboomCanvas.useEffect": (f)=>callbacksRef.current.onMemoryCollect(f)
                }["KaboomCanvas.useEffect"],
                onGameComplete: {
                    "KaboomCanvas.useEffect": (r)=>callbacksRef.current.onGameComplete(r)
                }["KaboomCanvas.useEffect"],
                onHpChange: {
                    "KaboomCanvas.useEffect": (hp, max)=>callbacksRef.current.onHpChange?.(hp, max)
                }["KaboomCanvas.useEffect"],
                onGameOver: {
                    "KaboomCanvas.useEffect": (r)=>callbacksRef.current.onGameOver?.(r)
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
                    // Kaboom menulis ukuran piksel pada style; kembalikan ke 100% agar mengikuti wrapper CSS 4:3
                    canvas.style.width = '100%';
                    canvas.style.height = '100%';
                    canvas.focus();
                    if (pausedRef.current) setPausedEvent(true);
                }
            }["KaboomCanvas.useEffect"]).catch({
                "KaboomCanvas.useEffect": (err)=>{
                    console.error('[KaboomCanvas] Gagal memuat modul game:', err);
                }
            }["KaboomCanvas.useEffect"]);
            return ({
                "KaboomCanvas.useEffect": ()=>{
                    cancelled = true;
                    if (cleanup) {
                        cleanup();
                        cleanup = null;
                    }
                }
            })["KaboomCanvas.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["KaboomCanvas.useEffect"], [
        character.id
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "KaboomCanvas.useEffect": ()=>{
            setPausedEvent(paused);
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
                // lebar = min(lebar layar, tinggi tersedia * 4/3) -> kanvas tidak pernah terpotong / menciut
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
                "aria-label": "Game canvas - panah / WASD, SPACE lompat, F serang, atau kontrol sentuh"
            }, void 0, false, {
                fileName: "[project]/components/KaboomCanvas.tsx",
                lineNumber: 101,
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
_s(KaboomCanvas, "V+LXv9tlNryKs4dSeuYZ+s6D/HY=");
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