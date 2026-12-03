(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/game/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GamePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * app/game/page.tsx  —  PAGE 3: Main Gameplay (orkestrator)
 *
 * Arsitektur:
 *   lib/gameData.ts        data soal, monster, bobot poin, event window
 *   lib/gameState.ts       reducer state machine: playing | battle | paused | result
 *   lib/kaboomGame.ts      dunia Kaboom (fisika, kontrol, monster, serpihan)  <-> React lewat callback & event
 *   components/QuestionPopup.tsx  soal + kartu (reveal -> tutup -> acak -> pilih)
 *   components/ResultPopup.tsx    rekap poin berbobot + tombol aksi
 *
 * Alur:
 *   1. Serangan (klik kiri / F / tombol pedang) mengenai monster -> Kaboom membekukan dunia, onBattleStart(idx)
 *   2. React: phase 'battle' -> QuestionPopup. Jawaban benar -> soal berikutnya (monster sama) atau monster kalah.
 *      Jawaban salah -> HP-1 (di Kaboom), monster memukul, pemain dikembalikan ke depan monster.
 *   3. Menang HANYA jika semua monster kalah DAN semua serpihan terambil. HP habis -> kalah.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/contexts/GameContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GameHUD$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/GameHUD.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TouchControls$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TouchControls.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SunnyLandBackground$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SunnyLandBackground.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$QuestionPopup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/QuestionPopup.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ResultPopup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ResultPopup.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/gameData.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/gameState.ts [app-client] (ecmascript)");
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
;
;
;
;
;
/** tinggi bar HUD (px): ringkas di ponsel, lebih tinggi di desktop */ const HUD_HEIGHT_DESKTOP = 52;
const HUD_HEIGHT_COMPACT = 44;
/** lebar layar (px) di bawah ini memakai HUD ringkas & chip objektif kecil */ const COMPACT_BREAKPOINT = 640;
const TOTAL_FRAGMENTS = Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MEMORY_FRAGMENTS"].length, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FRAGMENT_SLOTS"]);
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
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-pixel",
                style: {
                    fontSize: 10,
                    color: '#fff',
                    textShadow: '1px 1px 0 #000'
                },
                children: "MEMUAT DUNIA MEMORI..."
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/app/game/page.tsx",
            lineNumber: 46,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
});
_c = KaboomCanvas;
// ── POPUP JEDA BERBASIS GAMBAR (fallback CSS bila gambar tidak ada) ──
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
function PausePopup({ onResume, onMenu }) {
    _s1();
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const scale = usePopupScale(200);
    const W = 200;
    const H = 142;
    if (failed) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                    lineNumber: 73,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onResume,
                            className: "btn-pixel",
                            style: {
                                fontSize: 9
                            },
                            children: "▶ LANJUTKAN"
                        }, void 0, false, {
                            fileName: "[project]/app/game/page.tsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onMenu,
                            className: "btn-pixel btn-pixel-red",
                            style: {
                                fontSize: 9
                            },
                            children: "← KEMBALI KE MENU"
                        }, void 0, false, {
                            fileName: "[project]/app/game/page.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/game/page.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/game/page.tsx",
            lineNumber: 72,
            columnNumber: 7
        }, this);
    }
    const hit = (x, y, w, h, label, onClick)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            "aria-label": label,
            onClick: onClick,
            className: "absolute cursor-pointer bg-transparent hover:bg-white/10",
            style: {
                left: x * scale,
                top: y * scale,
                width: w * scale,
                height: h * scale,
                border: 0
            }
        }, label, false, {
            fileName: "[project]/app/game/page.tsx",
            lineNumber: 82,
            columnNumber: 5
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative select-none",
        style: {
            width: W * scale,
            height: H * scale
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/ui/popups/popup_pause.png",
                alt: "",
                width: W * scale,
                height: H * scale,
                draggable: false,
                onError: ()=>setFailed(true),
                style: {
                    imageRendering: 'pixelated',
                    display: 'block'
                }
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            hit(32, 54, 128, 24, 'Lanjutkan', onResume),
            hit(32, 86, 128, 24, 'Kembali ke Menu', onMenu)
        ]
    }, void 0, true, {
        fileName: "[project]/app/game/page.tsx",
        lineNumber: 89,
        columnNumber: 5
    }, this);
}
_s1(PausePopup, "MBvoZUs8WWaiA0XC36cN1a5qTi0=", false, function() {
    return [
        usePopupScale
    ];
});
_c1 = PausePopup;
// ── HALAMAN ───────────────────────────────────────────────────
function GameContent() {
    _s2();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const characterId = searchParams.get('character') ?? 'fox';
    const character = __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CHARACTERS"].find((c)=>c.id === characterId) ?? __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CHARACTERS"][0];
    const [state, dispatch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducer"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gameReducer"], TOTAL_FRAGMENTS, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialState"]);
    const [latestFrag, setLatestFrag] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [battleNo, setBattleNo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0); // berubah tiap pertarungan -> popup soal di-reset
    const [runId, setRunId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0); // berubah -> KaboomCanvas dipasang ulang (restart)
    const { phase } = state;
    // ── UKURAN LAYAR & AREA GAME (responsif) ──────
    const [vw, setVw] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1280);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameContent.useEffect": ()=>{
            const on = {
                "GameContent.useEffect.on": ()=>setVw(window.innerWidth)
            }["GameContent.useEffect.on"];
            on();
            window.addEventListener('resize', on);
            return ({
                "GameContent.useEffect": ()=>window.removeEventListener('resize', on)
            })["GameContent.useEffect"];
        }
    }["GameContent.useEffect"], []);
    const compact = vw < COMPACT_BREAKPOINT;
    const hudH = compact ? HUD_HEIGHT_COMPACT : HUD_HEIGHT_DESKTOP;
    const areaRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [area, setArea] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        w: 0,
        h: 0
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameContent.useEffect": ()=>{
            const el = areaRef.current;
            if (!el) return;
            const measure = {
                "GameContent.useEffect.measure": ()=>setArea({
                        w: el.clientWidth,
                        h: el.clientHeight
                    })
            }["GameContent.useEffect.measure"];
            measure();
            const ro = new ResizeObserver(measure);
            ro.observe(el);
            return ({
                "GameContent.useEffect": ()=>ro.disconnect()
            })["GameContent.useEffect"];
        }
    }["GameContent.useEffect"], []);
    // ── TATA LETAK STAGE ──────────────────────────
    // Layar sentuh (ponsel) portrait: panel kontrol di dasar; stage (4:3) menempel di atas panel dan SELEBAR layar
    // (skala = lebar area / MIN_VIEW_W, jadi satu ruang penuh terlihat tanpa menyusut); sisa tinggi di atas = langit.
    // Landscape / desktop: stage mengisi seluruh area (kontrol sentuh melayang di atas kanvas).
    const showTouch = vw < 768;
    const portrait = area.h > area.w;
    const controlsH = showTouch && portrait ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["touchBtnSize"])(vw) * 2 + 32 : 0;
    const availH = Math.max(0, area.h - controlsH);
    const stageScale = area.h > 0 && area.w > 0 ? Math.min(area.w / __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MIN_VIEW_W"], availH / __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_H"]) : 1;
    const stageH = availH > 0 ? Math.min(availH, Math.round(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GAME_H"] * stageScale)) : 0;
    const stageTop = availH - stageH; // langit di atas stage (portrait)
    // ── TIMER (hanya saat 'playing') ──────────────
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameContent.useEffect": ()=>{
            if (phase !== 'playing') return;
            const id = setInterval({
                "GameContent.useEffect.id": ()=>dispatch({
                        type: 'TICK'
                    })
            }["GameContent.useEffect.id"], 1000);
            return ({
                "GameContent.useEffect": ()=>clearInterval(id)
            })["GameContent.useEffect"];
        }
    }["GameContent.useEffect"], [
        phase
    ]);
    // ── SYARAT MENANG TERPENUHI -> tunggu animasi lalu tampilkan hasil ──
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameContent.useEffect": ()=>{
            if (!state.winPending || phase !== 'playing') return;
            const t = setTimeout({
                "GameContent.useEffect.t": ()=>dispatch({
                        type: 'SHOW_RESULT',
                        status: 'win'
                    })
            }["GameContent.useEffect.t"], 1400);
            return ({
                "GameContent.useEffect": ()=>clearTimeout(t)
            })["GameContent.useEffect"];
        }
    }["GameContent.useEffect"], [
        state.winPending,
        phase
    ]);
    // ── PETUNJUK SEMENTARA ────────────────────────
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameContent.useEffect": ()=>{
            if (!state.hint) return;
            const t = setTimeout({
                "GameContent.useEffect.t": ()=>dispatch({
                        type: 'CLEAR_HINT'
                    })
            }["GameContent.useEffect.t"], 4500);
            return ({
                "GameContent.useEffect": ()=>clearTimeout(t)
            })["GameContent.useEffect"];
        }
    }["GameContent.useEffect"], [
        state.hint
    ]);
    // ── CALLBACK DARI KABOOM (stabil) ─────────────
    const callbacks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "GameContent.useMemo[callbacks]": ()=>({
                onMemoryCollect: ({
                    "GameContent.useMemo[callbacks]": (frag)=>{
                        setLatestFrag(frag);
                        dispatch({
                            type: 'COLLECT',
                            frag
                        });
                    }
                })["GameContent.useMemo[callbacks]"],
                onHpChange: ({
                    "GameContent.useMemo[callbacks]": (hp)=>dispatch({
                            type: 'HP',
                            hp
                        })
                })["GameContent.useMemo[callbacks]"],
                onBattleStart: ({
                    "GameContent.useMemo[callbacks]": (idx)=>{
                        setBattleNo({
                            "GameContent.useMemo[callbacks]": (n)=>n + 1
                        }["GameContent.useMemo[callbacks]"]);
                        dispatch({
                            type: 'BATTLE_START',
                            idx
                        });
                    }
                })["GameContent.useMemo[callbacks]"],
                onGameOver: ({
                    "GameContent.useMemo[callbacks]": ()=>dispatch({
                            type: 'SHOW_RESULT',
                            status: 'lose'
                        })
                })["GameContent.useMemo[callbacks]"]
            })
    }["GameContent.useMemo[callbacks]"], []);
    // ── JAWABAN SOAL ──────────────────────────────
    const handleAnswered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[handleAnswered]": (correct, ms)=>{
            const idx = state.activeMonster;
            if (idx === null) return;
            const defeated = correct && state.solved[idx] + 1 >= __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"][idx].questions.length;
            dispatch({
                type: 'ANSWER',
                correct,
                ms
            });
            // beri tahu Kaboom: lanjutkan dunia + animasi (monster kalah / serangan balasan)
            window.dispatchEvent(new CustomEvent(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EVT"].battleAnswer, {
                detail: {
                    idx,
                    correct,
                    defeated
                }
            }));
        }
    }["GameContent.useCallback[handleAnswered]"], [
        state.activeMonster,
        state.solved
    ]);
    // ── JEDA / RESTART / NAVIGASI ─────────────────
    const togglePause = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[togglePause]": ()=>{
            dispatch({
                type: phase === 'paused' ? 'RESUME' : 'PAUSE'
            });
        }
    }["GameContent.useCallback[togglePause]"], [
        phase
    ]);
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
    const restart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[restart]": ()=>{
            dispatch({
                type: 'RESET',
                totalFragments: TOTAL_FRAGMENTS
            });
            setLatestFrag(null);
            setRunId({
                "GameContent.useCallback[restart]": (r)=>r + 1
            }["GameContent.useCallback[restart]"]);
        }
    }["GameContent.useCallback[restart]"], []);
    // ── DATA HASIL ────────────────────────────────
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "GameContent.useMemo[result]": ()=>{
            if (phase !== 'result' || !state.status) return null;
            const cond = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["winConditions"])(state);
            return {
                status: state.status,
                breakdown: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["finalBreakdown"])(state, state.status),
                monstersDefeated: state.defeated.filter(Boolean).length,
                totalMonsters: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"].length,
                fragments: state.collected.length,
                totalFragments: TOTAL_FRAGMENTS,
                hp: state.hp,
                maxHp: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_HP"],
                timeSec: state.elapsed,
                mistakes: state.mistakes,
                conditions: cond
            };
        }
    }["GameContent.useMemo[result]"], [
        phase,
        state
    ]);
    // ── SOAL AKTIF ────────────────────────────────
    const activeIdx = state.activeMonster;
    const activeMonster = activeIdx !== null ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"][activeIdx] : null;
    const activeQuestion = activeMonster && activeIdx !== null ? activeMonster.questions[state.solved[activeIdx]] : null;
    const monstersDefeated = state.defeated.filter(Boolean).length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-full overflow-hidden",
        style: {
            height: '100svh',
            background: '#1a1a2e'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: areaRef,
                id: "game-canvas-wrapper",
                style: {
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    top: hudH,
                    overflow: 'hidden'
                },
                children: [
                    stageH > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: 'absolute',
                            left: 0,
                            right: 0,
                            top: 0,
                            height: availH,
                            overflow: 'hidden',
                            zIndex: 0
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SunnyLandBackground$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            variant: "game",
                            fit: "tile",
                            tileHeight: stageH,
                            animateAtmosphere: true
                        }, void 0, false, {
                            fileName: "[project]/app/game/page.tsx",
                            lineNumber: 253,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/game/page.tsx",
                        lineNumber: 252,
                        columnNumber: 11
                    }, this),
                    controlsH > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: 'absolute',
                            left: 0,
                            right: 0,
                            top: availH,
                            bottom: 0,
                            background: 'linear-gradient(#6d4c3d 0%, #5a4033 45%, #3f2d24 100%)',
                            borderTop: '3px solid #3d8b37',
                            zIndex: 0
                        }
                    }, void 0, false, {
                        fileName: "[project]/app/game/page.tsx",
                        lineNumber: 259,
                        columnNumber: 11
                    }, this),
                    stageH > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: 'absolute',
                            left: 0,
                            right: 0,
                            top: stageTop,
                            height: stageH,
                            zIndex: 1
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KaboomCanvas, {
                            character: character,
                            callbacks: callbacks,
                            paused: phase === 'paused' || phase === 'result'
                        }, runId, false, {
                            fileName: "[project]/app/game/page.tsx",
                            lineNumber: 272,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/game/page.tsx",
                        lineNumber: 271,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TouchControls$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        active: phase === 'playing'
                    }, void 0, false, {
                        fileName: "[project]/app/game/page.tsx",
                        lineNumber: 282,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 248,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GameHUD$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                score: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["liveScore"])(state),
                fragmentsCollected: state.collected.length,
                totalFragments: TOTAL_FRAGMENTS,
                latestMemory: latestFrag,
                timeElapsed: state.elapsed,
                characterEmoji: "",
                characterName: character.name,
                hp: state.hp,
                maxHp: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_HP"],
                onPause: phase === 'playing' || phase === 'paused' ? togglePause : undefined,
                compact: compact,
                height: hudH
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 286,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "font-pixel pointer-events-none absolute z-30 flex flex-col gap-1",
                style: {
                    top: hudH + 6,
                    left: 6,
                    fontSize: compact ? 6 : 7
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: {
                            background: 'rgba(0,0,0,0.65)',
                            color: '#ffd600',
                            padding: '3px 6px',
                            border: '1px solid #374151'
                        },
                        children: [
                            "MONSTER ",
                            monstersDefeated,
                            "/",
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"].length,
                            " · SOAL ",
                            state.solved.reduce((a, b)=>a + b, 0),
                            "/",
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TOTAL_QUESTIONS"]
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/game/page.tsx",
                        lineNumber: 303,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: {
                            background: 'rgba(0,0,0,0.65)',
                            color: '#87ceeb',
                            padding: '3px 6px',
                            border: '1px solid #374151'
                        },
                        children: [
                            "SERPIHAN ",
                            state.collected.length,
                            "/",
                            TOTAL_FRAGMENTS
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/game/page.tsx",
                        lineNumber: 306,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 302,
                columnNumber: 7
            }, this),
            state.hint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "font-pixel pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 text-center",
                style: {
                    top: hudH + (compact ? 48 : 52),
                    fontSize: compact ? 7 : 8,
                    color: '#fff',
                    background: 'rgba(20,26,46,0.92)',
                    border: '2px solid #ffd600',
                    padding: '6px 10px',
                    maxWidth: '90%',
                    lineHeight: 1.7
                },
                role: "status",
                children: state.hint
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 312,
                columnNumber: 9
            }, this),
            phase === 'battle' && activeMonster && activeQuestion && activeIdx !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$QuestionPopup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                monster: activeMonster,
                question: activeQuestion,
                questionNo: state.solved[activeIdx] + 1,
                questionTotal: activeMonster.questions.length,
                hp: state.hp,
                maxHp: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_HP"],
                onAnswered: handleAnswered
            }, `${battleNo}-${activeIdx}-${state.solved[activeIdx]}`, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 323,
                columnNumber: 9
            }, this),
            phase === 'paused' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 z-50 flex items-center justify-center",
                style: {
                    background: 'rgba(0,0,0,0.7)'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PausePopup, {
                    onResume: ()=>dispatch({
                            type: 'RESUME'
                        }),
                    onMenu: ()=>router.push('/menu')
                }, void 0, false, {
                    fileName: "[project]/app/game/page.tsx",
                    lineNumber: 338,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 337,
                columnNumber: 9
            }, this),
            result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ResultPopup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                data: result,
                onRestart: restart,
                onPickCharacter: ()=>router.push('/menu'),
                onHome: ()=>router.push('/')
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 344,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/game/page.tsx",
        lineNumber: 246,
        columnNumber: 5
    }, this);
}
_s2(GameContent, "Kg9fs6AXdai96uaOhthVGkdSAjs=", false, function() {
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
                lineNumber: 361,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/game/page.tsx",
            lineNumber: 360,
            columnNumber: 9
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GameContent, {}, void 0, false, {
            fileName: "[project]/app/game/page.tsx",
            lineNumber: 365,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/game/page.tsx",
        lineNumber: 358,
        columnNumber: 5
    }, this);
}
_c3 = GamePage;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "KaboomCanvas");
__turbopack_context__.k.register(_c1, "PausePopup");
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
 * HUD overlay di atas kanvas Kaboom. RESPONSIF:
 *  - compact (ponsel): satu baris, tanpa wrap -> [jeda] [serpihan] [poin] [waktu] [HP]
 *  - desktop: karakter, serpihan + bar, poin, waktu, HP, tombol jeda.
 * Tinggi bar = prop `height` (harus sama dengan offset area game di page.tsx).
 * Memakai aset memori_pack_v2 dengan fallback bila gambar gagal dimuat.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
