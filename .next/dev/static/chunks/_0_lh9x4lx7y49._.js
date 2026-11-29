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
 * Tersinkronisasi dengan lib/gameData.ts, lib/gameState.ts, dan lib/assetPath.ts.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/contexts/GameContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GameHUD$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/GameHUD.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TouchControls$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TouchControls.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/PixelButton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$QuestionPopup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/QuestionPopup.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ResultPopup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ResultPopup.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/gameData.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/gameState.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$assetPath$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/assetPath.ts [app-client] (ecmascript)");
;
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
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
;
const CHARACTER_EMOJI = {
    kai: '🦖',
    bunny: '🦖',
    oyen: '🐱',
    cat: '🐱',
    fico: '🦫',
    fox: '🦫'
};
// Helper aman untuk memanggil fungsi dari lib/assetPath.ts jika tersedia
function resolvePausePopupSrc() {
    const mod = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$assetPath$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__;
    if (typeof mod.resolveAssetPath === 'function') {
        return mod.resolveAssetPath('popups', 'popup_pause.png');
    }
    if (typeof mod.getAssetPath === 'function') {
        return mod.getAssetPath('popups', 'popup_pause.png');
    }
    return '/ui/popups/popup_pause.png';
}
// Helper aman untuk membangun ResultData dari lib/gameState.ts jika tersedia
function buildResultViaGameState(params) {
    const mod = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameState$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__;
    if (typeof mod.createResultData === 'function') {
        return mod.createResultData(params);
    }
    if (typeof mod.buildResultData === 'function') {
        return mod.buildResultData(params);
    }
    return params;
}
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
                lineNumber: 95,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/app/game/page.tsx",
            lineNumber: 91,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
});
_c = KaboomCanvas;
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
// ── HALAMAN UTAMA GAME ─────────────────────────────────────────
function GameContent() {
    _s1();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const { selectedCharacter, setGameResult } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGame"])();
    const characterId = searchParams.get('character') ?? selectedCharacter?.id ?? 'fico';
    const character = __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CHARACTERS"].find((c)=>c.id === characterId) ?? selectedCharacter ?? __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CHARACTERS"][0];
    // ── STATE GAMEPLAY ────────────────────────────
    const [score, setScore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [collected, setCollected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [latestFrag, setLatestFrag] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [timeElapsed, setTimeElapsed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [hp, setHp] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_HP"]);
    const [paused, setPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [pauseImgFailed, setPauseImgFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [runId, setRunId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // ── STATE PERTARUNGAN SOAL & HASIL ────────────
    const [activeBattle, setActiveBattle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [resultData, setResultData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Pelacakan progres untuk calcBreakdown & ResultPopup
    const defeatedMonsterIdsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Set());
    const failedQuestionIdsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Set());
    const mistakesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const questionBonusRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const timeElapsedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const hpRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_HP"]);
    const collectedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameContent.useEffect": ()=>{
            timeElapsedRef.current = timeElapsed;
        }
    }["GameContent.useEffect"], [
        timeElapsed
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameContent.useEffect": ()=>{
            hpRef.current = hp;
        }
    }["GameContent.useEffect"], [
        hp
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameContent.useEffect": ()=>{
            collectedRef.current = collected;
        }
    }["GameContent.useEffect"], [
        collected
    ]);
    const isGameEnded = resultData !== null;
    const isEffectivePaused = paused || activeBattle !== null || isGameEnded;
    const pauseScale = usePopupScale(200, 3);
    const pausePopupSrc = resolvePausePopupSrc();
    // Sinkronkan status pause ke Kaboom via EVT.setPaused
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameContent.useEffect": ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            window.dispatchEvent(new CustomEvent(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EVT"].setPaused, {
                detail: isEffectivePaused
            }));
        }
    }["GameContent.useEffect"], [
        isEffectivePaused
    ]);
    // ── TIMER (berhenti saat jeda, soal, atau selesai) ──
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameContent.useEffect": ()=>{
            if (isEffectivePaused) return;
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
        isEffectivePaused,
        runId
    ]);
    // ── MEMBANGUN DATA REKAP AKHIR (pakai calcBreakdown + gameState helper) ──
    const buildResultData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[buildResultData]": (status, overrides)=>{
            const currentCollected = overrides?.collectedList ?? collectedRef.current;
            const currentHp = status === 'lose' ? 0 : overrides?.hp ?? hpRef.current;
            const currentTime = overrides?.elapsedSec ?? overrides?.timeSec ?? timeElapsedRef.current;
            const totalFrags = overrides?.totalFragments ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FRAGMENT_SLOTS"];
            const defeatedCount = overrides?.monstersDefeated ?? defeatedMonsterIdsRef.current.size;
            const monsterPoints = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"].map({
                "GameContent.useCallback[buildResultData].monsterPoints": (m, idx)=>{
                    const isDefeated = defeatedMonsterIdsRef.current.has(m.id) || idx < defeatedCount;
                    return isDefeated ? m.weight : 0;
                }
            }["GameContent.useCallback[buildResultData].monsterPoints"]);
            const fragmentPoints = currentCollected.reduce({
                "GameContent.useCallback[buildResultData].fragmentPoints": (sum, f)=>sum + f.points
            }["GameContent.useCallback[buildResultData].fragmentPoints"], 0);
            const breakdown = overrides?.breakdown ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calcBreakdown"])({
                monsterPoints,
                questionBonus: questionBonusRef.current,
                fragmentPoints,
                hp: currentHp,
                elapsed: currentTime,
                win: status === 'win'
            });
            return buildResultViaGameState({
                status,
                breakdown,
                monstersDefeated: defeatedCount,
                totalMonsters: overrides?.totalMonsters ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"].length,
                fragments: overrides?.fragments ?? currentCollected.length,
                totalFragments: totalFrags,
                hp: currentHp,
                maxHp: overrides?.maxHp ?? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_HP"],
                timeSec: currentTime,
                mistakes: overrides?.mistakes ?? mistakesRef.current,
                conditions: overrides?.conditions ?? {
                    allMonsters: defeatedCount >= __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"].length,
                    allFragments: currentCollected.length >= totalFrags
                }
            });
        }
    }["GameContent.useCallback[buildResultData]"], []);
    // ── CALLBACK DARI KABOOM ──────────────────────
    const onScoreChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[onScoreChange]": (s)=>setScore(s)
    }["GameContent.useCallback[onScoreChange]"], []);
    const onMemoryCollect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[onMemoryCollect]": (frag)=>{
            setCollected({
                "GameContent.useCallback[onMemoryCollect]": (prev)=>prev.some({
                        "GameContent.useCallback[onMemoryCollect]": (item)=>item.id === frag.id
                    }["GameContent.useCallback[onMemoryCollect]"]) ? prev : [
                        ...prev,
                        frag
                    ]
            }["GameContent.useCallback[onMemoryCollect]"]);
            setLatestFrag(frag);
        }
    }["GameContent.useCallback[onMemoryCollect]"], []);
    const onHpChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[onHpChange]": (value)=>{
            setHp(Math.max(0, value));
        }
    }["GameContent.useCallback[onHpChange]"], []);
    const onQuestionPrompt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[onQuestionPrompt]": (payload)=>{
            const totalQ = payload.questionTotal ?? payload.monster.questions.length;
            const resolvedNo = payload.questionNo ?? (typeof payload.questionIdx === 'number' ? payload.questionIdx + 1 : 1);
            const resolvedQuestion = payload.question ?? payload.monster.questions[resolvedNo - 1] ?? payload.monster.questions[0];
            if (!resolvedQuestion) return;
            setPaused(false);
            setActiveBattle({
                monster: payload.monster,
                question: resolvedQuestion,
                questionNo: resolvedNo,
                questionTotal: totalQ,
                resolveAnswer: payload.onAnswer
            });
        }
    }["GameContent.useCallback[onQuestionPrompt]"], []);
    const handleQuestionAnswered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[handleQuestionAnswered]": (correct, ms)=>{
            if (!activeBattle) return;
            const idx = activeBattle.questionNo - 1;
            const defeated = correct && activeBattle.questionNo >= activeBattle.questionTotal;
            if (correct) {
                const hadFailedBefore = failedQuestionIdsRef.current.has(activeBattle.question.id);
                const accuracyBonus = hadFailedBefore ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SCORING"].retryBonus : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SCORING"].firstTryBonus;
                const timeSpeedBonus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["speedBonus"])(ms);
                questionBonusRef.current += accuracyBonus + timeSpeedBonus;
                if (defeated) {
                    defeatedMonsterIdsRef.current.add(activeBattle.monster.id);
                }
            } else {
                mistakesRef.current += 1;
                failedQuestionIdsRef.current.add(activeBattle.question.id);
            }
            const resolver = activeBattle.resolveAnswer;
            setActiveBattle(null);
            if (resolver) {
                resolver(correct, ms);
            }
            if ("TURBOPACK compile-time truthy", 1) {
                window.dispatchEvent(new CustomEvent(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EVT"].battleAnswer, {
                    detail: {
                        idx,
                        correct,
                        defeated
                    }
                }));
            }
        }
    }["GameContent.useCallback[handleQuestionAnswered]"], [
        activeBattle
    ]);
    const onGameOver = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[onGameOver]": (partialResult)=>{
            setActiveBattle(null);
            setPaused(false);
            setHp(0);
            const finalResult = buildResultData('lose', {
                ...partialResult,
                hp: 0
            });
            setResultData(finalResult);
        }
    }["GameContent.useCallback[onGameOver]"], [
        buildResultData
    ]);
    const onGameComplete = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[onGameComplete]": (result)=>{
            setActiveBattle(null);
            setPaused(false);
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"].forEach({
                "GameContent.useCallback[onGameComplete]": (m)=>defeatedMonsterIdsRef.current.add(m.id)
            }["GameContent.useCallback[onGameComplete]"]);
            const finalResult = result.resultData ?? buildResultData('win', {
                collectedList: result.collected,
                fragments: result.collected.length,
                totalFragments: result.total || __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FRAGMENT_SLOTS"],
                elapsedSec: result.timeElapsed,
                monstersDefeated: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"].length,
                conditions: {
                    allMonsters: true,
                    allFragments: result.collected.length >= (result.total || __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FRAGMENT_SLOTS"])
                }
            });
            setGameResult({
                score: finalResult.breakdown.total,
                fragmentsCollected: finalResult.fragments,
                totalFragments: finalResult.totalFragments,
                collectedMemories: result.collected,
                timeElapsed: finalResult.timeSec,
                character
            });
            setResultData(finalResult);
        }
    }["GameContent.useCallback[onGameComplete]"], [
        buildResultData,
        character,
        setGameResult
    ]);
    const callbacks = {
        onScoreChange,
        onMemoryCollect,
        onHpChange,
        onGameComplete,
        onQuestionPrompt,
        onMonsterDefeated: (monsterId)=>{
            defeatedMonsterIdsRef.current.add(monsterId);
        }
    };
    // ── RESTART ───────────────────────────────────
    const restart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[restart]": ()=>{
            setScore(0);
            setCollected([]);
            setLatestFrag(null);
            setTimeElapsed(0);
            setHp(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_HP"]);
            setPaused(false);
            setPauseImgFailed(false);
            setActiveBattle(null);
            setResultData(null);
            defeatedMonsterIdsRef.current = new Set();
            failedQuestionIdsRef.current = new Set();
            mistakesRef.current = 0;
            questionBonusRef.current = 0;
            setRunId({
                "GameContent.useCallback[restart]": (r)=>r + 1
            }["GameContent.useCallback[restart]"]);
        }
    }["GameContent.useCallback[restart]"], []);
    const togglePause = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameContent.useCallback[togglePause]": ()=>{
            if (!isGameEnded && !activeBattle) {
                setPaused({
                    "GameContent.useCallback[togglePause]": (v)=>!v
                }["GameContent.useCallback[togglePause]"]);
            }
        }
    }["GameContent.useCallback[togglePause]"], [
        isGameEnded,
        activeBattle
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GameContent.useEffect": ()=>{
            const onKey = {
                "GameContent.useEffect.onKey": (e)=>{
                    if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
                        togglePause();
                    }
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
    const liveMonsterScore = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONSTERS"].reduce((sum, m)=>sum + (defeatedMonsterIdsRef.current.has(m.id) ? m.weight : 0), 0);
    const liveFragmentScore = collected.reduce((sum, f)=>sum + f.points, 0);
    const displayHudScore = Math.max(score, liveMonsterScore + questionBonusRef.current + liveFragmentScore);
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
                    top: 52
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(KaboomCanvas, {
                    character: character,
                    callbacks: callbacks,
                    paused: isEffectivePaused,
                    topOffset: 52
                }, runId, false, {
                    fileName: "[project]/app/game/page.tsx",
                    lineNumber: 444,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 439,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$GameHUD$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                score: displayHudScore,
                fragmentsCollected: collected.length,
                totalFragments: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FRAGMENT_SLOTS"],
                latestMemory: latestFrag,
                timeElapsed: timeElapsed,
                characterEmoji: CHARACTER_EMOJI[character.id] ?? '🦫',
                characterName: character.name,
                hp: hp,
                maxHp: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_HP"],
                onPause: togglePause
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 454,
                columnNumber: 7
            }, this),
            activeBattle && !isGameEnded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$QuestionPopup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                monster: activeBattle.monster,
                question: activeBattle.question,
                questionNo: activeBattle.questionNo,
                questionTotal: activeBattle.questionTotal,
                hp: hp,
                maxHp: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_HP"],
                onAnswered: handleQuestionAnswered
            }, `${activeBattle.monster.id}-${activeBattle.questionNo}-${mistakesRef.current}`, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 469,
                columnNumber: 9
            }, this),
            paused && !activeBattle && !isGameEnded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center p-4",
                style: {
                    background: 'rgba(0,0,0,0.72)'
                },
                role: "dialog",
                "aria-modal": "true",
                "aria-label": "Game Dijeda",
                children: !pauseImgFailed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative flex flex-col items-center justify-end select-none",
                    style: {
                        width: 200 * pauseScale,
                        height: 142 * pauseScale,
                        paddingBottom: 16 * pauseScale
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: pausePopupSrc,
                            alt: "Jeda",
                            width: 200 * pauseScale,
                            height: 142 * pauseScale,
                            draggable: false,
                            onError: ()=>setPauseImgFailed(true),
                            className: "pointer-events-none absolute inset-0 h-full w-full [image-rendering:pixelated]"
                        }, void 0, false, {
                            fileName: "[project]/app/game/page.tsx",
                            lineNumber: 499,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative z-10 flex flex-col items-center gap-2.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    label: "LANJUTKAN",
                                    color: "green",
                                    scale: Math.max(1.5, pauseScale * 0.8),
                                    artWidth: 128,
                                    onClick: ()=>setPaused(false)
                                }, void 0, false, {
                                    fileName: "[project]/app/game/page.tsx",
                                    lineNumber: 509,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    label: "PILIH KARAKTER",
                                    color: "red",
                                    scale: Math.max(1.5, pauseScale * 0.8),
                                    artWidth: 128,
                                    onClick: ()=>router.push('/menu')
                                }, void 0, false, {
                                    fileName: "[project]/app/game/page.tsx",
                                    lineNumber: 516,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/game/page.tsx",
                            lineNumber: 508,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/game/page.tsx",
                    lineNumber: 491,
                    columnNumber: 13
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "pixel-panel w-full max-w-xs p-6 text-center",
                    style: {
                        border: '4px solid #ffd600'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-pixel mb-5",
                            style: {
                                fontSize: 13,
                                color: '#FFD700'
                            },
                            children: "⏸ JEDA"
                        }, void 0, false, {
                            fileName: "[project]/app/game/page.tsx",
                            lineNumber: 530,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    label: "LANJUTKAN",
                                    color: "green",
                                    scale: 2,
                                    artWidth: 128,
                                    onClick: ()=>setPaused(false)
                                }, void 0, false, {
                                    fileName: "[project]/app/game/page.tsx",
                                    lineNumber: 537,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    label: "PILIH KARAKTER",
                                    color: "red",
                                    scale: 2,
                                    artWidth: 128,
                                    onClick: ()=>router.push('/menu')
                                }, void 0, false, {
                                    fileName: "[project]/app/game/page.tsx",
                                    lineNumber: 544,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/game/page.tsx",
                            lineNumber: 536,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/game/page.tsx",
                    lineNumber: 526,
                    columnNumber: 13
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 483,
                columnNumber: 9
            }, this),
            resultData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ResultPopup$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                data: resultData,
                onRestart: restart,
                onPickCharacter: ()=>router.push('/menu'),
                onHome: ()=>router.push('/')
            }, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 559,
                columnNumber: 9
            }, this),
            !isEffectivePaused && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TouchControls$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/app/game/page.tsx",
                lineNumber: 568,
                columnNumber: 30
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/game/page.tsx",
        lineNumber: 434,
        columnNumber: 5
    }, this);
}
_s1(GameContent, "rs6CZdgV0qyzkdDkYVaNmAWFyDE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGame"],
        usePopupScale
    ];
});
_c1 = GameContent;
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
                lineNumber: 578,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/game/page.tsx",
            lineNumber: 577,
            columnNumber: 9
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GameContent, {}, void 0, false, {
            fileName: "[project]/app/game/page.tsx",
            lineNumber: 584,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/game/page.tsx",
        lineNumber: 575,
        columnNumber: 5
    }, this);
}
_c2 = GamePage;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "KaboomCanvas");
__turbopack_context__.k.register(_c1, "GameContent");
__turbopack_context__.k.register(_c2, "GamePage");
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
    const answered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const pickStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const doneTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const thumbUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$assetPath$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useResolvedAsset"])('monsters', monster.sheet);
    // ── UKURAN LAYAR ────────────────────────────────────────────
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QuestionPopup.useEffect": ()=>{
            const on = {
                "QuestionPopup.useEffect.on": ()=>setVw(window.innerWidth)
            }["QuestionPopup.useEffect.on"];
            on();
            window.addEventListener('resize', on);
            return ({
                "QuestionPopup.useEffect": ()=>window.removeEventListener('resize', on)
            })["QuestionPopup.useEffect"];
        }
    }["QuestionPopup.useEffect"], []);
    const wide = vw >= 640;
    const scale = wide ? 3 : 2;
    const cols = wide ? 4 : 2;
    const gap = wide ? 14 : 10;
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
        className: "fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto p-3 sm:items-center",
        style: {
            background: 'rgba(0,0,0,0.78)'
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-label": `Soal ${questionNo} dari ${questionTotal}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full",
            style: {
                maxWidth: Math.max(areaW + 48, 360),
                background: '#2d3550',
                border: '4px solid #ffd600',
                boxShadow: '6px 6px 0 #141a2e',
                padding: 14
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-3 flex items-center gap-3",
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
                                lineNumber: 235,
                                columnNumber: 35
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/QuestionPopup.tsx",
                            lineNumber: 226,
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
                                    lineNumber: 238,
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
                                    lineNumber: 239,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/QuestionPopup.tsx",
                            lineNumber: 237,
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
                                    lineNumber: 245,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/QuestionPopup.tsx",
                            lineNumber: 243,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/QuestionPopup.tsx",
                    lineNumber: 225,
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
                            fontSize: wide ? 11 : 9,
                            color: '#fff',
                            lineHeight: 1.9
                        },
                        children: question.text
                    }, void 0, false, {
                        fileName: "[project]/components/QuestionPopup.tsx",
                        lineNumber: 251,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/QuestionPopup.tsx",
                    lineNumber: 250,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "font-pixel mt-3 text-center",
                    style: {
                        fontSize: 9,
                        color: statusColor
                    },
                    "aria-live": "polite",
                    children: status
                }, void 0, false, {
                    fileName: "[project]/components/QuestionPopup.tsx",
                    lineNumber: 257,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto mt-2 mb-4",
                    style: {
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
                        lineNumber: 261,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/QuestionPopup.tsx",
                    lineNumber: 260,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative mx-auto",
                    style: {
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
                                                        lineNumber: 303,
                                                        columnNumber: 27
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/QuestionPopup.tsx",
                                                    lineNumber: 302,
                                                    columnNumber: 25
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionPopup.tsx",
                                                lineNumber: 299,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "font-pixel absolute flex items-center justify-center text-center",
                                                style: {
                                                    left: 8 * scale,
                                                    top: 22 * scale,
                                                    width: (ART_W - 16) * scale,
                                                    height: 32 * scale,
                                                    fontSize: wide ? 9 : 7,
                                                    lineHeight: 1.5,
                                                    color: '#3a2a00',
                                                    wordBreak: 'break-word',
                                                    overflow: 'hidden'
                                                },
                                                children: question.options[id]
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionPopup.tsx",
                                                lineNumber: 309,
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
                                                lineNumber: 318,
                                                columnNumber: 30
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/QuestionPopup.tsx",
                                        lineNumber: 298,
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
                                                    lineNumber: 326,
                                                    columnNumber: 27
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/QuestionPopup.tsx",
                                                lineNumber: 325,
                                                columnNumber: 25
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/QuestionPopup.tsx",
                                            lineNumber: 322,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/QuestionPopup.tsx",
                                        lineNumber: 321,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/QuestionPopup.tsx",
                                lineNumber: 291,
                                columnNumber: 17
                            }, this)
                        }, id, false, {
                            fileName: "[project]/components/QuestionPopup.tsx",
                            lineNumber: 274,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/components/QuestionPopup.tsx",
                    lineNumber: 265,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/QuestionPopup.tsx",
            lineNumber: 214,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/QuestionPopup.tsx",
        lineNumber: 207,
        columnNumber: 5
    }, this);
}
_s1(QuestionPopup, "fgT3z30knbwc9AGcah0yo7ZumZ0=", false, function() {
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
    const b = data.breakdown;
    const total = useCountUp(b.total);
    const accent = win ? '#ffd600' : '#e53935';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto p-3 sm:items-center",
        style: {
            background: 'rgba(0,0,0,0.8)'
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-label": win ? 'Hasil: Menang' : 'Hasil: Kalah',
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                width: '100%',
                maxWidth: 560,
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
                    lineNumber: 95,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid gap-4 p-4 sm:grid-cols-2",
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
                                            className: "font-pixel mb-2",
                                            style: {
                                                fontSize: 8,
                                                color: '#87ceeb'
                                            },
                                            children: "SYARAT MENANG"
                                        }, void 0, false, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 109,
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
                                                    lineNumber: 111,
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
                                                    lineNumber: 114,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 110,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ResultPopup.tsx",
                                    lineNumber: 108,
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
                                            className: "font-pixel mb-2",
                                            style: {
                                                fontSize: 8,
                                                color: '#87ceeb'
                                            },
                                            children: "STATISTIK"
                                        }, void 0, false, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 121,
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
                                                    lineNumber: 123,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                                    label: "Serpihan memori",
                                                    value: `${data.fragments}/${data.totalFragments}`
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ResultPopup.tsx",
                                                    lineNumber: 124,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                                    label: "Sisa darah",
                                                    value: `${data.hp}/${data.maxHp}`
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ResultPopup.tsx",
                                                    lineNumber: 125,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                                    label: "Waktu bermain",
                                                    value: mmss(data.timeSec)
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ResultPopup.tsx",
                                                    lineNumber: 126,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                                    label: "Jawaban salah",
                                                    value: `${data.mistakes}`
                                                }, void 0, false, {
                                                    fileName: "[project]/components/ResultPopup.tsx",
                                                    lineNumber: 127,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 122,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ResultPopup.tsx",
                                    lineNumber: 120,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ResultPopup.tsx",
                            lineNumber: 107,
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
                                    className: "font-pixel mb-2",
                                    style: {
                                        fontSize: 8,
                                        color: '#87ceeb'
                                    },
                                    children: "REKAP POIN"
                                }, void 0, false, {
                                    fileName: "[project]/components/ResultPopup.tsx",
                                    lineNumber: 134,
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
                                                lineNumber: 137,
                                                columnNumber: 17
                                            }, this)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                            label: "Bonus ketepatan & kecepatan",
                                            value: `+${b.questionBonus}`,
                                            dim: b.questionBonus === 0
                                        }, void 0, false, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 139,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                            label: "Serpihan memori",
                                            value: `+${b.fragments}`,
                                            dim: b.fragments === 0
                                        }, void 0, false, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 140,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                            label: "Bonus sisa darah",
                                            value: `+${b.hpBonus}`,
                                            dim: !win
                                        }, void 0, false, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 141,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                            label: "Bonus waktu",
                                            value: `+${b.timeBonus}`,
                                            dim: !win
                                        }, void 0, false, {
                                            fileName: "[project]/components/ResultPopup.tsx",
                                            lineNumber: 142,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/ResultPopup.tsx",
                                    lineNumber: 135,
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
                                        lineNumber: 145,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/ResultPopup.tsx",
                                    lineNumber: 144,
                                    columnNumber: 13
                                }, this),
                                !win && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-pixel mt-3",
                                    style: {
                                        fontSize: 7,
                                        color: '#94a3b8',
                                        lineHeight: 1.8
                                    },
                                    children: "Bonus darah & waktu hanya diberikan saat menang."
                                }, void 0, false, {
                                    fileName: "[project]/components/ResultPopup.tsx",
                                    lineNumber: 148,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ResultPopup.tsx",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ResultPopup.tsx",
                    lineNumber: 105,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-center justify-center gap-3 p-4 pt-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            label: "MAIN LAGI",
                            color: "green",
                            onClick: onRestart,
                            scale: 2
                        }, void 0, false, {
                            fileName: "[project]/components/ResultPopup.tsx",
                            lineNumber: 157,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            label: "PILIH KARAKTER",
                            color: "blue",
                            onClick: onPickCharacter,
                            scale: 2
                        }, void 0, false, {
                            fileName: "[project]/components/ResultPopup.tsx",
                            lineNumber: 158,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            label: "KE AWAL",
                            color: "red",
                            onClick: onHome,
                            scale: 2
                        }, void 0, false, {
                            fileName: "[project]/components/ResultPopup.tsx",
                            lineNumber: 159,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ResultPopup.tsx",
                    lineNumber: 156,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ResultPopup.tsx",
            lineNumber: 93,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ResultPopup.tsx",
        lineNumber: 86,
        columnNumber: 5
    }, this);
}
_s1(ResultPopup, "11DDHKRESJYo0gtIwaR8DOm6l1k=", false, function() {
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
 * Mencoba beberapa folder umum: /sprites/<jenis>, /tilesets/<jenis>, /ui/..., dll.
 * Hasil di-cache agar tidak melakukan HEAD request berulang.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
const BLANK_PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
function candidateDirs(kind) {
    if (kind === 'ui') return [
        '/ui/elements',
        '/ui/popups',
        '/ui',
        '/sprites/ui',
        '/tilesets/ui'
    ];
    const dirs = [
        `/sprites/${kind}`,
        `/sprites`,
        `/tilesets/${kind}`,
        `/tilesets`,
        `/${kind}`,
        `/assets/${kind}`,
        `/assets`,
        ``
    ];
    if (kind === 'backgrounds') dirs.splice(2, 0, '/tilesets/scenes', '/sprites/scenes', '/scenes');
    return dirs;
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
        for (const dir of candidateDirs(kind)){
            for (const f of files){
                const url = `${dir}/${f}`.replace(/\/{2,}/g, '/');
                if (await exists(url)) return url;
            }
        }
        console.warn(`[Memori] Aset tidak ditemukan: ${files.join(' | ')} (dicoba: ${candidateDirs(kind).join(', ')})`);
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
    "MAX_HP",
    ()=>MAX_HP,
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
    ()=>speedBonus
]);
const EVT = {
    left: 'game_left',
    right: 'game_right',
    stopH: 'game_stop_h',
    jump: 'game_jump',
    attack: 'game_attack',
    setPaused: 'game_set_paused',
    battleAnswer: 'game_battle_answer'
};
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
        x: 1000,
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
        x: 1800,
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
        x: 2550,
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

//# sourceMappingURL=_0_lh9x4lx7y49._.js.map