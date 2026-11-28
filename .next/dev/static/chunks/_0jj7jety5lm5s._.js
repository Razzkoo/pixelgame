(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/game/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GamePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * app/game/page.tsx  —  PAGE 3: Main Gameplay
 * - Memuat game Kaboom.js dengan karakter dari halaman menu.
 * - HUD (poin, serpihan, waktu, HP) memakai aset memori_pack_v2.
 * - Popup Jeda & Kalah memakai gambar popup dari pack (tombol transparan di atas gambar),
 *   dengan fallback panel CSS bila gambar tidak ditemukan.
 * - Menang -> /result (alur lama dipertahankan).
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/contexts/GameContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GameHUD$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/GameHUD.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TouchControls$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TouchControls.tsx [app-client] (ecmascript)");
;
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const MAX_HP = 5;
// emoji kecil untuk HUD (id lama fox/cat/bunny tetap didukung)
const CHARACTER_EMOJI = {
    kai: '🦖',
    bunny: '🦖',
    oyen: '🐱',
    cat: '🐱',
    fico: '🐹',
    fox: '🐹'
};
// KaboomCanvas hanya dirender di client
const KaboomCanvas = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/components/KaboomCanvas.tsx [app-client] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/components/KaboomCanvas.tsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    },
    ssr: false,
    loading: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex h-full w-full items-center justify-center",
            style: {
                background: '#1a1a2e'
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-pixel",
                style: {
                    fontSize: 10,
                    color: '#5db85b'
                },
                children: "MEMUAT DUNIA MEMORI..."
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/app/game/page.tsx",
            lineNumber: 31,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
});
_c = KaboomCanvas;
// ── POPUP BERBASIS GAMBAR ─────────────────────────────────────
function usePopupScale(width, max = 3) {
    _s();
    const [scale, setScale] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(2);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePopupScale.useEffect": ()=>{
            const update = {
                "usePopupScale.useEffect.update": ()=>setScale(Math.max(1, Math.min(max, Math.floor((window.innerWidth - 24) / width))))
            }["usePopupScale.useEffect.update"];
            update();
            window.addEventListener('resize', update);
            return ({
                "usePopupScale.useEffect": ()=>window.removeEventListener('resize', update)
            })["usePopupScale.useEffect"];
        }
    }["usePopupScale.useEffect"], [
        width,
        max
    ]);
    return scale;
}
_s(usePopupScale, "Gwf1WZckQ87KOku1qwISRn+V2aI=");
/** Menampilkan gambar popup (pixel-crisp) + area klik transparan di posisi tombol yang sudah ter-bake. */ function ImagePopup({ src, width, height, hits, fallback }) {
    _s1();
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const scale = usePopupScale(width);
    if (failed) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: fallback
    }, void 0, false, {
        fileName: "[project]/app/game/page.tsx",
        lineNumber: 78,
        columnNumber: 22
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative select-none",
        style: {
            width: width * scale,
            height: height * scale
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: src,
                alt: "",
                width: width * scale,
                height: height * scale,
                draggable: false,
                onError: ()=>setFailed(true),
                style: {
                    imageRendering: 'pixelated',
                    display: 'block'
                }
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            hits.map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    "aria-label": h.label,
                    onClick: h.onClick,
                    className: "absolute cursor-pointer bg-transparent transition active:translate-y-0.5 hover:bg-white/10",
                    style: {
                        left: h.x * scale,
                        top: h.y * scale,
                        width: h.w * scale,
                        height: h.h * scale,
                        border: 0
                    }
                }, h.label, false, {
                    fileName: "[project]/app/game/page.tsx",
                    lineNumber: 92,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/app/game/page.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
_s1(ImagePopup, "MBvoZUs8WWaiA0XC36cN1a5qTi0=", false, function() {
    return [
        usePopupScale
    ];
});
_c1 = ImagePopup;
// ── HALAMAN ───────────────────────────────────────────────────
function GameContent() {
    _s2();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const characterId = searchParams.get('character') ?? 'fox';
    const character = __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CHARACTERS"].find((c)=>c.id === characterId) ?? __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CHARACTERS"][0];
    // ── STATE ─────────────────────────────────────
    const [score, setScore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [collected, setCollected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [latestFrag, setLatestFrag] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [timeElapsed, setTimeElapsed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [hp, setHp] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(MAX_HP);
    const [paused, setPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [gameOver, setGameOver] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [runId, setRunId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0); // ganti -> KaboomCanvas dipasang ulang (restart)
    // ── TIMER (berhenti saat jeda / game over) ────
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameContent.useEffect": ()=>{
            if (paused || gameOver) return;
            const id = setInterval({
                "GameContent.useEffect.id": ()=>setTimeElapsed({
                        "GameContent.useEffect.id": (t)=>t + 1
                    }["GameContent.useEffect.id"])
            }["GameContent.useEffect.id"], 1000);
            return ({
                "GameContent.useEffect": ()=>clearInterval(id)
            })["GameContent.useEffect"];
        }
    }["GameContent.useEffect"], [
        paused,
        gameOver,
        runId
    ]);
    // ── CALLBACK DARI KABOOM ──────────────────────
    const onScoreChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[onScoreChange]": (s)=>setScore(s)
    }["GameContent.useCallback[onScoreChange]"], []);
    const onMemoryCollect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[onMemoryCollect]": (frag)=>{
            setCollected({
                "GameContent.useCallback[onMemoryCollect]": (prev)=>[
                        ...prev,
                        frag
                    ]
            }["GameContent.useCallback[onMemoryCollect]"]);
            setLatestFrag(frag);
        }
    }["GameContent.useCallback[onMemoryCollect]"], []);
    const onHpChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[onHpChange]": (value)=>setHp(Math.max(0, value))
    }["GameContent.useCallback[onHpChange]"], []);
    const onGameOver = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[onGameOver]": ()=>{
            setGameOver(true);
            setPaused(false);
        }
    }["GameContent.useCallback[onGameOver]"], []);
    const onGameComplete = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[onGameComplete]": (result)=>{
            setGameOver(true);
            const params = new URLSearchParams({
                score: result.score.toString(),
                fragments: result.collected.length.toString(),
                total: result.total.toString(),
                time: result.timeElapsed.toString(),
                character: character.id,
                ids: result.collected.map({
                    "GameContent.useCallback[onGameComplete]": (f)=>f.id
                }["GameContent.useCallback[onGameComplete]"]).join(',')
            });
            router.push(`/result?${params.toString()}`);
        }
    }["GameContent.useCallback[onGameComplete]"], [
        router,
        character.id
    ]);
    const callbacks = {
        onScoreChange,
        onMemoryCollect,
        onHpChange,
        onGameOver,
        onGameComplete
    };
    // ── RESTART ───────────────────────────────────
    const restart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[restart]": ()=>{
            setScore(0);
            setCollected([]);
            setLatestFrag(null);
            setTimeElapsed(0);
            setHp(MAX_HP);
            setGameOver(false);
            setPaused(false);
            setRunId({
                "GameContent.useCallback[restart]": (r)=>r + 1
            }["GameContent.useCallback[restart]"]);
        }
    }["GameContent.useCallback[restart]"], []);
    const togglePause = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[togglePause]": ()=>{
            if (!gameOver) setPaused({
                "GameContent.useCallback[togglePause]": (v)=>!v
            }["GameContent.useCallback[togglePause]"]);
        }
    }["GameContent.useCallback[togglePause]"], [
        gameOver
    ]);
    // ── PAUSE KEYBOARD ────────────────────────────
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameContent.useEffect": ()=>{
            const onKey = {
                "GameContent.useEffect.onKey": (e)=>{
                    if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') togglePause();
                }
            }["GameContent.useEffect.onKey"];
            window.addEventListener('keydown', onKey);
            return ({
                "GameContent.useEffect": ()=>window.removeEventListener('keydown', onKey)
            })["GameContent.useEffect"];
        }
    }["GameContent.useEffect"], [
        togglePause
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-full overflow-hidden",
        style: {
            height: '100svh',
            background: '#1a1a2e'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "game-canvas-wrapper",
                className: "absolute inset-0",
                style: {
                    top: 52 /* tinggi HUD */ 
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KaboomCanvas, {
                    character: character,
                    callbacks: callbacks,
                    paused: paused,
                    topOffset: 52
                }, runId, false, {
                    fileName: "[project]/app/game/page.tsx",
                    lineNumber: 194,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 193,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GameHUD$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                score: score,
                fragmentsCollected: collected.length,
                totalFragments: __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MEMORY_FRAGMENTS"].length,
                latestMemory: latestFrag,
                timeElapsed: timeElapsed,
                characterEmoji: CHARACTER_EMOJI[character.id] ?? '',
                characterName: character.name,
                hp: hp,
                maxHp: MAX_HP,
                onPause: togglePause
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 204,
                columnNumber: 7
            }, this),
            paused && !gameOver && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 z-50 flex items-center justify-center",
                style: {
                    background: 'rgba(0,0,0,0.7)'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImagePopup, {
                    src: "/ui/popups/popup_pause.png",
                    width: 200,
                    height: 142,
                    hits: [
                        {
                            x: 32,
                            y: 54,
                            w: 128,
                            h: 24,
                            label: 'Lanjutkan',
                            onClick: ()=>setPaused(false)
                        },
                        {
                            x: 32,
                            y: 86,
                            w: 128,
                            h: 24,
                            label: 'Kembali ke Menu',
                            onClick: ()=>router.push('/menu')
                        }
                    ],
                    fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pixel-panel p-8 text-center",
                        style: {
                            maxWidth: 300
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-pixel mb-6",
                                style: {
                                    fontSize: 14,
                                    color: '#FFD700'
                                },
                                children: "⏸ JEDA"
                            }, void 0, false, {
                                fileName: "[project]/app/game/page.tsx",
                                lineNumber: 230,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setPaused(false),
                                        className: "btn-pixel",
                                        style: {
                                            fontSize: 9
                                        },
                                        children: "▶ LANJUTKAN"
                                    }, void 0, false, {
                                        fileName: "[project]/app/game/page.tsx",
                                        lineNumber: 232,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>router.push('/menu'),
                                        className: "btn-pixel btn-pixel-red",
                                        style: {
                                            fontSize: 9
                                        },
                                        children: "← KEMBALI KE MENU"
                                    }, void 0, false, {
                                        fileName: "[project]/app/game/page.tsx",
                                        lineNumber: 235,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/game/page.tsx",
                                lineNumber: 231,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/game/page.tsx",
                        lineNumber: 229,
                        columnNumber: 15
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/game/page.tsx",
                    lineNumber: 220,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 219,
                columnNumber: 9
            }, this),
            gameOver && hp <= 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 z-50 flex items-center justify-center",
                style: {
                    background: 'rgba(0,0,0,0.72)'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ImagePopup, {
                    src: "/ui/popups/popup_kalah.png",
                    width: 240,
                    height: 162,
                    hits: [
                        {
                            x: 20,
                            y: 120,
                            w: 96,
                            h: 24,
                            label: 'Coba Lagi',
                            onClick: restart
                        },
                        {
                            x: 124,
                            y: 120,
                            w: 96,
                            h: 24,
                            label: 'Menu',
                            onClick: ()=>router.push('/menu')
                        }
                    ],
                    fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pixel-panel p-8 text-center",
                        style: {
                            maxWidth: 300
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-pixel mb-4",
                                style: {
                                    fontSize: 14,
                                    color: '#ff5c7a'
                                },
                                children: "HP HABIS!"
                            }, void 0, false, {
                                fileName: "[project]/app/game/page.tsx",
                                lineNumber: 258,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: restart,
                                        className: "btn-pixel",
                                        style: {
                                            fontSize: 9
                                        },
                                        children: "COBA LAGI"
                                    }, void 0, false, {
                                        fileName: "[project]/app/game/page.tsx",
                                        lineNumber: 260,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>router.push('/menu'),
                                        className: "btn-pixel btn-pixel-red",
                                        style: {
                                            fontSize: 9
                                        },
                                        children: "MENU"
                                    }, void 0, false, {
                                        fileName: "[project]/app/game/page.tsx",
                                        lineNumber: 261,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/game/page.tsx",
                                lineNumber: 259,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/game/page.tsx",
                        lineNumber: 257,
                        columnNumber: 15
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/game/page.tsx",
                    lineNumber: 248,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 247,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TouchControls$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 272,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/game/page.tsx",
        lineNumber: 191,
        columnNumber: 5
    }, this);
}
_s2(GameContent, "c4Fz/asEMCp2SnrQ2EHjSY3aK8E=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c2 = GameContent;
function GamePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "sky-bg flex min-h-screen items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-pixel",
                style: {
                    fontSize: 12,
                    color: '#FFD700'
                },
                children: "MEMUAT..."
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 282,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/game/page.tsx",
            lineNumber: 281,
            columnNumber: 9
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GameContent, {}, void 0, false, {
            fileName: "[project]/app/game/page.tsx",
            lineNumber: 288,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/game/page.tsx",
        lineNumber: 279,
        columnNumber: 5
    }, this);
}
_c3 = GamePage;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "KaboomCanvas");
__turbopack_context__.k.register(_c1, "ImagePopup");
__turbopack_context__.k.register(_c2, "GameContent");
__turbopack_context__.k.register(_c3, "GamePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/GameHUD.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GameHUD
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * components/GameHUD.tsx
 * React overlay HUD displayed over the Kaboom canvas.
 * Uses memori_pack_v2 UI elements with fallback styling if an image fails to load.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
'use client';
;
function PixelUiImage({ src, alt, fallback, className = '', style }) {
    _s();
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    if (failed) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: fallback
        }, void 0, false, {
            fileName: "[project]/components/GameHUD.tsx",
            lineNumber: 44,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: src,
        alt: alt,
        onError: ()=>setFailed(true),
        draggable: false,
        className: `select-none object-contain [image-rendering:pixelated] ${className}`,
        style: style
    }, void 0, false, {
        fileName: "[project]/components/GameHUD.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
_s(PixelUiImage, "BFa/7w0IiJnSoWJxZHxuU4kOwF4=");
_c = PixelUiImage;
function GameHUD({ score, fragmentsCollected, totalFragments, latestMemory, timeElapsed, characterEmoji, characterName, hp = 5, maxHp = 5, onPause }) {
    _s1();
    const [toasts, setToasts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    // Show toast when a new memory is collected
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameHUD.useEffect": ()=>{
            if (!latestMemory) return;
            setToasts({
                "GameHUD.useEffect": (prev)=>[
                        ...prev,
                        latestMemory
                    ]
            }["GameHUD.useEffect"]);
            const timer = setTimeout({
                "GameHUD.useEffect.timer": ()=>{
                    setToasts({
                        "GameHUD.useEffect.timer": (prev)=>prev.filter({
                                "GameHUD.useEffect.timer": (t)=>t.id !== latestMemory.id
                            }["GameHUD.useEffect.timer"])
                    }["GameHUD.useEffect.timer"]);
                }
            }["GameHUD.useEffect.timer"], 3000);
            return ({
                "GameHUD.useEffect": ()=>clearTimeout(timer)
            })["GameHUD.useEffect"];
        }
    }["GameHUD.useEffect"], [
        latestMemory
    ]);
    // Format timer
    const mins = Math.floor(timeElapsed / 60).toString().padStart(2, '0');
    const secs = (timeElapsed % 60).toString().padStart(2, '0');
    const progress = totalFragments > 0 ? Math.min(100, fragmentsCollected / totalFragments * 100) : 0;
    const safeMaxHp = Math.max(1, maxHp);
    const clampedHp = Math.max(0, Math.min(safeMaxHp, hp));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pointer-events-none absolute inset-0 z-20",
        "aria-hidden": "false",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-0 right-0 left-0 flex flex-wrap items-center justify-between gap-2 px-3 py-2",
                style: {
                    background: 'rgba(10, 15, 28, 0.78)',
                    borderBottom: '3px solid #3d8b37'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontSize: 18
                                },
                                children: characterEmoji
                            }, void 0, false, {
                                fileName: "[project]/components/GameHUD.tsx",
                                lineNumber: 106,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-pixel hidden sm:block",
                                style: {
                                    fontSize: 7,
                                    color: '#98FB98'
                                },
                                children: characterName
                            }, void 0, false, {
                                fileName: "[project]/components/GameHUD.tsx",
                                lineNumber: 107,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col items-center gap-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelUiImage, {
                                        src: "/ui/elements/icon_gem.png",
                                        alt: "Fragmen Memori",
                                        className: "h-4 w-4",
                                        style: {
                                            width: 16,
                                            height: 16
                                        },
                                        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: 14
                                            },
                                            children: "💎"
                                        }, void 0, false, {
                                            fileName: "[project]/components/GameHUD.tsx",
                                            lineNumber: 123,
                                            columnNumber: 25
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/GameHUD.tsx",
                                        lineNumber: 118,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-pixel",
                                        style: {
                                            fontSize: 9,
                                            color: '#FFD700'
                                        },
                                        children: [
                                            fragmentsCollected,
                                            " / ",
                                            totalFragments
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/GameHUD.tsx",
                                        lineNumber: 125,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/GameHUD.tsx",
                                lineNumber: 117,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    width: 100,
                                    height: 6,
                                    background: '#1a1a2e',
                                    border: '2px solid #374151'
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "progress-bar",
                                    style: {
                                        width: `${progress}%`,
                                        height: '100%'
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/GameHUD.tsx",
                                    lineNumber: 138,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/GameHUD.tsx",
                                lineNumber: 130,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1.5 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelUiImage, {
                                src: "/ui/elements/icon_star.png",
                                alt: "Poin",
                                className: "h-3.5 w-3.5",
                                style: {
                                    width: 14,
                                    height: 14
                                },
                                fallback: null
                            }, void 0, false, {
                                fileName: "[project]/components/GameHUD.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-pixel",
                                        style: {
                                            fontSize: 7,
                                            color: '#9ca3af'
                                        },
                                        children: "POIN"
                                    }, void 0, false, {
                                        fileName: "[project]/components/GameHUD.tsx",
                                        lineNumber: 155,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-pixel",
                                        style: {
                                            fontSize: 12,
                                            color: '#FFD700'
                                        },
                                        children: score.toString().padStart(4, '0')
                                    }, void 0, false, {
                                        fileName: "[project]/components/GameHUD.tsx",
                                        lineNumber: 158,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/GameHUD.tsx",
                                lineNumber: 154,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-pixel",
                                style: {
                                    fontSize: 7,
                                    color: '#9ca3af'
                                },
                                children: "WAKTU"
                            }, void 0, false, {
                                fileName: "[project]/components/GameHUD.tsx",
                                lineNumber: 166,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-pixel",
                                style: {
                                    fontSize: 10,
                                    color: '#87CEEB'
                                },
                                children: [
                                    mins,
                                    ":",
                                    secs
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/GameHUD.tsx",
                                lineNumber: 169,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 165,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col items-end gap-0.5 border-2 border-amber-400/70 bg-slate-950/85 px-2 py-1",
                                "aria-label": `Darah ${clampedHp} dari ${safeMaxHp}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-pixel",
                                        style: {
                                            fontSize: 6,
                                            color: '#FCA5A5'
                                        },
                                        children: "HP"
                                    }, void 0, false, {
                                        fileName: "[project]/components/GameHUD.tsx",
                                        lineNumber: 180,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1",
                                        children: Array.from({
                                            length: safeMaxHp
                                        }).map((_, idx)=>{
                                            const heartIndex = idx + 1;
                                            const heartSrc = clampedHp >= heartIndex ? '/ui/elements/heart_full.png' : clampedHp >= heartIndex - 0.5 ? '/ui/elements/heart_half.png' : '/ui/elements/heart_empty.png';
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelUiImage, {
                                                src: heartSrc,
                                                alt: `Heart ${heartIndex}`,
                                                className: "h-4 w-4",
                                                style: {
                                                    width: 16,
                                                    height: 16
                                                },
                                                fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    style: {
                                                        fontSize: 12
                                                    },
                                                    children: clampedHp >= heartIndex ? '❤️' : '🖤'
                                                }, void 0, false, {
                                                    fileName: "[project]/components/GameHUD.tsx",
                                                    lineNumber: 201,
                                                    columnNumber: 23
                                                }, this)
                                            }, idx, false, {
                                                fileName: "[project]/components/GameHUD.tsx",
                                                lineNumber: 194,
                                                columnNumber: 19
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/components/GameHUD.tsx",
                                        lineNumber: 183,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/GameHUD.tsx",
                                lineNumber: 176,
                                columnNumber: 11
                            }, this),
                            onPause && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: onPause,
                                "aria-label": "Pause Game",
                                className: "font-pixel pointer-events-auto cursor-pointer border-2 border-amber-300/70 bg-slate-900/90 px-2.5 py-2 text-amber-300 transition hover:bg-slate-800 active:translate-y-0.5",
                                style: {
                                    fontSize: 8
                                },
                                children: "II"
                            }, void 0, false, {
                                fileName: "[project]/components/GameHUD.tsx",
                                lineNumber: 212,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 175,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-16 right-3 flex flex-col gap-2",
                style: {
                    maxWidth: 230
                },
                children: toasts.map((toast, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "memory-toast relative flex items-center gap-2 overflow-hidden px-3 py-2",
                        style: {
                            backgroundColor: 'rgba(15, 23, 42, 0.92)',
                            border: `2px solid ${toast.color}`
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelUiImage, {
                                src: "/ui/elements/icon_gem.png",
                                alt: "",
                                className: "h-4 w-4 shrink-0",
                                style: {
                                    width: 16,
                                    height: 16
                                },
                                fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        width: 10,
                                        height: 12,
                                        background: toast.color,
                                        flexShrink: 0,
                                        imageRendering: 'pixelated'
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/GameHUD.tsx",
                                    lineNumber: 245,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/GameHUD.tsx",
                                lineNumber: 239,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-pixel",
                                        style: {
                                            fontSize: 7,
                                            color: toast.color,
                                            marginBottom: 2
                                        },
                                        children: [
                                            "+",
                                            toast.points,
                                            " POIN"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/GameHUD.tsx",
                                        lineNumber: 257,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-pixel",
                                        style: {
                                            fontSize: 6,
                                            color: '#fff',
                                            lineHeight: 1.6
                                        },
                                        children: [
                                            "“",
                                            toast.text,
                                            "”"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/GameHUD.tsx",
                                        lineNumber: 263,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/GameHUD.tsx",
                                lineNumber: 256,
                                columnNumber: 13
                            }, this)
                        ]
                    }, `${toast.id}-${i}`, true, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 231,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 226,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KeyboardHint, {}, void 0, false, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 275,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/GameHUD.tsx",
        lineNumber: 95,
        columnNumber: 5
    }, this);
}
_s1(GameHUD, "oL0MrtDCqig+amxuKH2EOlnBcjg=");
_c1 = GameHUD;
function KeyboardHint() {
    _s2();
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "KeyboardHint.useEffect": ()=>{
            const timer = setTimeout({
                "KeyboardHint.useEffect.timer": ()=>setVisible(false)
            }["KeyboardHint.useEffect.timer"], 5000);
            return ({
                "KeyboardHint.useEffect": ()=>clearTimeout(timer)
            })["KeyboardHint.useEffect"];
        }
    }["KeyboardHint.useEffect"], []);
    if (!visible) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "font-pixel absolute bottom-16 left-1/2 -translate-x-1/2 transform px-3 py-1 md:bottom-4",
        style: {
            fontSize: 7,
            color: '#87CEEB',
            background: 'rgba(0,0,0,0.65)',
            border: '1px solid #374151',
            whiteSpace: 'nowrap'
        },
        children: "WASD / ← → Gerak   SPACE Loncat   💎 Sentuh Fragmen"
    }, void 0, false, {
        fileName: "[project]/components/GameHUD.tsx",
        lineNumber: 291,
        columnNumber: 5
    }, this);
}
_s2(KeyboardHint, "+l2LUTlfMHnsWfc+O34BMiR0NHk=");
_c2 = KeyboardHint;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "PixelUiImage");
__turbopack_context__.k.register(_c1, "GameHUD");
__turbopack_context__.k.register(_c2, "KeyboardHint");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/TouchControls.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TouchControls
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * components/TouchControls.tsx
 * D-pad + tombol aksi (LONCAT & SERANG) untuk mobile / layar sentuh.
 * Memakai aset UI kit memori_pack_v2 dengan fallback bila gambar gagal dimuat.
 * Mengirim event pada `window` yang didengarkan oleh lib/kaboomGame.ts:
 *   game_left, game_right, game_stop_h, game_jump, game_attack
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
function dispatch(name) {
    if ("TURBOPACK compile-time truthy", 1) {
        window.dispatchEvent(new Event(name));
    }
}
function PixelPadButton({ normalSrc, pressedSrc, fallbackLabel, ariaLabel, width, height, disabled = false, onPressStart, onPressEnd }) {
    _s();
    const [pressed, setPressed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [failedSrc, setFailedSrc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const activeSrc = pressed ? pressedSrc : normalSrc;
    const imgFailed = Boolean(failedSrc[activeSrc]);
    const handleDown = (e)=>{
        e.preventDefault();
        if (disabled) return;
        setPressed(true);
        onPressStart?.();
    };
    const handleUp = (e)=>{
        e?.preventDefault();
        if (!pressed) return;
        setPressed(false);
        onPressEnd?.();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        disabled: disabled,
        onTouchStart: handleDown,
        onTouchEnd: handleUp,
        onTouchCancel: handleUp,
        onMouseDown: handleDown,
        onMouseUp: handleUp,
        onMouseLeave: handleUp,
        "aria-label": ariaLabel,
        className: `relative flex items-center justify-center select-none transition-transform duration-75 ${disabled ? 'cursor-default opacity-45' : 'cursor-pointer active:scale-95'}`,
        style: {
            width,
            height,
            imageRendering: 'pixelated'
        },
        children: !imgFailed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: activeSrc,
            alt: ariaLabel,
            onError: ()=>setFailedSrc((prev)=>({
                        ...prev,
                        [activeSrc]: true
                    })),
            draggable: false,
            className: "h-full w-full object-contain [image-rendering:pixelated]"
        }, void 0, false, {
            fileName: "[project]/components/TouchControls.tsx",
            lineNumber: 84,
            columnNumber: 9
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-pixel flex h-full w-full items-center justify-center border-2 border-white/70 bg-slate-900/80 text-xs text-white",
            children: fallbackLabel
        }, void 0, false, {
            fileName: "[project]/components/TouchControls.tsx",
            lineNumber: 92,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/TouchControls.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
_s(PixelPadButton, "a6s4tB9jotOVIVniCta6OFgGEWg=");
_c = PixelPadButton;
function TouchControls({ forceShow = false }) {
    _s1();
    const leftRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const rightRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [jumpPressed, setJumpPressed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [jumpBtnFailed, setJumpBtnFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [atkPressed, setAtkPressed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [atkBtnFailed, setAtkBtnFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const startLeft = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TouchControls.useCallback[startLeft]": ()=>{
            if (leftRef.current) return;
            leftRef.current = true;
            const loop = {
                "TouchControls.useCallback[startLeft].loop": ()=>{
                    if (!leftRef.current) return;
                    dispatch('game_left');
                    requestAnimationFrame(loop);
                }
            }["TouchControls.useCallback[startLeft].loop"];
            requestAnimationFrame(loop);
        }
    }["TouchControls.useCallback[startLeft]"], []);
    const stopLeft = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TouchControls.useCallback[stopLeft]": ()=>{
            leftRef.current = false;
            dispatch('game_stop_h');
        }
    }["TouchControls.useCallback[stopLeft]"], []);
    const startRight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TouchControls.useCallback[startRight]": ()=>{
            if (rightRef.current) return;
            rightRef.current = true;
            const loop = {
                "TouchControls.useCallback[startRight].loop": ()=>{
                    if (!rightRef.current) return;
                    dispatch('game_right');
                    requestAnimationFrame(loop);
                }
            }["TouchControls.useCallback[startRight].loop"];
            requestAnimationFrame(loop);
        }
    }["TouchControls.useCallback[startRight]"], []);
    const stopRight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TouchControls.useCallback[stopRight]": ()=>{
            rightRef.current = false;
            dispatch('game_stop_h');
        }
    }["TouchControls.useCallback[stopRight]"], []);
    const handleJumpDown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TouchControls.useCallback[handleJumpDown]": (e)=>{
            e.preventDefault();
            setJumpPressed(true);
            dispatch('game_jump');
        }
    }["TouchControls.useCallback[handleJumpDown]"], []);
    const handleJumpUp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TouchControls.useCallback[handleJumpUp]": (e)=>{
            e?.preventDefault();
            setJumpPressed(false);
        }
    }["TouchControls.useCallback[handleJumpUp]"], []);
    const handleAtkDown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TouchControls.useCallback[handleAtkDown]": (e)=>{
            e.preventDefault();
            setAtkPressed(true);
            dispatch('game_attack');
        }
    }["TouchControls.useCallback[handleAtkDown]"], []);
    const handleAtkUp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TouchControls.useCallback[handleAtkUp]": (e)=>{
            e?.preventDefault();
            setAtkPressed(false);
        }
    }["TouchControls.useCallback[handleAtkUp]"], []);
    const jumpBtnSrc = jumpPressed ? '/ui/elements/btn_green_pressed.png' : '/ui/elements/btn_green_normal.png';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `${forceShow ? 'flex' : 'flex md:hidden'} pointer-events-none fixed right-0 bottom-0 left-0 z-50 items-end justify-between px-4 pt-2 pb-4`,
        style: {
            background: 'linear-gradient(transparent, rgba(0,0,0,0.38))'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-auto flex items-center gap-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelPadButton, {
                        normalSrc: "/ui/elements/dpad_left_normal.png",
                        pressedSrc: "/ui/elements/dpad_left_pressed.png",
                        fallbackLabel: "◀",
                        ariaLabel: "Move Left",
                        width: 56,
                        height: 56,
                        onPressStart: startLeft,
                        onPressEnd: stopLeft
                    }, void 0, false, {
                        fileName: "[project]/components/TouchControls.tsx",
                        lineNumber: 171,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelPadButton, {
                                normalSrc: "/ui/elements/dpad_up_normal.png",
                                pressedSrc: "/ui/elements/dpad_up_pressed.png",
                                fallbackLabel: "▲",
                                ariaLabel: "Jump",
                                width: 56,
                                height: 56,
                                onPressStart: ()=>dispatch('game_jump')
                            }, void 0, false, {
                                fileName: "[project]/components/TouchControls.tsx",
                                lineNumber: 182,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelPadButton, {
                                normalSrc: "/ui/elements/dpad_down_normal.png",
                                pressedSrc: "/ui/elements/dpad_down_pressed.png",
                                fallbackLabel: "▼",
                                ariaLabel: "Down (unused)",
                                width: 56,
                                height: 56,
                                disabled: true
                            }, void 0, false, {
                                fileName: "[project]/components/TouchControls.tsx",
                                lineNumber: 191,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/TouchControls.tsx",
                        lineNumber: 181,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelPadButton, {
                        normalSrc: "/ui/elements/dpad_right_normal.png",
                        pressedSrc: "/ui/elements/dpad_right_pressed.png",
                        fallbackLabel: "▶",
                        ariaLabel: "Move Right",
                        width: 56,
                        height: 56,
                        onPressStart: startRight,
                        onPressEnd: stopRight
                    }, void 0, false, {
                        fileName: "[project]/components/TouchControls.tsx",
                        lineNumber: 201,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/TouchControls.tsx",
                lineNumber: 170,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-auto flex items-end gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onTouchStart: handleAtkDown,
                        onTouchEnd: handleAtkUp,
                        onTouchCancel: handleAtkUp,
                        onMouseDown: handleAtkDown,
                        onMouseUp: handleAtkUp,
                        onMouseLeave: handleAtkUp,
                        "aria-label": "Serang (pedang)",
                        className: "relative flex h-16 w-16 cursor-pointer items-center justify-center select-none",
                        style: {
                            imageRendering: 'pixelated',
                            transform: atkPressed ? 'translateY(3px) scale(0.95)' : 'none',
                            filter: atkPressed ? 'brightness(0.85)' : 'none',
                            transition: 'transform 60ms, filter 60ms'
                        },
                        children: !atkBtnFailed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/ui/elements/btn_attack.png",
                            alt: "Serang",
                            onError: ()=>setAtkBtnFailed(true),
                            draggable: false,
                            className: "h-full w-full object-contain [image-rendering:pixelated]"
                        }, void 0, false, {
                            fileName: "[project]/components/TouchControls.tsx",
                            lineNumber: 234,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-pixel flex h-full w-full items-center justify-center border-2 border-red-200 bg-red-600/90 text-[10px] text-white",
                            children: "⚔"
                        }, void 0, false, {
                            fileName: "[project]/components/TouchControls.tsx",
                            lineNumber: 242,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/TouchControls.tsx",
                        lineNumber: 216,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onTouchStart: handleJumpDown,
                        onTouchEnd: handleJumpUp,
                        onTouchCancel: handleJumpUp,
                        onMouseDown: handleJumpDown,
                        onMouseUp: handleJumpUp,
                        onMouseLeave: handleJumpUp,
                        "aria-label": "Jump (Action Button)",
                        className: "relative flex h-16 w-20 cursor-pointer items-center justify-center select-none active:scale-95",
                        style: {
                            imageRendering: 'pixelated'
                        },
                        children: [
                            !jumpBtnFailed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: jumpBtnSrc,
                                alt: "Jump",
                                onError: ()=>setJumpBtnFailed(true),
                                draggable: false,
                                className: "h-full w-full object-contain [image-rendering:pixelated]"
                            }, void 0, false, {
                                fileName: "[project]/components/TouchControls.tsx",
                                lineNumber: 262,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-pixel flex h-full w-full items-center justify-center border-2 border-emerald-200 bg-emerald-600/90 text-[10px] text-white",
                                children: "JUMP"
                            }, void 0, false, {
                                fileName: "[project]/components/TouchControls.tsx",
                                lineNumber: 270,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-pixel pointer-events-none absolute text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.85)]",
                                style: {
                                    fontSize: 8
                                },
                                children: "JUMP"
                            }, void 0, false, {
                                fileName: "[project]/components/TouchControls.tsx",
                                lineNumber: 274,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/TouchControls.tsx",
                        lineNumber: 249,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/TouchControls.tsx",
                lineNumber: 214,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/TouchControls.tsx",
        lineNumber: 165,
        columnNumber: 5
    }, this);
}
_s1(TouchControls, "viqjmh2YOf0wMNu+24XXX5VCRYk=");
_c1 = TouchControls;
var _c, _c1;
__turbopack_context__.k.register(_c, "PixelPadButton");
__turbopack_context__.k.register(_c1, "TouchControls");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/dist/server/app-render/async-local-storage.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    bindSnapshot: null,
    createAsyncLocalStorage: null,
    createSnapshot: null,
    getOrCreateGlobalAsyncLocalStorage: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    bindSnapshot: function() {
        return bindSnapshot;
    },
    createAsyncLocalStorage: function() {
        return createAsyncLocalStorage;
    },
    createSnapshot: function() {
        return createSnapshot;
    },
    getOrCreateGlobalAsyncLocalStorage: function() {
        return getOrCreateGlobalAsyncLocalStorage;
    }
});
const sharedAsyncLocalStorageNotAvailableError = new Error('Invariant: AsyncLocalStorage accessed in runtime where it is not available');
class FakeAsyncLocalStorage {
    disable() {
        throw sharedAsyncLocalStorageNotAvailableError;
    }
    getStore() {
        // This fake implementation of AsyncLocalStorage always returns `undefined`.
        return undefined;
    }
    run() {
        throw sharedAsyncLocalStorageNotAvailableError;
    }
    exit() {
        throw sharedAsyncLocalStorageNotAvailableError;
    }
    enterWith() {
        throw sharedAsyncLocalStorageNotAvailableError;
    }
    static bind(fn) {
        return fn;
    }
}
const maybeGlobalAsyncLocalStorage = typeof globalThis !== 'undefined' && globalThis.AsyncLocalStorage;
function createAsyncLocalStorage() {
    if (maybeGlobalAsyncLocalStorage) {
        return new maybeGlobalAsyncLocalStorage();
    }
    return new FakeAsyncLocalStorage();
}
function getOrCreateGlobalAsyncLocalStorage(name) {
    const key = Symbol.for(`@next/${name}@${"16.4.6"}`);
    const globalStore = globalThis;
    return globalStore[key] ??= createAsyncLocalStorage();
}
function bindSnapshot(fn) {
    if (maybeGlobalAsyncLocalStorage) {
        return maybeGlobalAsyncLocalStorage.bind(fn);
    }
    return FakeAsyncLocalStorage.bind(fn);
}
function createSnapshot() {
    if (maybeGlobalAsyncLocalStorage) {
        return maybeGlobalAsyncLocalStorage.snapshot();
    }
    return function(fn, ...args) {
        return fn(...args);
    };
}
}),
"[project]/node_modules/next/dist/server/app-render/work-async-storage-instance.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "workAsyncStorageInstance", {
    enumerable: true,
    get: function() {
        return workAsyncStorageInstance;
    }
});
const _asynclocalstorage = __turbopack_context__.r("[project]/node_modules/next/dist/server/app-render/async-local-storage.js [app-client] (ecmascript)");
const workAsyncStorageInstance = (0, _asynclocalstorage.getOrCreateGlobalAsyncLocalStorage)('work-async-storage');
}),
"[project]/node_modules/next/dist/server/app-render/work-async-storage.external.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "workAsyncStorage", {
    enumerable: true,
    get: function() {
        return _workasyncstorageinstance.workAsyncStorageInstance;
    }
});
const _workasyncstorageinstance = __turbopack_context__.r("[project]/node_modules/next/dist/server/app-render/work-async-storage-instance.js [app-client] (ecmascript)");
}),
"[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return dynamic;
    }
});
const _interop_require_default = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_default.cjs [app-client] (ecmascript)");
const _loadable = /*#__PURE__*/ _interop_require_default._(__turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/loadable.js [app-client] (ecmascript)"));
function dynamic(dynamicOptions, options) {
    const loadableOptions = {};
    if (typeof dynamicOptions === 'function') {
        loadableOptions.loader = dynamicOptions;
    }
    const mergedOptions = {
        ...loadableOptions,
        ...options
    };
    return (0, _loadable.default)({
        ...mergedOptions,
        modules: mergedOptions.loadableGenerated?.modules
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/node_modules/next/dist/shared/lib/encode-uri-path.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "encodeURIPath", {
    enumerable: true,
    get: function() {
        return encodeURIPath;
    }
});
function encodeURIPath(file) {
    return file.split('/').map((p)=>encodeURIComponent(p)).join('/');
}
}),
"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/dynamic-bailout-to-csr.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use client';
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BailoutToCSRForNextDynamic", {
    enumerable: true,
    get: function() {
        return BailoutToCSRForNextDynamic;
    }
});
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
const _reactdom = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
const _bailouttocsr = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/bailout-to-csr.js [app-client] (ecmascript)");
const _reactbrowserbailout = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/react-browser-bailout.js [app-client] (ecmascript)");
const NEXT_DYNAMIC_BAILOUT_REASON = 'next/dynamic';
const getNextDynamicBailoutReason = _reactbrowserbailout.createReactBrowserBailoutReason.bind(null, NEXT_DYNAMIC_BAILOUT_REASON);
function BailoutToCSRForNextDynamic({ children }) {
    if ("TURBOPACK compile-time truthy", 1) {
        // @ts-expect-error TODO: Update @types/react-dom to include the reason argument.
        (0, _react.use)((0, _reactdom.browser)(getNextDynamicBailoutReason));
        return children;
    }
    //TURBOPACK unreachable
    ;
}
}),
"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/loadable.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return _default;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
const _dynamicbailouttocsr = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/dynamic-bailout-to-csr.js [app-client] (ecmascript)");
const _preloadchunks = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/preload-chunks.js [app-client] (ecmascript)");
// Normalize loader to return the module as form { default: Component } for `React.lazy`.
// Also for backward compatible since next/dynamic allows to resolve a component directly with loader
// Client component reference proxy need to be converted to a module.
function convertModule(mod) {
    // Check "default" prop before accessing it, as it could be client reference proxy that could break it reference.
    // Cases:
    // mod: { default: Component }
    // mod: Component
    // mod: { default: proxy(Component) }
    // mod: proxy(Component)
    const hasDefault = mod && 'default' in mod;
    return {
        default: hasDefault ? mod.default : mod
    };
}
const defaultOptions = {
    loader: ()=>Promise.resolve(convertModule(()=>null)),
    loading: null,
    ssr: true
};
function Loadable(options) {
    const opts = {
        ...defaultOptions,
        ...options
    };
    const Lazy = /*#__PURE__*/ (0, _react.lazy)(()=>opts.loader().then(convertModule));
    const Loading = opts.loading;
    function LoadableComponent(props) {
        const fallbackElement = Loading ? /*#__PURE__*/ (0, _jsxruntime.jsx)(Loading, {
            isLoading: true,
            pastDelay: true,
            error: null
        }) : null;
        // If it's non-SSR or provided a loading component, wrap it in a suspense boundary
        const hasSuspenseBoundary = !opts.ssr || !!opts.loading;
        const Wrap = hasSuspenseBoundary ? _react.Suspense : _react.Fragment;
        const wrapProps = hasSuspenseBoundary ? {
            fallback: fallbackElement
        } : {};
        const children = opts.ssr ? /*#__PURE__*/ (0, _jsxruntime.jsxs)(_jsxruntime.Fragment, {
            children: [
                typeof window === 'undefined' ? /*#__PURE__*/ (0, _jsxruntime.jsx)(_preloadchunks.PreloadChunks, {
                    moduleIds: opts.modules
                }) : null,
                /*#__PURE__*/ (0, _jsxruntime.jsx)(Lazy, {
                    ...props
                })
            ]
        }) : /*#__PURE__*/ (0, _jsxruntime.jsx)(_dynamicbailouttocsr.BailoutToCSRForNextDynamic, {
            children: /*#__PURE__*/ (0, _jsxruntime.jsx)(Lazy, {
                ...props
            })
        });
        return /*#__PURE__*/ (0, _jsxruntime.jsx)(Wrap, {
            ...wrapProps,
            children: children
        });
    }
    LoadableComponent.displayName = 'LoadableComponent';
    return LoadableComponent;
}
const _default = Loadable;
}),
"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/preload-chunks.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PreloadChunks", {
    enumerable: true,
    get: function() {
        return PreloadChunks;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _reactdom = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
const _workasyncstorageexternal = __turbopack_context__.r("[project]/node_modules/next/dist/server/app-render/work-async-storage.external.js [app-client] (ecmascript)");
const _encodeuripath = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/encode-uri-path.js [app-client] (ecmascript)");
const _deploymentid = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/deployment-id.js [app-client] (ecmascript)");
function PreloadChunks({ moduleIds }) {
    // Early return in client compilation and only load requestStore on server side
    if (typeof window !== 'undefined') {
        return null;
    }
    const workStore = _workasyncstorageexternal.workAsyncStorage.getStore();
    if (workStore === undefined) {
        return null;
    }
    const allFiles = [];
    // Search the current dynamic call unique key id in react loadable manifest,
    // and find the corresponding CSS files to preload
    if (workStore.reactLoadableManifest && moduleIds) {
        const manifest = workStore.reactLoadableManifest;
        for (const key of moduleIds){
            if (!manifest[key]) continue;
            const chunks = manifest[key].files;
            allFiles.push(...chunks);
        }
    }
    if (allFiles.length === 0) {
        return null;
    }
    const query = (0, _deploymentid.getAssetTokenQuery)();
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
        children: allFiles.map((chunk)=>{
            const href = `${workStore.assetPrefix}/_next/${(0, _encodeuripath.encodeURIPath)(chunk)}${query}`;
            const isCss = chunk.endsWith('.css');
            // If it's stylesheet we use `precedence` o help hoist with React Float.
            // For stylesheets we actually need to render the CSS because nothing else is going to do it so it needs to be part of the component tree.
            // The `preload` for stylesheet is not optional.
            if (isCss) {
                return /*#__PURE__*/ (0, _jsxruntime.jsx)("link", {
                    // @ts-ignore
                    precedence: "dynamic",
                    href: href,
                    rel: "stylesheet",
                    as: "style",
                    nonce: workStore.nonce
                }, chunk);
            } else {
                // If it's script we use ReactDOM.preload to preload the resources
                (0, _reactdom.preload)(href, {
                    as: 'script',
                    fetchPriority: 'low',
                    nonce: workStore.nonce
                });
                return null;
            }
        })
    });
}
}),
"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/react-browser-bailout.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

// This module is bundled separately into user code and the precompiled App
// Router runtime. Use the global symbol registry so both copies recognize the
// same browser bailout reason.
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    createReactBrowserBailoutReason: null,
    getReactBrowserBailoutReason: null,
    isNextBrowserBailoutError: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    createReactBrowserBailoutReason: function() {
        return createReactBrowserBailoutReason;
    },
    getReactBrowserBailoutReason: function() {
        return getReactBrowserBailoutReason;
    },
    isNextBrowserBailoutError: function() {
        return isNextBrowserBailoutError;
    }
});
const REACT_BROWSER_BAILOUT_REASON = Symbol.for('next.browser-bailout-reason');
function createReactBrowserBailoutReason(reason) {
    return {
        $$typeof: REACT_BROWSER_BAILOUT_REASON,
        reason
    };
}
function getReactBrowserBailoutReason(error) {
    const cause = error?.cause;
    return cause?.$$typeof === REACT_BROWSER_BAILOUT_REASON ? cause.reason : undefined;
}
function isNextBrowserBailoutError(error) {
    return getReactBrowserBailoutReason(error) !== undefined;
}
}),
"[project]/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_0jj7jety5lm5s._.js.map