'use client';
;
function PixelUiImage({ src, alt, fallback, style }) {
    _s();
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    if (failed) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: fallback
    }, void 0, false, {
        fileName: "[project]/components/GameHUD.tsx",
        lineNumber: 35,
        columnNumber: 22
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: src,
        alt: alt,
        onError: ()=>setFailed(true),
        draggable: false,
        className: "select-none object-contain [image-rendering:pixelated]",
        style: style
    }, void 0, false, {
        fileName: "[project]/components/GameHUD.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
_s(PixelUiImage, "BFa/7w0IiJnSoWJxZHxuU4kOwF4=");
_c = PixelUiImage;
function GameHUD({ score, fragmentsCollected, totalFragments, latestMemory, timeElapsed, characterEmoji, characterName, hp = 5, maxHp = 5, onPause, compact = false, height = 52 }) {
    _s1();
    const [toasts, setToasts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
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
    const mins = Math.floor(timeElapsed / 60).toString().padStart(2, '0');
    const secs = (timeElapsed % 60).toString().padStart(2, '0');
    const progress = totalFragments > 0 ? Math.min(100, fragmentsCollected / totalFragments * 100) : 0;
    const safeMaxHp = Math.max(1, maxHp);
    const clampedHp = Math.max(0, Math.min(safeMaxHp, hp));
    const labelSize = compact ? 6 : 7;
    const heartSize = compact ? 12 : 16;
    const iconSize = compact ? 12 : 16;
    const gems = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center",
        style: {
            gap: 2,
            flexShrink: 0
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                style: {
                    gap: 4
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelUiImage, {
                        src: "/ui/elements/icon_gem.png",
                        alt: "Serpihan",
                        style: {
                            width: iconSize,
                            height: iconSize
                        },
                        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontSize: iconSize - 2
                            },
                            children: "💎"
                        }, void 0, false, {
                            fileName: "[project]/components/GameHUD.tsx",
                            lineNumber: 86,
                            columnNumber: 126
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-pixel",
                        style: {
                            fontSize: compact ? 8 : 9,
                            color: '#FFD700'
                        },
                        children: [
                            fragmentsCollected,
                            "/",
                            totalFragments
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 85,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    width: compact ? 52 : 100,
                    height: compact ? 4 : 6,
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
                    lineNumber: 92,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 91,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/GameHUD.tsx",
        lineNumber: 84,
        columnNumber: 5
    }, this);
    const scoreBox = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center",
        style: {
            gap: 4,
            flexShrink: 0
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelUiImage, {
                src: "/ui/elements/icon_star.png",
                alt: "Poin",
                style: {
                    width: compact ? 12 : 14,
                    height: compact ? 12 : 14
                },
                fallback: null
            }, void 0, false, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 99,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-pixel",
                        style: {
                            fontSize: labelSize,
                            color: '#9ca3af'
                        },
                        children: "POIN"
                    }, void 0, false, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 101,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-pixel",
                        style: {
                            fontSize: compact ? 10 : 12,
                            color: '#FFD700'
                        },
                        children: score.toString().padStart(4, '0')
                    }, void 0, false, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 102,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 100,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/GameHUD.tsx",
        lineNumber: 98,
        columnNumber: 5
    }, this);
    const timeBox = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "text-center",
        style: {
            flexShrink: 0
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-pixel",
                style: {
                    fontSize: labelSize,
                    color: '#9ca3af'
                },
                children: "WAKTU"
            }, void 0, false, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 109,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-pixel",
                style: {
                    fontSize: compact ? 9 : 10,
                    color: '#87CEEB'
                },
                children: [
                    mins,
                    ":",
                    secs
                ]
            }, void 0, true, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/GameHUD.tsx",
        lineNumber: 108,
        columnNumber: 5
    }, this);
    const hearts = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-end",
        style: {
            flexShrink: 0,
            gap: 1,
            padding: compact ? '2px 4px' : '4px 8px',
            border: '2px solid rgba(251,191,36,0.7)',
            background: 'rgba(2,6,23,0.85)'
        },
        "aria-label": `Darah ${clampedHp} dari ${safeMaxHp}`,
        children: [
            !compact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "font-pixel",
                style: {
                    fontSize: 6,
                    color: '#FCA5A5'
                },
                children: "HP"
            }, void 0, false, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 120,
                columnNumber: 20
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                style: {
                    gap: compact ? 1 : 4
                },
                children: Array.from({
                    length: safeMaxHp
                }).map((_, idx)=>{
                    const n = idx + 1;
                    const src = clampedHp >= n ? '/ui/elements/heart_full.png' : clampedHp >= n - 0.5 ? '/ui/elements/heart_half.png' : '/ui/elements/heart_empty.png';
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelUiImage, {
                        src: src,
                        alt: `Heart ${n}`,
                        style: {
                            width: heartSize,
                            height: heartSize
                        },
                        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontSize: heartSize - 2
                            },
                            children: clampedHp >= n ? '❤' : '♡'
                        }, void 0, false, {
                            fileName: "[project]/components/GameHUD.tsx",
                            lineNumber: 131,
                            columnNumber: 25
                        }, this)
                    }, idx, false, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 126,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 121,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/GameHUD.tsx",
        lineNumber: 115,
        columnNumber: 5
    }, this);
    const pauseBtn = onPause && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: onPause,
        "aria-label": "Pause Game",
        className: "font-pixel pointer-events-auto cursor-pointer",
        style: {
            flexShrink: 0,
            fontSize: 8,
            width: compact ? 26 : 30,
            height: compact ? 26 : 30,
            color: '#fcd34d',
            border: '2px solid rgba(252,211,77,0.7)',
            background: 'rgba(15,23,42,0.9)',
            padding: 0
        },
        children: "II"
    }, void 0, false, {
        fileName: "[project]/components/GameHUD.tsx",
        lineNumber: 140,
        columnNumber: 5
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pointer-events-none absolute inset-0 z-20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-0 right-0 left-0 flex items-center justify-between",
                style: {
                    height,
                    padding: compact ? '0 6px' : '0 12px',
                    gap: compact ? 4 : 8,
                    flexWrap: 'nowrap',
                    overflow: 'hidden',
                    background: 'rgba(10, 15, 28, 0.85)',
                    borderBottom: '3px solid #3d8b37'
                },
                children: compact ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        pauseBtn,
                        gems,
                        scoreBox,
                        timeBox,
                        hearts
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/GameHUD.tsx",
                    lineNumber: 170,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center",
                            style: {
                                gap: 8,
                                minWidth: 0
                            },
                            children: [
                                characterEmoji ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        fontSize: 18
                                    },
                                    children: characterEmoji
                                }, void 0, false, {
                                    fileName: "[project]/components/GameHUD.tsx",
                                    lineNumber: 180,
                                    columnNumber: 33
                                }, this) : null,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-pixel hidden sm:block",
                                    style: {
                                        fontSize: 7,
                                        color: '#98FB98'
                                    },
                                    children: characterName
                                }, void 0, false, {
                                    fileName: "[project]/components/GameHUD.tsx",
                                    lineNumber: 181,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/GameHUD.tsx",
                            lineNumber: 179,
                            columnNumber: 13
                        }, this),
                        gems,
                        scoreBox,
                        timeBox,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center",
                            style: {
                                gap: 8
                            },
                            children: [
                                hearts,
                                pauseBtn
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/GameHUD.tsx",
                            lineNumber: 186,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/GameHUD.tsx",
                    lineNumber: 178,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 157,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute flex flex-col",
                style: {
                    top: height + 8,
                    right: 8,
                    gap: 8,
                    maxWidth: compact ? 180 : 230
                },
                children: toasts.map((toast, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "memory-toast relative flex items-center overflow-hidden",
                        style: {
                            gap: 8,
                            padding: compact ? '6px 8px' : '8px 12px',
                            backgroundColor: 'rgba(15, 23, 42, 0.92)',
                            border: `2px solid ${toast.color}`
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelUiImage, {
                                src: "/ui/elements/icon_gem.png",
                                alt: "",
                                style: {
                                    width: 16,
                                    height: 16,
                                    flexShrink: 0
                                },
                                fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        width: 10,
                                        height: 12,
                                        background: toast.color,
                                        flexShrink: 0
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/GameHUD.tsx",
                                    lineNumber: 206,
                                    columnNumber: 25
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/GameHUD.tsx",
                                lineNumber: 202,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-pixel",
                                        style: {
                                            fontSize: compact ? 6 : 7,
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
                                        lineNumber: 209,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-pixel",
                                        style: {
                                            fontSize: compact ? 5 : 6,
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
                                        lineNumber: 210,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/GameHUD.tsx",
                                lineNumber: 208,
                                columnNumber: 13
                            }, this)
                        ]
                    }, `${toast.id}-${i}`, true, {
                        fileName: "[project]/components/GameHUD.tsx",
                        lineNumber: 197,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 195,
                columnNumber: 7
            }, this),
            !compact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KeyboardHint, {}, void 0, false, {
                fileName: "[project]/components/GameHUD.tsx",
                lineNumber: 217,
                columnNumber: 20
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/GameHUD.tsx",
        lineNumber: 155,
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
        className: "font-pixel absolute left-1/2 hidden -translate-x-1/2 transform md:block",
        style: {
            bottom: 16,
            fontSize: 7,
            color: '#87CEEB',
            background: 'rgba(0,0,0,0.65)',
            border: '1px solid #374151',
            whiteSpace: 'nowrap',
            padding: '4px 12px'
        },
        children: "WASD / ← → Gerak   SPACE Loncat   KLIK KIRI Serang"
    }, void 0, false, {
        fileName: "[project]/components/GameHUD.tsx",
        lineNumber: 230,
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
"[project]/components/PixelButton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PixelButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * components/PixelButton.tsx
 * Tombol pixel memakai aset UI kit (/ui/elements/btn_<warna>_normal|pressed.png, 96x24 px seni)
 * dengan fallback CSS bila gambar tidak ditemukan.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const FALLBACK = {
    green: {
        bg: '#4caf50',
        border: '#173a1c',
        text: '#ffffff'
    },
    red: {
        bg: '#e53935',
        border: '#4a1010',
        text: '#ffffff'
    },
    blue: {
        bg: '#2b9be0',
        border: '#0f2f4f',
        text: '#ffffff'
    },
    gold: {
        bg: '#ffc107',
        border: '#5a3b00',
        text: '#3a2a00'
    }
};
function PixelButton({ label, onClick, color = 'green', scale = 2, artWidth = 96, disabled = false, className = '' }) {
    _s();
    const [pressed, setPressed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const w = artWidth * scale;
    const h = 24 * scale;
    const fb = FALLBACK[color];
    const src = `/ui/elements/btn_${color}_${pressed ? 'pressed' : 'normal'}.png`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        disabled: disabled,
        onClick: onClick,
        onMouseDown: ()=>setPressed(true),
        onMouseUp: ()=>setPressed(false),
        onMouseLeave: ()=>setPressed(false),
        onTouchStart: ()=>setPressed(true),
        onTouchEnd: ()=>setPressed(false),
        "aria-label": label,
        className: `relative select-none ${disabled ? 'opacity-50' : 'cursor-pointer'} ${className}`,
        style: {
            width: w,
            height: h,
            padding: 0,
            border: 0,
            background: 'transparent',
            imageRendering: 'pixelated'
        },
        children: [
            !failed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: src,
                alt: "",
                draggable: false,
                onError: ()=>setFailed(true),
                style: {
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    imageRendering: 'pixelated'
                }
            }, void 0, false, {
                fileName: "[project]/components/PixelButton.tsx",
                lineNumber: 62,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                style: {
                    position: 'absolute',
                    inset: 0,
                    background: fb.bg,
                    border: `3px solid ${fb.border}`,
                    boxShadow: pressed ? 'none' : `0 4px 0 ${fb.border}`,
                    transform: pressed ? 'translateY(3px)' : 'none'
                }
            }, void 0, false, {
                fileName: "[project]/components/PixelButton.tsx",
                lineNumber: 70,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "font-pixel absolute inset-0 flex items-center justify-center",
                style: {
                    fontSize: Math.round(4 * scale),
                    color: FALLBACK[color].text,
                    textShadow: color === 'gold' ? 'none' : '0 2px 0 rgba(0,0,0,0.45)',
                    transform: pressed ? 'translateY(2px)' : 'none',
                    paddingBottom: Math.round(2 * scale),
                    whiteSpace: 'nowrap'
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/components/PixelButton.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/PixelButton.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
_s(PixelButton, "HnN4jnH++LK1pVfN2GCLZZhZdCo=");
_c = PixelButton;
var _c;
__turbopack_context__.k.register(_c, "PixelButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/QuestionPopup.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>QuestionPopup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * components/QuestionPopup.tsx
 * Popup soal pilihan ganda berbasis kartu.
 *
 * Tahap (stage):
 *   reveal   -> semua kartu terbuka (opsi terlihat) + hitung mundur
 *   closing  -> kartu membalik tertutup
 *   shuffle  -> kartu diacak (posisi saling bertukar dengan animasi)
 *   pick     -> pemain memilih satu kartu (klik / tombol 1-4), ada batas waktu
 *   feedback -> kartu pilihan terbuka (benar/salah), lalu onAnswered() dipanggil
 *
 * Aset (opsional, ada fallback CSS): /ui/elements/card_back_44x60.png, card_front_44x60_{A-D}.png
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$assetPath$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/assetPath.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
const REVEAL_MS = 5000;
const CLOSE_MS = 700;
const SWAP_COUNT = 7;
const SWAP_MS = 320;
const PICK_MS = 15000;
const FEEDBACK_MS = 1600;
const ART_W = 44;
const ART_H = 60;
const LETTERS = [
    'A',
    'B',
    'C',
    'D'
];
// ── GAMBAR DENGAN FALLBACK ────────────────────────────────────
function CardImg({ src, fallback }) {
    _s();
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    if (failed) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: fallback
    }, void 0, false, {
        fileName: "[project]/components/QuestionPopup.tsx",
        lineNumber: 47,
        columnNumber: 22
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: src,
        alt: "",
        draggable: false,
        onError: ()=>setFailed(true),
        style: {
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            imageRendering: 'pixelated'
        }
    }, void 0, false, {
        fileName: "[project]/components/QuestionPopup.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
_s(CardImg, "BFa/7w0IiJnSoWJxZHxuU4kOwF4=");
_c = CardImg;
function QuestionPopup({ monster, question, questionNo, questionTotal, hp, maxHp, onAnswered }) {
    _s1();
    const [stage, setStage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('reveal');
    const [order, setOrder] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        0,
        1,
        2,
        3
    ]); // order[slot] = id kartu
    const [faceUp, setFaceUp] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        true,
        true,
        true,
        true
    ]); // per id kartu
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [verdict, setVerdict] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [remaining, setRemaining] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(REVEAL_MS);
    const [vw, setVw] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1024);
    const [vh, setVh] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(768);
    const answered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const pickStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const doneTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const thumbUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$assetPath$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useResolvedAsset"])('monsters', monster.sheet);
    // ── UKURAN LAYAR ────────────────────────────────────────────
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QuestionPopup.useEffect": ()=>{
            const on = {
                "QuestionPopup.useEffect.on": ()=>{
                    setVw(window.innerWidth);
                    setVh(window.innerHeight);
                }
            }["QuestionPopup.useEffect.on"];
            on();
            window.addEventListener('resize', on);
            return ({
                "QuestionPopup.useEffect": ()=>window.removeEventListener('resize', on)
            })["QuestionPopup.useEffect"];
        }
    }["QuestionPopup.useEffect"], []);
    const wide = vw >= 640;
    // layar lebar & tinggi cukup: kartu 3x; landscape ponsel (pendek) atau portrait: kartu 2x
    const scale = wide && vh >= 560 ? 3 : 2;
    const cols = wide ? 4 : 2;
    const gap = scale === 3 ? 14 : 10;
    const cardW = ART_W * scale;
    const cardH = ART_H * scale;
    const rows = Math.ceil(4 / cols);
    const areaW = cols * cardW + (cols - 1) * gap;
    const areaH = rows * cardH + (rows - 1) * gap;
    const slotPos = (slot)=>({
            x: slot % cols * (cardW + gap),
            y: Math.floor(slot / cols) * (cardH + gap)
        });
    const slotOf = (cardId)=>order.indexOf(cardId);
    // ── JAWAB ───────────────────────────────────────────────────
    const finish = (cardId)=>{
        if (answered.current) return;
        answered.current = true;
        const correct = cardId === question.answerIndex;
        setSelected(cardId);
        setVerdict(cardId === null ? 'timeout' : correct ? 'correct' : 'wrong');
        setStage('feedback');
        // buka kartu pilihan + kartu yang benar
        setFaceUp([
            0,
            1,
            2,
            3
        ].map((id)=>id === cardId || id === question.answerIndex));
        const ms = performance.now() - pickStart.current;
        doneTimer.current = window.setTimeout(()=>onAnswered(correct, ms), FEEDBACK_MS);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QuestionPopup.useEffect": ()=>({
                "QuestionPopup.useEffect": ()=>{
                    if (doneTimer.current) window.clearTimeout(doneTimer.current);
                }
            })["QuestionPopup.useEffect"]
    }["QuestionPopup.useEffect"], []);
    // ── MESIN TAHAP ─────────────────────────────────────────────
    // hitung mundur (reveal & pick)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QuestionPopup.useEffect": ()=>{
            if (stage !== 'reveal' && stage !== 'pick') return;
            const total = stage === 'reveal' ? REVEAL_MS : PICK_MS;
            const start = performance.now();
            setRemaining(total);
            const id = window.setInterval({
                "QuestionPopup.useEffect.id": ()=>{
                    const left = total - (performance.now() - start);
                    setRemaining(Math.max(0, left));
                    if (left <= 0) {
                        window.clearInterval(id);
                        if (stage === 'reveal') {
                            setFaceUp([
                                false,
                                false,
                                false,
                                false
                            ]);
                            setStage('closing');
                        } else {
                            finish(null); // waktu habis dihitung salah
                        }
                    }
                }
            }["QuestionPopup.useEffect.id"], 100);
            return ({
                "QuestionPopup.useEffect": ()=>window.clearInterval(id)
            })["QuestionPopup.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["QuestionPopup.useEffect"], [
        stage
    ]);
    // closing -> shuffle
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QuestionPopup.useEffect": ()=>{
            if (stage !== 'closing') return;
            const t = window.setTimeout({
                "QuestionPopup.useEffect.t": ()=>setStage('shuffle')
            }["QuestionPopup.useEffect.t"], CLOSE_MS);
            return ({
                "QuestionPopup.useEffect": ()=>window.clearTimeout(t)
            })["QuestionPopup.useEffect"];
        }
    }["QuestionPopup.useEffect"], [
        stage
    ]);
    // shuffle -> pick
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QuestionPopup.useEffect": ()=>{
            if (stage !== 'shuffle') return;
            let n = 0;
            let after;
            const id = window.setInterval({
                "QuestionPopup.useEffect.id": ()=>{
                    n += 1;
                    setOrder({
                        "QuestionPopup.useEffect.id": (o)=>{
                            const a = [
                                ...o
                            ];
                            const i = Math.floor(Math.random() * 4);
                            let j = Math.floor(Math.random() * 4);
                            while(j === i)j = Math.floor(Math.random() * 4);
                            [a[i], a[j]] = [
                                a[j],
                                a[i]
                            ];
                            return a;
                        }
                    }["QuestionPopup.useEffect.id"]);
                    if (n >= SWAP_COUNT) {
                        window.clearInterval(id);
                        after = window.setTimeout({
                            "QuestionPopup.useEffect.id": ()=>{
                                pickStart.current = performance.now();
                                setStage('pick');
                            }
                        }["QuestionPopup.useEffect.id"], SWAP_MS + 80);
                    }
                }
            }["QuestionPopup.useEffect.id"], SWAP_MS);
            return ({
                "QuestionPopup.useEffect": ()=>{
                    window.clearInterval(id);
                    if (after) window.clearTimeout(after);
                }
            })["QuestionPopup.useEffect"];
        }
    }["QuestionPopup.useEffect"], [
        stage
    ]);
    // tombol 1-4 = kartu pada slot ke-1..4
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QuestionPopup.useEffect": ()=>{
            if (stage !== 'pick') return;
            const onKey = {
                "QuestionPopup.useEffect.onKey": (e)=>{
                    const n = Number(e.key);
                    if (n >= 1 && n <= 4) finish(order[n - 1]);
                }
            }["QuestionPopup.useEffect.onKey"];
            window.addEventListener('keydown', onKey);
            return ({
                "QuestionPopup.useEffect": ()=>window.removeEventListener('keydown', onKey)
            })["QuestionPopup.useEffect"];
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["QuestionPopup.useEffect"], [
        stage,
        order
    ]);
    // ── TAMPILAN ────────────────────────────────────────────────
    const total = stage === 'reveal' ? REVEAL_MS : PICK_MS;
    const pct = stage === 'reveal' || stage === 'pick' ? remaining / total * 100 : stage === 'feedback' ? 0 : 100;
    const barColor = pct > 50 ? '#4caf50' : pct > 25 ? '#ffc107' : '#e53935';
    const secs = Math.ceil(remaining / 1000);
    const status = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "QuestionPopup.useMemo[status]": ()=>{
            switch(stage){
                case 'reveal':
                    return `HAFALKAN OPSI! ${secs}`;
                case 'closing':
                    return 'KARTU DITUTUP...';
                case 'shuffle':
                    return 'KARTU DIACAK!';
                case 'pick':
                    return `PILIH JAWABANMU (1-4)  ${secs}`;
                default:
                    return verdict === 'correct' ? 'BENAR!' : verdict === 'timeout' ? 'WAKTU HABIS!' : 'SALAH!';
            }
        }
    }["QuestionPopup.useMemo[status]"], [
        stage,
        secs,
        verdict
    ]);
    const statusColor = stage === 'feedback' ? verdict === 'correct' ? '#8cf060' : '#ff5c7a' : '#f48fb1';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto sm:items-center",
        style: {
            background: 'rgba(0,0,0,0.78)',
            padding: 12
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-label": `Soal ${questionNo} dari ${questionTotal}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full",
            style: {
                maxWidth: Math.min(Math.max(areaW + 48, 340), Math.max(280, vw - 24)),
                margin: '0 auto',
                background: '#2d3550',
                border: '4px solid #ffd600',
                boxShadow: '6px 6px 0 #141a2e',
                padding: 14
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3",
                    style: {
                        marginBottom: 12
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "aria-hidden": true,
                            style: {
                                width: 48,
                                height: 48,
                                flexShrink: 0,
                                imageRendering: 'pixelated',
                                ...thumbUrl ? {
                                    backgroundImage: `url(${thumbUrl})`,
                                    backgroundSize: '900% 100%',
                                    backgroundPosition: '0 0',
                                    backgroundRepeat: 'no-repeat'
                                } : {
                                    backgroundColor: '#46527f'
                                }
                            },
                            children: thumbUrl === null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontSize: 28
                                },
                                children: "👾"
                            }, void 0, false, {
                                fileName: "[project]/components/QuestionPopup.tsx",
                                lineNumber: 241,
                                columnNumber: 35
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/QuestionPopup.tsx",
                            lineNumber: 232,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-w-0 flex-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-pixel",
                                    style: {
                                        fontSize: 10,
                                        color: '#ffd600'
                                    },
                                    children: monster.name.toUpperCase()
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionPopup.tsx",
                                    lineNumber: 244,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-pixel",
                                    style: {
                                        fontSize: 8,
                                        color: '#98fb98',
                                        marginTop: 4
                                    },
                                    children: [
                                        "SOAL ",
                                        questionNo,
                                        "/",
                                        questionTotal
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/QuestionPopup.tsx",
                                    lineNumber: 245,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/QuestionPopup.tsx",
                            lineNumber: 243,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-pixel",
                            style: {
                                fontSize: 12,
                                color: '#ff5c7a',
                                whiteSpace: 'nowrap'
                            },
                            "aria-label": `Darah ${hp} dari ${maxHp}`,
                            children: [
                                '♥'.repeat(hp),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: '#4a4f6a'
                                    },
                                    children: '♥'.repeat(Math.max(0, maxHp - hp))
                                }, void 0, false, {
                                    fileName: "[project]/components/QuestionPopup.tsx",
                                    lineNumber: 251,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/QuestionPopup.tsx",
                            lineNumber: 249,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/QuestionPopup.tsx",
                    lineNumber: 231,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        background: '#141a2e',
                        border: '2px solid #46527f',
                        padding: 12,
                        minHeight: 64
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-pixel",
                        style: {
                            fontSize: scale >= 3 ? 11 : 9,
                            color: '#fff',
                            lineHeight: 1.9
                        },
                        children: question.text
                    }, void 0, false, {
                        fileName: "[project]/components/QuestionPopup.tsx",
                        lineNumber: 257,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/QuestionPopup.tsx",
                    lineNumber: 256,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "font-pixel text-center",
                    style: {
                        fontSize: 9,
                        color: statusColor,
                        marginTop: 12
                    },
                    "aria-live": "polite",
                    children: status
                }, void 0, false, {
                    fileName: "[project]/components/QuestionPopup.tsx",
                    lineNumber: 263,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        margin: '8px auto 16px',
                        width: areaW,
                        maxWidth: '100%',
                        height: 8,
                        background: '#0a0d18',
                        border: '2px solid #46527f'
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            width: `${pct}%`,
                            height: '100%',
                            background: barColor,
                            transition: 'width 100ms linear'
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/QuestionPopup.tsx",
                        lineNumber: 267,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/QuestionPopup.tsx",
                    lineNumber: 266,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative",
                    style: {
                        margin: '0 auto',
                        width: areaW,
                        height: areaH,
                        maxWidth: '100%'
                    },
                    children: [
                        0,
                        1,
                        2,
                        3
                    ].map((id)=>{
                        const pos = slotPos(slotOf(id));
                        const isSel = selected === id;
                        const isAns = id === question.answerIndex;
                        const showVerdict = stage === 'feedback' && faceUp[id];
                        const tint = showVerdict ? isAns ? 'rgba(76,175,80,0.45)' : isSel ? 'rgba(229,57,53,0.5)' : '' : '';
                        const glow = showVerdict ? isAns ? '0 0 0 3px #8cf060' : isSel ? '0 0 0 3px #ff5c7a' : 'none' : 'none';
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            disabled: stage !== 'pick',
                            onClick: ()=>finish(id),
                            "aria-label": stage === 'reveal' || faceUp[id] ? `Kartu ${LETTERS[id]}: ${question.options[id]}` : 'Kartu tertutup',
                            className: "absolute p-0",
                            style: {
                                width: cardW,
                                height: cardH,
                                left: 0,
                                top: 0,
                                border: 0,
                                background: 'transparent',
                                transform: `translate(${pos.x}px, ${pos.y}px)`,
                                transition: `transform ${SWAP_MS - 20}ms ease-in-out`,
                                perspective: 700,
                                cursor: stage === 'pick' ? 'pointer' : 'default',
                                boxShadow: glow,
                                zIndex: isSel ? 2 : 1
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    position: 'relative',
                                    width: '100%',
                                    height: '100%',
                                    transformStyle: 'preserve-3d',
                                    transition: 'transform 500ms',
                                    transform: faceUp[id] ? 'rotateY(0deg)' : 'rotateY(180deg)'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            position: 'absolute',
                                            inset: 0,
                                            backfaceVisibility: 'hidden'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CardImg, {
                                                src: `/ui/elements/card_front_44x60_${LETTERS[id]}.png`,
                                                fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        position: 'absolute',
                                                        inset: 0,
                                                        background: '#fff3d6',
                                                        border: '4px solid #ffd600'
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-pixel",
                                                        style: {
                                                            position: 'absolute',
                                                            left: 6,
                                                            top: 6,
                                                            fontSize: 10,
                                                            color: '#2d3550'
                                                        },
                                                        children: LETTERS[id]
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/QuestionPopup.tsx",
                                                        lineNumber: 309,
                                                        columnNumber: 27
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionPopup.tsx",
                                                    lineNumber: 308,
                                                    columnNumber: 25
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionPopup.tsx",
                                                lineNumber: 305,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "font-pixel absolute flex items-center justify-center text-center",
                                                style: {
                                                    left: 5 * scale,
                                                    top: 22 * scale,
                                                    width: (ART_W - 10) * scale,
                                                    height: 32 * scale,
                                                    fontSize: scale >= 3 ? 9 : 6,
                                                    lineHeight: 1.5,
                                                    color: '#3a2a00',
                                                    wordBreak: 'break-word',
                                                    overflow: 'hidden'
                                                },
                                                children: question.options[id]
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionPopup.tsx",
                                                lineNumber: 315,
                                                columnNumber: 21
                                            }, this),
                                            tint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    position: 'absolute',
                                                    inset: 0,
                                                    background: tint
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionPopup.tsx",
                                                lineNumber: 324,
                                                columnNumber: 30
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/QuestionPopup.tsx",
                                        lineNumber: 304,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            position: 'absolute',
                                            inset: 0,
                                            backfaceVisibility: 'hidden',
                                            transform: 'rotateY(180deg)'
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CardImg, {
                                            src: "/ui/elements/card_back_44x60.png",
                                            fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    position: 'absolute',
                                                    inset: 0,
                                                    background: '#5b3fa0',
                                                    border: '4px solid #ffd600'
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    style: {
                                                        position: 'absolute',
                                                        inset: 0,
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontSize: 28
                                                    },
                                                    children: "💎"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionPopup.tsx",
                                                    lineNumber: 332,
                                                    columnNumber: 27
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionPopup.tsx",
                                                lineNumber: 331,
                                                columnNumber: 25
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionPopup.tsx",
                                            lineNumber: 328,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionPopup.tsx",
                                        lineNumber: 327,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/QuestionPopup.tsx",
                                lineNumber: 297,
                                columnNumber: 17
                            }, this)
                        }, id, false, {
                            fileName: "[project]/components/QuestionPopup.tsx",
                            lineNumber: 280,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/components/QuestionPopup.tsx",
                    lineNumber: 271,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/QuestionPopup.tsx",
            lineNumber: 219,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/QuestionPopup.tsx",
        lineNumber: 212,
        columnNumber: 5
    }, this);
}
_s1(QuestionPopup, "GLhnrza5SWLEb4UB3BaLa7qqrLM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$assetPath$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useResolvedAsset"]
    ];
});
_c1 = QuestionPopup;
var _c, _c1;
__turbopack_context__.k.register(_c, "CardImg");
__turbopack_context__.k.register(_c1, "QuestionPopup");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ResultPopup.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ResultPopup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * components/ResultPopup.tsx
 * Popup hasil / rekap poin game (Menang atau Kalah).
 * Menampilkan: status + indikator syarat menang, rekap poin berbobot, statistik, dan tombol aksi.
 * Murni presentasional - data dihitung oleh lib/gameState.ts (finalBreakdown).
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/gameData.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/PixelButton.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
const mmss = (s)=>`${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;
function useCountUp(target, ms = 900) {
    _s();
    const [v, setV] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useCountUp.useEffect": ()=>{
            const start = performance.now();
            let raf = 0;
            const tick = {
                "useCountUp.useEffect.tick": (t)=>{
                    const p = Math.min(1, (t - start) / ms);
                    setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
                    if (p < 1) raf = requestAnimationFrame(tick);
                }
            }["useCountUp.useEffect.tick"];
            raf = requestAnimationFrame(tick);
            return ({
                "useCountUp.useEffect": ()=>cancelAnimationFrame(raf)
            })["useCountUp.useEffect"];
        }
    }["useCountUp.useEffect"], [
        target,
        ms
    ]);
    return v;
}
_s(useCountUp, "dQPPPz8j9S+d2miNCAw/i+MhJ60=");
function Check({ ok, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "flex items-center gap-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": true,
                className: "font-pixel flex items-center justify-center",
                style: {
                    width: 16,
                    height: 16,
                    fontSize: 10,
                    background: ok ? '#2e7d32' : '#a52422',
                    color: '#fff',
                    border: '2px solid #141a2e',
                    flexShrink: 0
                },
                children: ok ? '✓' : '✕'
            }, void 0, false, {
                fileName: "[project]/components/ResultPopup.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "font-pixel",
                style: {
                    fontSize: 8,
                    color: ok ? '#8cf060' : '#ff9a90',
                    lineHeight: 1.6
                },
                children: children
            }, void 0, false, {
                fileName: "[project]/components/ResultPopup.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ResultPopup.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
_c = Check;
function Row({ label, value, dim = false, strong = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-baseline justify-between gap-3",
        style: {
            opacity: dim ? 0.45 : 1
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "font-pixel",
                style: {
                    fontSize: 8,
                    color: strong ? '#ffd600' : '#cbd5e1',
                    lineHeight: 1.7
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/components/ResultPopup.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "font-pixel",
                style: {
                    fontSize: strong ? 12 : 9,
                    color: strong ? '#ffd600' : '#fff'
                },
                children: value
            }, void 0, false, {
                fileName: "[project]/components/ResultPopup.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ResultPopup.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
_c1 = Row;
function ResultPopup({ data, onRestart, onPickCharacter, onHome }) {
    _s1();
    const win = data.status === 'win';
    const [narrow, setNarrow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ResultPopup.useEffect": ()=>{
            const on = {
                "ResultPopup.useEffect.on": ()=>setNarrow(window.innerWidth < 480)
            }["ResultPopup.useEffect.on"];
            on();
            window.addEventListener('resize', on);
            return ({
                "ResultPopup.useEffect": ()=>window.removeEventListener('resize', on)
            })["ResultPopup.useEffect"];
        }
    }["ResultPopup.useEffect"], []);
    const btnScale = narrow ? 1.75 : 2;
    const b = data.breakdown;
    const total = useCountUp(b.total);
    const accent = win ? '#ffd600' : '#e53935';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto sm:items-center",
        style: {
            background: 'rgba(0,0,0,0.8)',
            padding: 12
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-label": win ? 'Hasil: Menang' : 'Hasil: Kalah',
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                width: '100%',
                maxWidth: 560,
                margin: '0 auto',
                background: '#2d3550',
                border: `4px solid ${accent}`,
                boxShadow: '6px 6px 0 #141a2e'
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "font-pixel text-center",
                    style: {
                        background: win ? 'linear-gradient(#fff176,#ffc107)' : 'linear-gradient(#ff8a80,#e53935)',
                        color: win ? '#3a2a00' : '#fff',
                        padding: '10px 8px',
                        fontSize: 14,
                        borderBottom: '4px solid #141a2e'
                    },
                    children: win ? '★ MENANG! ★' : 'KALAH - DARAH HABIS'
                }, void 0, false, {
                    fileName: "[project]/components/ResultPopup.tsx",
                    lineNumber: 103,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid gap-4 sm:grid-cols-2",
                    style: {
                        padding: 16
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        background: '#141a2e',
                                        border: '2px solid #46527f',
                                        padding: 10
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-pixel",
                                            style: {
                                                fontSize: 8,
                                                color: '#87ceeb',
                                                marginBottom: 8
                                            },
                                            children: "SYARAT MENANG"
                                        }, void 0, false, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 117,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "flex flex-col gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Check, {
                                                    ok: data.conditions.allMonsters,
                                                    children: [
                                                        "Semua monster dikalahkan (",
                                                        data.monstersDefeated,
                                                        "/",
                                                        data.totalMonsters,
                                                        ")"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ResultPopup.tsx",
                                                    lineNumber: 119,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Check, {
                                                    ok: data.conditions.allFragments,
                                                    children: [
                                                        "Semua serpihan memori terambil (",
                                                        data.fragments,
                                                        "/",
                                                        data.totalFragments,
                                                        ")"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/ResultPopup.tsx",
                                                    lineNumber: 122,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 118,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ResultPopup.tsx",
                                    lineNumber: 116,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        background: '#141a2e',
                                        border: '2px solid #46527f',
                                        padding: 10
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-pixel",
                                            style: {
                                                fontSize: 8,
                                                color: '#87ceeb',
                                                marginBottom: 8
                                            },
                                            children: "STATISTIK"
                                        }, void 0, false, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 129,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col gap-1.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                                    label: "Monster kalah",
                                                    value: `${data.monstersDefeated}/${data.totalMonsters}`
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ResultPopup.tsx",
                                                    lineNumber: 131,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                                    label: "Serpihan memori",
                                                    value: `${data.fragments}/${data.totalFragments}`
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ResultPopup.tsx",
                                                    lineNumber: 132,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                                    label: "Sisa darah",
                                                    value: `${data.hp}/${data.maxHp}`
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ResultPopup.tsx",
                                                    lineNumber: 133,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                                    label: "Waktu bermain",
                                                    value: mmss(data.timeSec)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ResultPopup.tsx",
                                                    lineNumber: 134,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                                    label: "Jawaban salah",
                                                    value: `${data.mistakes}`
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ResultPopup.tsx",
                                                    lineNumber: 135,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 130,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ResultPopup.tsx",
                                    lineNumber: 128,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ResultPopup.tsx",
                            lineNumber: 115,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                background: '#141a2e',
                                border: '2px solid #46527f',
                                padding: 10
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-pixel",
                                    style: {
                                        fontSize: 8,
                                        color: '#87ceeb',
                                        marginBottom: 8
                                    },
                                    children: "REKAP POIN"
                                }, void 0, false, {
                                    fileName: "[project]/components/ResultPopup.tsx",
                                    lineNumber: 142,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-1.5",
                                    children: [
                                        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"].map((m, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                                label: `${i === 2 ? 'Boss' : `Monster ${m.id}`}: ${m.name}`,
                                                value: `+${b.monsters[i] ?? 0}`,
                                                dim: !(b.monsters[i] > 0)
                                            }, m.id, false, {
                                                fileName: "[project]/components/ResultPopup.tsx",
                                                lineNumber: 145,
                                                columnNumber: 17
                                            }, this)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                            label: "Bonus ketepatan & kecepatan",
                                            value: `+${b.questionBonus}`,
                                            dim: b.questionBonus === 0
                                        }, void 0, false, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 147,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                            label: "Serpihan memori",
                                            value: `+${b.fragments}`,
                                            dim: b.fragments === 0
                                        }, void 0, false, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 148,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                            label: "Bonus sisa darah",
                                            value: `+${b.hpBonus}`,
                                            dim: !win
                                        }, void 0, false, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 149,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                            label: "Bonus waktu",
                                            value: `+${b.timeBonus}`,
                                            dim: !win
                                        }, void 0, false, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 150,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ResultPopup.tsx",
                                    lineNumber: 143,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        borderTop: '2px dashed #46527f',
                                        marginTop: 10,
                                        paddingTop: 10
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                        label: "TOTAL POIN",
                                        value: total.toString().padStart(4, '0'),
                                        strong: true
                                    }, void 0, false, {
                                        fileName: "[project]/components/ResultPopup.tsx",
                                        lineNumber: 153,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/ResultPopup.tsx",
                                    lineNumber: 152,
                                    columnNumber: 13
                                }, this),
                                !win && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-pixel",
                                    style: {
                                        fontSize: 7,
                                        color: '#94a3b8',
                                        lineHeight: 1.8,
                                        marginTop: 12
                                    },
                                    children: "Bonus darah & waktu hanya diberikan saat menang."
                                }, void 0, false, {
                                    fileName: "[project]/components/ResultPopup.tsx",
                                    lineNumber: 156,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ResultPopup.tsx",
                            lineNumber: 141,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ResultPopup.tsx",
                    lineNumber: 113,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-center justify-center gap-3",
                    style: {
                        padding: '0 16px 16px'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            label: "MAIN LAGI",
                            color: "green",
                            onClick: onRestart,
                            scale: btnScale
                        }, void 0, false, {
                            fileName: "[project]/components/ResultPopup.tsx",
                            lineNumber: 165,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            label: "PILIH KARAKTER",
                            color: "blue",
                            onClick: onPickCharacter,
                            scale: btnScale
                        }, void 0, false, {
                            fileName: "[project]/components/ResultPopup.tsx",
                            lineNumber: 166,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            label: "KE AWAL",
                            color: "red",
                            onClick: onHome,
                            scale: btnScale
                        }, void 0, false, {
                            fileName: "[project]/components/ResultPopup.tsx",
                            lineNumber: 167,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ResultPopup.tsx",
                    lineNumber: 164,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ResultPopup.tsx",
            lineNumber: 101,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ResultPopup.tsx",
        lineNumber: 94,
        columnNumber: 5
    }, this);
}
_s1(ResultPopup, "3oTQorG51WlODGWFL5U/f+h6q60=", false, function() {
    return [
        useCountUp
    ];
});
_c2 = ResultPopup;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Check");
__turbopack_context__.k.register(_c1, "Row");
__turbopack_context__.k.register(_c2, "ResultPopup");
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
"[project]/components/TouchControls.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TouchControls
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * components/TouchControls.tsx
 * D-pad + tombol aksi (SERANG & LONCAT) untuk layar sentuh. RESPONSIF:
 *  - ukuran tombol menyesuaikan lebar layar (tidak terpotong di ponsel kecil)
 *  - diposisikan `absolute` di dasar area game (di panel kontrol bawah saat portrait, melayang di atas kanvas saat landscape)
 *  - `active={false}` -> disembunyikan & semua gerak dihentikan (saat popup soal / jeda / hasil)
 * Event window: game_left, game_right, game_stop_h, game_jump, game_attack (didengarkan lib/kaboomGame.ts).
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/gameData.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
function dispatch(name) {
    if ("TURBOPACK compile-time truthy", 1) {
        window.dispatchEvent(new Event(name));
    }
}
function PixelPadButton({ normalSrc, pressedSrc, fallbackLabel, ariaLabel, size, disabled = false, onPressStart, onPressEnd }) {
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
            width: size,
            height: size,
            imageRendering: 'pixelated',
            touchAction: 'none',
            padding: 0,
            border: 0,
            background: 'transparent'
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
            lineNumber: 77,
            columnNumber: 9
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "font-pixel flex h-full w-full items-center justify-center border-2 border-white/70 bg-slate-900/80 text-xs text-white",
            children: fallbackLabel
        }, void 0, false, {
            fileName: "[project]/components/TouchControls.tsx",
            lineNumber: 85,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/TouchControls.tsx",
        lineNumber: 61,
        columnNumber: 5
    }, this);
}
_s(PixelPadButton, "a6s4tB9jotOVIVniCta6OFgGEWg=");
_c = PixelPadButton;
function TouchControls({ forceShow = false, active = true }) {
    _s1();
    const leftRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const rightRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [jumpPressed, setJumpPressed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [jumpBtnFailed, setJumpBtnFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [atkPressed, setAtkPressed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [atkBtnFailed, setAtkBtnFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [vw, setVw] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(390);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TouchControls.useEffect": ()=>{
            const on = {
                "TouchControls.useEffect.on": ()=>setVw(window.innerWidth)
            }["TouchControls.useEffect.on"];
            on();
            window.addEventListener('resize', on);
            return ({
                "TouchControls.useEffect": ()=>window.removeEventListener('resize', on)
            })["TouchControls.useEffect"];
        }
    }["TouchControls.useEffect"], []);
    // ukuran tombol: 44 px (ponsel kecil) .. 60 px (tablet); lebar total selalu muat di layar
    const btn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["touchBtnSize"])(vw);
    const atk = btn + 8;
    const jumpW = Math.round(btn * 1.5);
    const showControls = forceShow || vw < 768;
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
    // Saat tidak aktif: hentikan loop gerak agar karakter tidak "terus berjalan" setelah popup ditutup
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TouchControls.useEffect": ()=>{
            if (!active) {
                leftRef.current = false;
                rightRef.current = false;
                setJumpPressed(false);
                setAtkPressed(false);
                dispatch('game_stop_h');
            }
        }
    }["TouchControls.useEffect"], [
        active
    ]);
    if (!showControls) return null;
    const jumpBtnSrc = jumpPressed ? '/ui/elements/btn_green_pressed.png' : '/ui/elements/btn_green_normal.png';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pointer-events-none absolute right-0 bottom-0 left-0 z-50 flex items-end justify-between",
        style: {
            padding: '8px 10px calc(12px + env(safe-area-inset-bottom, 0px))',
            background: 'linear-gradient(transparent, rgba(0,0,0,0.35))',
            visibility: active ? 'visible' : 'hidden'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-auto flex items-center",
                style: {
                    gap: 4
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelPadButton, {
                        normalSrc: "/ui/elements/dpad_left_normal.png",
                        pressedSrc: "/ui/elements/dpad_left_pressed.png",
                        fallbackLabel: "◀",
                        ariaLabel: "Move Left",
                        size: btn,
                        onPressStart: startLeft,
                        onPressEnd: stopLeft
                    }, void 0, false, {
                        fileName: "[project]/components/TouchControls.tsx",
                        lineNumber: 193,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col",
                        style: {
                            gap: 4
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelPadButton, {
                                normalSrc: "/ui/elements/dpad_up_normal.png",
                                pressedSrc: "/ui/elements/dpad_up_pressed.png",
                                fallbackLabel: "▲",
                                ariaLabel: "Jump",
                                size: btn,
                                onPressStart: ()=>dispatch('game_jump')
                            }, void 0, false, {
                                fileName: "[project]/components/TouchControls.tsx",
                                lineNumber: 203,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelPadButton, {
                                normalSrc: "/ui/elements/dpad_down_normal.png",
                                pressedSrc: "/ui/elements/dpad_down_pressed.png",
                                fallbackLabel: "▼",
                                ariaLabel: "Down (unused)",
                                size: btn,
                                disabled: true
                            }, void 0, false, {
                                fileName: "[project]/components/TouchControls.tsx",
                                lineNumber: 211,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/TouchControls.tsx",
                        lineNumber: 202,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelPadButton, {
                        normalSrc: "/ui/elements/dpad_right_normal.png",
                        pressedSrc: "/ui/elements/dpad_right_pressed.png",
                        fallbackLabel: "▶",
                        ariaLabel: "Move Right",
                        size: btn,
                        onPressStart: startRight,
                        onPressEnd: stopRight
                    }, void 0, false, {
                        fileName: "[project]/components/TouchControls.tsx",
                        lineNumber: 220,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/TouchControls.tsx",
                lineNumber: 192,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-auto flex items-end",
                style: {
                    gap: 10
                },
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
                        className: "relative flex cursor-pointer items-center justify-center select-none",
                        style: {
                            width: atk,
                            height: atk,
                            padding: 0,
                            border: 0,
                            background: 'transparent',
                            touchAction: 'none',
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
                            lineNumber: 257,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-pixel flex h-full w-full items-center justify-center border-2 border-red-200 bg-red-600/90 text-[10px] text-white",
                            children: "⚔"
                        }, void 0, false, {
                            fileName: "[project]/components/TouchControls.tsx",
                            lineNumber: 265,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/TouchControls.tsx",
                        lineNumber: 233,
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
                        className: "relative flex cursor-pointer items-center justify-center select-none active:scale-95",
                        style: {
                            width: jumpW,
                            height: atk,
                            padding: 0,
                            border: 0,
                            background: 'transparent',
                            touchAction: 'none',
                            imageRendering: 'pixelated'
                        },
                        children: [
                            !jumpBtnFailed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: jumpBtnSrc,
                                alt: "Jump",
                                onError: ()=>setJumpBtnFailed(true),
                                draggable: false,
                                className: "h-full w-full object-fill [image-rendering:pixelated]"
                            }, void 0, false, {
                                fileName: "[project]/components/TouchControls.tsx",
                                lineNumber: 282,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-pixel flex h-full w-full items-center justify-center border-2 border-emerald-200 bg-emerald-600/90 text-[10px] text-white",
                                children: "JUMP"
                            }, void 0, false, {
                                fileName: "[project]/components/TouchControls.tsx",
                                lineNumber: 290,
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
                                lineNumber: 292,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/TouchControls.tsx",
                        lineNumber: 269,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/TouchControls.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/TouchControls.tsx",
        lineNumber: 183,
        columnNumber: 5
    }, this);
}
_s1(TouchControls, "220WcutPtgMPi0QbvpdqPRsUDbk=");
_c1 = TouchControls;
var _c, _c1;
__turbopack_context__.k.register(_c, "PixelPadButton");
__turbopack_context__.k.register(_c1, "TouchControls");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/assetPath.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BLANK_PNG",
    ()=>BLANK_PNG,
    "resolveAsset",
    ()=>resolveAsset,
    "useResolvedAsset",
    ()=>useResolvedAsset
]);
/**
 * lib/assetPath.ts
 * Pencari lokasi aset di folder /public (dipakai Kaboom & komponen React).
 *
 * Urutan pencarian untuk tiap file:
 *   1. KNOWN_LOCATIONS  -> folder yang sudah diketahui untuk file tertentu (mis. fx_slash_sheet.png di /elements/ui)
 *   2. folder khusus jenis aset: /sprites/<jenis>, /tilesets/<jenis>, /elements/<jenis>, ...
 *   3. folder umum tambahan (EXTRA_DIRS): /elements/ui, /elements, /ui/elements, /sprites, /tilesets, ...
 * Hasil di-cache agar tidak melakukan HEAD request berulang.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
const BLANK_PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
/** Lokasi pasti untuk file tertentu (dicoba lebih dulu sehingga tidak ada 404 beruntun). */ const KNOWN_LOCATIONS = {
    'fx_slash_sheet.png': [
        '/elements/ui'
    ],
    'btn_attack.png': [
        '/elements/ui',
        '/ui/elements'
    ]
};
/** Folder umum yang selalu dicoba di akhir untuk semua jenis aset. */ const EXTRA_DIRS = [
    '/elements/ui',
    '/elements/items',
    '/elements',
    '/ui/elements',
    '/ui/items',
    '/ui',
    '/sprites/ui',
    '/tilesets/ui',
    '/sprites',
    '/tilesets',
    '/assets',
    ''
];
function candidateDirs(kind) {
    let dirs;
    if (kind === 'ui') {
        dirs = [
            '/ui/elements',
            '/ui/popups',
            '/elements/ui',
            '/elements'
        ];
    } else {
        dirs = [
            `/sprites/${kind}`,
            `/tilesets/${kind}`,
            `/elements/${kind}`,
            `/assets/${kind}`,
            `/${kind}`
        ];
        if (kind === 'backgrounds') dirs.unshift('/tilesets/backgrounds', '/tilesets/scenes', '/sprites/scenes', '/scenes');
    }
    // gabungkan + hilangkan duplikat dengan urutan tetap
    return Array.from(new Set([
        ...dirs,
        ...EXTRA_DIRS
    ]));
}
async function exists(url) {
    try {
        const res = await fetch(url, {
            method: 'HEAD',
            cache: 'force-cache'
        });
        return res.ok && (res.headers.get('content-type') ?? '').startsWith('image');
    } catch  {
        return false;
    }
}
const cache = new Map();
function resolveAsset(kind, files) {
    const key = `${kind}:${files.join('|')}`;
    const hit = cache.get(key);
    if (hit) return hit;
    const p = (async ()=>{
        // 1) lokasi yang sudah diketahui
        for (const f of files){
            for (const dir of KNOWN_LOCATIONS[f] ?? []){
                const url = `${dir}/${f}`.replace(/\/{2,}/g, '/');
                if (await exists(url)) return url;
            }
        }
        // 2) + 3) folder jenis aset lalu folder umum
        const dirs = candidateDirs(kind);
        for (const dir of dirs){
            for (const f of files){
                const url = `${dir}/${f}`.replace(/\/{2,}/g, '/');
                if (await exists(url)) return url;
            }
        }
        console.warn(`[Memori] Aset tidak ditemukan: ${files.join(' | ')} (dicoba: ${dirs.join(', ')})`);
        return null;
    })();
    cache.set(key, p);
    return p;
}
function useResolvedAsset(kind, file) {
    _s();
    const [url, setUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(undefined);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useResolvedAsset.useEffect": ()=>{
            let alive = true;
            resolveAsset(kind, [
                file
            ]).then({
                "useResolvedAsset.useEffect": (u)=>alive && setUrl(u)
            }["useResolvedAsset.useEffect"]);
            return ({
                "useResolvedAsset.useEffect": ()=>{
                    alive = false;
                }
            })["useResolvedAsset.useEffect"];
        }
    }["useResolvedAsset.useEffect"], [
        kind,
        file
    ]);
    return url;
}
_s(useResolvedAsset, "KR4NR8zzTDfL0qm4ymOnZLp2gxQ=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/gameData.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * lib/gameData.ts
 * Struktur data soal, monster, dan sistem poin berbobot.
 * Ganti isi QUESTIONS sesuai materi Anda - jumlah soal per monster = panjang array `questions`.
 */ // ── EVENT WINDOW (React <-> Kaboom) ──────────────────────────
__turbopack_context__.s([
    "EVT",
    ()=>EVT,
    "FRAGMENT_SLOTS",
    ()=>FRAGMENT_SLOTS,
    "GAME_H",
    ()=>GAME_H,
    "GAME_VIEW_W",
    ()=>GAME_VIEW_W,
    "GAME_W",
    ()=>GAME_W,
    "MAX_HP",
    ()=>MAX_HP,
    "MIN_VIEW_W",
    ()=>MIN_VIEW_W,
    "MONSTERS",
    ()=>MONSTERS,
    "SCORING",
    ()=>SCORING,
    "TOTAL_QUESTIONS",
    ()=>TOTAL_QUESTIONS,
    "calcBreakdown",
    ()=>calcBreakdown,
    "shuffleArray",
    ()=>shuffleArray,
    "speedBonus",
    ()=>speedBonus,
    "touchBtnSize",
    ()=>touchBtnSize
]);
const EVT = {
    left: 'game_left',
    right: 'game_right',
    stopH: 'game_stop_h',
    jump: 'game_jump',
    attack: 'game_attack',
    setPaused: 'game_set_paused',
    battleAnswer: 'game_battle_answer',
    camera: 'game_camera',
    view: 'game_view'
};
const GAME_W = 480;
const GAME_H = 360;
const GAME_VIEW_W = 960;
const MIN_VIEW_W = 480;
const touchBtnSize = (vw)=>Math.max(44, Math.min(60, Math.floor(vw / 7)));
const MAX_HP = 5;
const FRAGMENT_SLOTS = 8;
const Q = (id, text, options, answerIndex)=>({
        id,
        text,
        options,
        answerIndex
    });
_c = Q;
const MONSTERS = [
    {
        id: 1,
        name: 'Semak Batu',
        sheet: 'monster_1_semak_batu_sheet.png',
        frameSize: 48,
        scale: 1.25,
        x: 860,
        weight: 200,
        questions: [
            Q('m1q1', 'Planet yang paling dekat dengan Matahari adalah...', [
                'Merkurius',
                'Venus',
                'Bumi',
                'Mars'
            ], 0)
        ]
    },
    {
        id: 2,
        name: 'Penjaga Lumut',
        sheet: 'monster_2_penjaga_lumut_sheet.png',
        frameSize: 64,
        scale: 1.5,
        x: 1760,
        weight: 400,
        questions: [
            Q('m2q1', 'Hasil dari 12 x 8 adalah...', [
                '86',
                '96',
                '108',
                '98'
            ], 1),
            Q('m2q2', 'Ibu kota negara Jepang adalah...', [
                'Osaka',
                'Kyoto',
                'Nagoya',
                'Tokyo'
            ], 3)
        ]
    },
    {
        id: 3,
        name: 'Raksasa Batu',
        sheet: 'monster_3_raksasa_batu_sheet.png',
        frameSize: 96,
        scale: 1.75,
        x: 2640,
        weight: 800,
        questions: [
            Q('m3q1', 'Hewan yang dijuluki "Raja Hutan" adalah...', [
                'Harimau',
                'Singa',
                'Gajah',
                'Beruang'
            ], 1),
            Q('m3q2', 'Proses tumbuhan membuat makanan dengan bantuan cahaya matahari disebut...', [
                'Respirasi',
                'Evaporasi',
                'Fotosintesis',
                'Transpirasi'
            ], 2),
            Q('m3q3', 'Bahasa yang membuat halaman web di browser menjadi interaktif adalah...', [
                'HTML',
                'CSS',
                'SQL',
                'JavaScript'
            ], 3)
        ]
    }
];
const TOTAL_QUESTIONS = MONSTERS.reduce(_c1 = (n, m)=>n + m.questions.length, 0); // 6
_c2 = TOTAL_QUESTIONS;
const SCORING = {
    firstTryBonus: 50,
    retryBonus: 20,
    speedBonusMax: 30,
    speedFastMs: 4000,
    speedSlowMs: 12000,
    hpBonusPerHeart: 100,
    timeBonusMax: 300
};
function speedBonus(ms) {
    if (ms <= SCORING.speedFastMs) return SCORING.speedBonusMax;
    if (ms >= SCORING.speedSlowMs) return 0;
    const t = (SCORING.speedSlowMs - ms) / (SCORING.speedSlowMs - SCORING.speedFastMs);
    return Math.round(SCORING.speedBonusMax * t);
}
function calcBreakdown(input) {
    const hpBonus = input.win ? input.hp * SCORING.hpBonusPerHeart : 0;
    const timeBonus = input.win ? Math.max(0, SCORING.timeBonusMax - input.elapsed) : 0;
    const monstersSum = input.monsterPoints.reduce((a, b)=>a + b, 0);
    return {
        monsters: input.monsterPoints,
        questionBonus: input.questionBonus,
        fragments: input.fragmentPoints,
        hpBonus,
        timeBonus,
        total: monstersSum + input.questionBonus + input.fragmentPoints + hpBonus + timeBonus
    };
}
function shuffleArray(arr) {
    const a = [
        ...arr
    ];
    for(let i = a.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [
            a[j],
            a[i]
        ];
    }
    return a;
}
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Q");
__turbopack_context__.k.register(_c1, "TOTAL_QUESTIONS$MONSTERS.reduce");
__turbopack_context__.k.register(_c2, "TOTAL_QUESTIONS");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/gameState.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * lib/gameState.ts
 * State machine murni (reducer) untuk alur game.
 *
 *   playing --(serangan kena monster)--> battle --(jawab)--+--> battle   (benar, masih ada soal)
 *      ^   |                                               +--> playing  (benar & monster kalah / salah)
 *      |   +--(ESC / tombol jeda)--> paused --(lanjut)--> playing
 *      +------------------------------ result <--(menang: semua monster & semua serpihan | HP habis)
 */ __turbopack_context__.s([
    "finalBreakdown",
    ()=>finalBreakdown,
    "fragmentPoints",
    ()=>fragmentPoints,
    "gameReducer",
    ()=>gameReducer,
    "initialState",
    ()=>initialState,
    "isWin",
    ()=>isWin,
    "liveScore",
    ()=>liveScore,
    "winConditions",
    ()=>winConditions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/gameData.ts [app-client] (ecmascript)");
;
const initialState = (totalFragments)=>({
        phase: 'playing',
        hp: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_HP"],
        collected: [],
        totalFragments,
        defeated: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"].map(()=>false),
        solved: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"].map(()=>0),
        curMistakes: 0,
        mistakes: 0,
        monsterPoints: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"].map(()=>0),
        questionBonus: 0,
        activeMonster: null,
        elapsed: 0,
        winPending: false,
        status: null,
        hint: null
    });
const fragmentPoints = (s)=>s.collected.reduce((n, f)=>n + (f.points ?? 100), 0);
const winConditions = (s)=>({
        allMonsters: s.defeated.every(Boolean),
        allFragments: s.totalFragments > 0 && s.collected.length >= s.totalFragments
    });
const isWin = (s)=>{
    const c = winConditions(s);
    return c.allMonsters && c.allFragments;
};
function liveScore(s) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calcBreakdown"])({
        monsterPoints: s.monsterPoints,
        questionBonus: s.questionBonus,
        fragmentPoints: fragmentPoints(s),
        hp: s.hp,
        elapsed: s.elapsed,
        win: false
    }).total;
}
function finalBreakdown(s, status) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calcBreakdown"])({
        monsterPoints: s.monsterPoints,
        questionBonus: s.questionBonus,
        fragmentPoints: fragmentPoints(s),
        hp: s.hp,
        elapsed: s.elapsed,
        win: status === 'win'
    });
}
function withWinCheck(s) {
    if (s.phase === 'result') return s;
    if (isWin(s)) return {
        ...s,
        winPending: true,
        hint: null
    };
    // semua monster kalah tapi serpihan belum lengkap -> beri petunjuk
    const c = winConditions(s);
    if (c.allMonsters && !c.allFragments) return {
        ...s,
        hint: 'Semua monster kalah! Ambil sisa serpihan memori untuk menang.'
    };
    if (c.allFragments && !c.allMonsters) return {
        ...s,
        hint: 'Semua serpihan terambil! Kalahkan monster yang tersisa.'
    };
    return s;
}
function gameReducer(s, a) {
    switch(a.type){
        case 'RESET':
            return initialState(a.totalFragments);
        case 'COLLECT':
            if (s.phase === 'result') return s;
            return withWinCheck({
                ...s,
                collected: [
                    ...s.collected,
                    a.frag
                ]
            });
        case 'HP':
            return {
                ...s,
                hp: Math.max(0, a.hp)
            };
        case 'TICK':
            return s.phase === 'playing' ? {
                ...s,
                elapsed: s.elapsed + 1
            } : s;
        case 'PAUSE':
            return s.phase === 'playing' ? {
                ...s,
                phase: 'paused'
            } : s;
        case 'RESUME':
            return s.phase === 'paused' ? {
                ...s,
                phase: 'playing'
            } : s;
        case 'BATTLE_START':
            if (s.phase !== 'playing' || s.defeated[a.idx]) return s;
            return {
                ...s,
                phase: 'battle',
                activeMonster: a.idx,
                curMistakes: 0
            };
        case 'ANSWER':
            {
                const idx = s.activeMonster;
                if (s.phase !== 'battle' || idx === null) return s;
                const m = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"][idx];
                if (!a.correct) {
                    // salah: HP dikurangi oleh Kaboom (animasi serangan balasan), pemain dikembalikan ke depan monster
                    return {
                        ...s,
                        phase: 'playing',
                        activeMonster: null,
                        mistakes: s.mistakes + 1,
                        curMistakes: 0
                    };
                }
                const bonus = (s.curMistakes === 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SCORING"].firstTryBonus : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SCORING"].retryBonus) + (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["speedBonus"])(a.ms);
                const solved = s.solved.map((n, i)=>i === idx ? n + 1 : n);
                const done = solved[idx] >= m.questions.length;
                const base = {
                    ...s,
                    solved,
                    questionBonus: s.questionBonus + bonus,
                    curMistakes: 0
                };
                if (!done) return base; // lanjut ke soal berikutnya pada monster yang sama (phase tetap 'battle')
                const defeated = s.defeated.map((d, i)=>i === idx ? true : d);
                const monsterPoints = s.monsterPoints.map((p, i)=>i === idx ? m.weight : p);
                return withWinCheck({
                    ...base,
                    defeated,
                    monsterPoints,
                    phase: 'playing',
                    activeMonster: null
                });
            }
        case 'SHOW_RESULT':
            if (s.phase === 'result') return s;
            return {
                ...s,
                phase: 'result',
                status: a.status,
                winPending: false,
                activeMonster: null
            };
        case 'CLEAR_HINT':
            return {
                ...s,
                hint: null
            };
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_1r7xytdk1axo5._.js.map