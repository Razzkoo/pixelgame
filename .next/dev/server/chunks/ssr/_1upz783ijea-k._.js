module.exports = [
"[project]/app/HowToPlay.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HowToPlay
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
/**
 * components/HowToPlay.tsx  —  halaman "Cara Bermain"
 * Dipakai oleh app/how-to-play/page.tsx. 5 halaman panduan (tujuan, kontrol, bertarung, rintangan & HP, poin & menang)
 * dengan navigasi tombol / titik halaman / panah keyboard.
 * Angka (jumlah monster, poin, HP, dst.) dibaca dari lib/gameData.ts sehingga selalu sinkron dengan game.
 * Gambar memakai aset memori_pack_v2 dengan fallback bila tidak ditemukan.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SunnyLandBackground$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SunnyLandBackground.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/PixelButton.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$assetPath$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/assetPath.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/gameData.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/contexts/GameContext.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
// ── ELEMEN KECIL ──────────────────────────────────────────────
/** Satu frame dari sprite sheet horizontal (frame persegi). */ function SheetSprite({ kind, file, frames, frame = 0, size = 48, label }) {
    const url = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$assetPath$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useResolvedAsset"])(kind, file);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "img",
        "aria-label": label,
        style: {
            width: size,
            height: size,
            flexShrink: 0,
            imageRendering: 'pixelated',
            backgroundRepeat: 'no-repeat',
            ...url ? {
                backgroundImage: `url(${url})`,
                backgroundSize: `${frames * size}px ${size}px`,
                backgroundPosition: `-${frame * size}px 0`
            } : {
                backgroundColor: '#46527f',
                opacity: url === undefined ? 0.35 : 0.8
            }
        }
    }, void 0, false, {
        fileName: "[project]/app/HowToPlay.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
/** Gambar UI dari /ui/elements; disembunyikan bila gagal dimuat. */ function UiImg({ name, h, w }) {
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    if (failed) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            width: w ?? h,
            height: h,
            background: '#46527f'
        }
    }, void 0, false, {
        fileName: "[project]/app/HowToPlay.tsx",
        lineNumber: 43,
        columnNumber: 22
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: `/ui/elements/${name}.png`,
        alt: "",
        draggable: false,
        onError: ()=>setFailed(true),
        style: {
            height: h,
            width: w ?? 'auto',
            imageRendering: 'pixelated',
            flexShrink: 0
        }
    }, void 0, false, {
        fileName: "[project]/app/HowToPlay.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
function KeyCap({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "font-pixel",
        style: {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: 26,
            height: 26,
            padding: '0 6px',
            background: '#46527f',
            color: '#fff',
            fontSize: 8,
            border: '2px solid #1a1f33',
            boxShadow: '0 3px 0 #141a2e'
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/app/HowToPlay.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
const H2 = ({ children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "font-pixel",
        style: {
            fontSize: 11,
            color: '#ffd600',
            marginBottom: 10,
            lineHeight: 1.6
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/app/HowToPlay.tsx",
        lineNumber: 70,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
const P = ({ children, dim = false })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "font-pixel",
        style: {
            fontSize: 8,
            color: dim ? '#94a3b8' : '#e2e8f0',
            lineHeight: 2.1,
            marginBottom: 8
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/app/HowToPlay.tsx",
        lineNumber: 73,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
const Box = ({ title, children })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            background: '#141a2e',
            border: '2px solid #46527f',
            padding: 12
        },
        children: [
            title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-pixel",
                style: {
                    fontSize: 8,
                    color: '#87ceeb',
                    marginBottom: 8
                },
                children: title
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 77,
                columnNumber: 15
            }, ("TURBOPACK compile-time value", void 0)),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/app/HowToPlay.tsx",
        lineNumber: 76,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
const Row = ({ left, right })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center justify-between",
        style: {
            gap: 10,
            padding: '5px 0'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                style: {
                    gap: 6,
                    flexWrap: 'wrap'
                },
                children: left
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 83,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "font-pixel",
                style: {
                    fontSize: 8,
                    color: '#e2e8f0',
                    textAlign: 'right'
                },
                children: right
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 84,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/app/HowToPlay.tsx",
        lineNumber: 82,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
// ── ISI HALAMAN ───────────────────────────────────────────────
function PageGoal() {
    const gems = [
        'KENANGAN',
        'MEMORI',
        'INGATAN',
        'KISAH'
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(H2, {
                children: "TUJUAN PERMAINAN"
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(P, {
                children: [
                    "Jelajahi Negeri Sunny Land, kumpulkan ",
                    Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MEMORY_FRAGMENTS"].length, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FRAGMENT_SLOTS"]),
                    " serpihan memori yang tersebar, lalu kalahkan ",
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MONSTERS"].length,
                    " monster penjaga ingatan dengan menjawab soal kartu."
                ]
            }, void 0, true, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(P, {
                children: "Kamu MENANG hanya jika SEMUA monster kalah DAN SEMUA serpihan memori terambil."
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 98,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-3 sm:grid-cols-2",
                style: {
                    marginTop: 6
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        title: "SERPIHAN MEMORI",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-end",
                            style: {
                                gap: 12
                            },
                            children: gems.map((g, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SheetSprite, {
                                            kind: "items",
                                            file: "serpihan_kenangan_sheet.png",
                                            frames: 16,
                                            frame: i * 4,
                                            size: 32,
                                            label: g
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 104,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-pixel",
                                            style: {
                                                fontSize: 6,
                                                color: '#cbd5e1',
                                                marginTop: 4
                                            },
                                            children: g
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 105,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, g, true, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 103,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/HowToPlay.tsx",
                            lineNumber: 101,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/HowToPlay.tsx",
                        lineNumber: 100,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        title: "MONSTER PENJAGA",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-end",
                            style: {
                                gap: 12
                            },
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MONSTERS"].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SheetSprite, {
                                            kind: "monsters",
                                            file: m.sheet,
                                            frames: 9,
                                            frame: 0,
                                            size: m.id === 3 ? 56 : 44,
                                            label: m.name
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 114,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-pixel",
                                            style: {
                                                fontSize: 6,
                                                color: '#cbd5e1',
                                                marginTop: 4
                                            },
                                            children: [
                                                m.id === 3 ? 'BOSS' : `MONSTER ${m.id}`,
                                                " · ",
                                                m.questions.length,
                                                " SOAL"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 115,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, m.id, true, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 113,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/HowToPlay.tsx",
                            lineNumber: 111,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/HowToPlay.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 99,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/HowToPlay.tsx",
        lineNumber: 92,
        columnNumber: 5
    }, this);
}
function PageControls() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(H2, {
                children: "KONTROL"
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-3 sm:grid-cols-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        title: "KOMPUTER (KEYBOARD & MOUSE)",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KeyCap, {
                                            children: "W"
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 133,
                                            columnNumber: 24
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KeyCap, {
                                            children: "A"
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 133,
                                            columnNumber: 42
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KeyCap, {
                                            children: "S"
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 133,
                                            columnNumber: 60
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KeyCap, {
                                            children: "D"
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 133,
                                            columnNumber: 78
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 133,
                                    columnNumber: 22
                                }, this),
                                right: "GERAK"
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 133,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KeyCap, {
                                            children: "←"
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 134,
                                            columnNumber: 24
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KeyCap, {
                                            children: "→"
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 134,
                                            columnNumber: 42
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 134,
                                    columnNumber: 22
                                }, this),
                                right: "GERAK"
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KeyCap, {
                                    children: "SPACE"
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 135,
                                    columnNumber: 22
                                }, this),
                                right: "LOMPAT"
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 135,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KeyCap, {
                                    children: "KLIK KIRI"
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 136,
                                    columnNumber: 22
                                }, this),
                                right: "SERANG"
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 136,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KeyCap, {
                                            children: "ESC"
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 137,
                                            columnNumber: 24
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KeyCap, {
                                            children: "P"
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 137,
                                            columnNumber: 44
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 137,
                                    columnNumber: 22
                                }, this),
                                right: "JEDA"
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 137,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/HowToPlay.tsx",
                        lineNumber: 132,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        title: "PONSEL (LAYAR SENTUH)",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UiImg, {
                                            name: "dpad_left_normal",
                                            h: 30
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 140,
                                            columnNumber: 24
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UiImg, {
                                            name: "dpad_right_normal",
                                            h: 30
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 140,
                                            columnNumber: 64
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 140,
                                    columnNumber: 22
                                }, this),
                                right: "GERAK KIRI / KANAN"
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 140,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UiImg, {
                                    name: "dpad_up_normal",
                                    h: 30
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 141,
                                    columnNumber: 22
                                }, this),
                                right: "LOMPAT"
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 141,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UiImg, {
                                    name: "btn_green_normal",
                                    h: 26
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 142,
                                    columnNumber: 22
                                }, this),
                                right: "LOMPAT (JUMP)"
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UiImg, {
                                    name: "btn_attack",
                                    h: 30
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 143,
                                    columnNumber: 22
                                }, this),
                                right: "SERANG"
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 143,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KeyCap, {
                                    children: "II"
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 144,
                                    columnNumber: 22
                                }, this),
                                right: "JEDA"
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 144,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/HowToPlay.tsx",
                        lineNumber: 139,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 131,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(P, {
                dim: true,
                children: "Tips: tebas monster dari jarak dekat. Tebasan yang mengenai monster membuka soal."
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/HowToPlay.tsx",
        lineNumber: 129,
        columnNumber: 5
    }, this);
}
function PageBattle() {
    const steps = [
        'Dekati monster penjaga, lalu SERANG. Dunia berhenti dan soal muncul.',
        'Kartu terbuka beberapa detik: HAFALKAN opsi jawabannya.',
        'Kartu menutup dan DIACAK. Ikuti posisi kartu yang benar.',
        'PILIH satu kartu jawaban (klik / sentuh, atau tombol 1-4) sebelum waktu habis.',
        'BENAR: lanjut ke soal berikutnya. Semua soal monster benar = monster KALAH dan jalan terbuka.',
        'SALAH: darah -1, monster memukul, dan kamu kembali ke depan monster untuk mencoba lagi.'
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(H2, {
                children: "BERTARUNG DENGAN SOAL"
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 163,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-3 sm:grid-cols-[1fr_auto]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        style: {
                            margin: 0,
                            padding: 0,
                            listStyle: 'none'
                        },
                        children: steps.map((t, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "flex items-start",
                                style: {
                                    gap: 8,
                                    marginBottom: 6
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-pixel",
                                        style: {
                                            flexShrink: 0,
                                            width: 18,
                                            height: 18,
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            background: '#ffd600',
                                            color: '#1a1f33',
                                            fontSize: 8
                                        },
                                        children: i + 1
                                    }, void 0, false, {
                                        fileName: "[project]/app/HowToPlay.tsx",
                                        lineNumber: 168,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-pixel",
                                        style: {
                                            fontSize: 8,
                                            color: '#e2e8f0',
                                            lineHeight: 1.9
                                        },
                                        children: t
                                    }, void 0, false, {
                                        fileName: "[project]/app/HowToPlay.tsx",
                                        lineNumber: 171,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 167,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/HowToPlay.tsx",
                        lineNumber: 165,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-center",
                        style: {
                            gap: 8
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UiImg, {
                                name: "card_front_44x60_A",
                                h: 60
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 176,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UiImg, {
                                name: "card_back_44x60",
                                h: 60
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 177,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UiImg, {
                                name: "card_back_44x60",
                                h: 60
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 178,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/HowToPlay.tsx",
                        lineNumber: 175,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 164,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(P, {
                dim: true,
                children: [
                    "Total ",
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TOTAL_QUESTIONS"],
                    " soal: Monster 1 (",
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MONSTERS"][0].questions.length,
                    "), Monster 2 (",
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MONSTERS"][1].questions.length,
                    "), Boss (",
                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MONSTERS"][2].questions.length,
                    ")."
                ]
            }, void 0, true, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 181,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/HowToPlay.tsx",
        lineNumber: 162,
        columnNumber: 5
    }, this);
}
function PageHazards() {
    const obs = [
        {
            name: 'BATU',
            frame: 0
        },
        {
            name: 'SEMAK BERDURI',
            frame: 1
        },
        {
            name: 'BLOK AKAR',
            frame: 2
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(H2, {
                children: "RINTANGAN & DARAH (HP)"
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 194,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(P, {
                children: "Rintangan di lintasan mengurangi 1 darah. Lompati rintangan! Setelah terkena, kamu kebal sebentar agar tidak tersangkut."
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 195,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-3 sm:grid-cols-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        title: "RINTANGAN (-1 HP)",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-end",
                            style: {
                                gap: 14
                            },
                            children: obs.map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SheetSprite, {
                                            kind: "obstacles",
                                            file: "obstacles_sheet.png",
                                            frames: 3,
                                            frame: o.frame,
                                            size: 40,
                                            label: o.name
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 201,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-pixel",
                                            style: {
                                                fontSize: 6,
                                                color: '#cbd5e1',
                                                marginTop: 4
                                            },
                                            children: o.name
                                        }, void 0, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 202,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, o.name, true, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 200,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/HowToPlay.tsx",
                            lineNumber: 198,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/HowToPlay.tsx",
                        lineNumber: 197,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        title: `DARAH: ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_HP"]} HATI`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center",
                                style: {
                                    gap: 4,
                                    marginBottom: 8
                                },
                                children: Array.from({
                                    length: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_HP"]
                                }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UiImg, {
                                        name: "heart_full",
                                        h: 22
                                    }, i, false, {
                                        fileName: "[project]/app/HowToPlay.tsx",
                                        lineNumber: 209,
                                        columnNumber: 59
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 208,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(P, {
                                dim: true,
                                children: "Jawaban salah & rintangan = -1 hati. Darah habis = KALAH."
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 211,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/HowToPlay.tsx",
                        lineNumber: 207,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 196,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/HowToPlay.tsx",
        lineNumber: 193,
        columnNumber: 5
    }, this);
}
function PageScoring() {
    const checks = [
        `Semua ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MONSTERS"].length} monster dikalahkan`,
        `Semua ${Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MEMORY_FRAGMENTS"].length, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FRAGMENT_SLOTS"])} serpihan memori terambil`
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(H2, {
                children: "POIN & KEMENANGAN"
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 225,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-3 sm:grid-cols-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        title: "POIN DASAR",
                        children: [
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MONSTERS"].map((m, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                    left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-pixel",
                                        style: {
                                            fontSize: 8,
                                            color: '#cbd5e1'
                                        },
                                        children: [
                                            i === 2 ? 'BOSS' : `MONSTER ${m.id}`,
                                            ": ",
                                            m.name.toUpperCase()
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/HowToPlay.tsx",
                                        lineNumber: 229,
                                        columnNumber: 35
                                    }, this),
                                    right: `+${m.weight}`
                                }, m.id, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 229,
                                    columnNumber: 13
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-pixel",
                                    style: {
                                        fontSize: 8,
                                        color: '#cbd5e1'
                                    },
                                    children: "SERPIHAN MEMORI"
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 231,
                                    columnNumber: 22
                                }, this),
                                right: "+10 s/d +30"
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 231,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/HowToPlay.tsx",
                        lineNumber: 227,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                        title: "BONUS",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-pixel",
                                    style: {
                                        fontSize: 8,
                                        color: '#cbd5e1'
                                    },
                                    children: "BENAR PERCOBAAN PERTAMA"
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 234,
                                    columnNumber: 22
                                }, this),
                                right: `+${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SCORING"].firstTryBonus}`
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 234,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-pixel",
                                    style: {
                                        fontSize: 8,
                                        color: '#cbd5e1'
                                    },
                                    children: "BENAR SETELAH MENGULANG"
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 235,
                                    columnNumber: 22
                                }, this),
                                right: `+${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SCORING"].retryBonus}`
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 235,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-pixel",
                                    style: {
                                        fontSize: 8,
                                        color: '#cbd5e1'
                                    },
                                    children: "JAWAB CEPAT"
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 236,
                                    columnNumber: 22
                                }, this),
                                right: `s/d +${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SCORING"].speedBonusMax}`
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 236,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-pixel",
                                    style: {
                                        fontSize: 8,
                                        color: '#cbd5e1'
                                    },
                                    children: "SISA DARAH (MENANG)"
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 237,
                                    columnNumber: 22
                                }, this),
                                right: `+${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SCORING"].hpBonusPerHeart}/hati`
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 237,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                left: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-pixel",
                                    style: {
                                        fontSize: 8,
                                        color: '#cbd5e1'
                                    },
                                    children: "WAKTU (MENANG)"
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 238,
                                    columnNumber: 22
                                }, this),
                                right: `s/d +${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gameData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SCORING"].timeBonusMax}`
                            }, void 0, false, {
                                fileName: "[project]/app/HowToPlay.tsx",
                                lineNumber: 238,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/HowToPlay.tsx",
                        lineNumber: 233,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 226,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    marginTop: 12
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Box, {
                    title: "SYARAT MENANG (KEDUANYA HARUS TERPENUHI)",
                    children: checks.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center",
                            style: {
                                gap: 8,
                                marginBottom: 6
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": true,
                                    className: "font-pixel",
                                    style: {
                                        width: 16,
                                        height: 16,
                                        background: '#2e7d32',
                                        color: '#fff',
                                        fontSize: 10,
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        border: '2px solid #141a2e'
                                    },
                                    children: "✓"
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 245,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-pixel",
                                    style: {
                                        fontSize: 8,
                                        color: '#8cf060',
                                        lineHeight: 1.7
                                    },
                                    children: c
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 246,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, c, true, {
                            fileName: "[project]/app/HowToPlay.tsx",
                            lineNumber: 244,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/app/HowToPlay.tsx",
                    lineNumber: 242,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 241,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/HowToPlay.tsx",
        lineNumber: 224,
        columnNumber: 5
    }, this);
}
const PAGES = [
    {
        title: 'TUJUAN',
        render: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PageGoal, {}, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 256,
                columnNumber: 36
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        title: 'KONTROL',
        render: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PageControls, {}, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 257,
                columnNumber: 37
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        title: 'BERTARUNG',
        render: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PageBattle, {}, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 258,
                columnNumber: 39
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        title: 'RINTANGAN',
        render: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PageHazards, {}, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 259,
                columnNumber: 39
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        title: 'POIN',
        render: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PageScoring, {}, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 260,
                columnNumber: 34
            }, ("TURBOPACK compile-time value", void 0))
    }
];
function HowToPlay() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const last = PAGES.length - 1;
    const prev = ()=>setPage((p)=>Math.max(0, p - 1));
    const next = ()=>page === last ? router.push('/menu') : setPage((p)=>Math.min(last, p + 1));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onKey = (e)=>{
            if (e.key === 'ArrowLeft') setPage((p)=>Math.max(0, p - 1));
            else if (e.key === 'ArrowRight') setPage((p)=>Math.min(PAGES.length - 1, p + 1));
            else if (e.key === 'Escape') router.push('/');
        };
        window.addEventListener('keydown', onKey);
        return ()=>window.removeEventListener('keydown', onKey);
    }, [
        router
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative flex w-full flex-col overflow-hidden",
        style: {
            minHeight: '100svh'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SunnyLandBackground$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                variant: "menu",
                animateAtmosphere: true
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 284,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute inset-0",
                style: {
                    background: 'linear-gradient(180deg, rgba(15,23,42,0.25) 0%, rgba(26,26,46,0.85) 100%)'
                }
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 285,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 flex items-center justify-between",
                style: {
                    padding: '12px 12px 4px'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        label: "← KEMBALI",
                        color: "red",
                        scale: 1.75,
                        onClick: ()=>router.push('/')
                    }, void 0, false, {
                        fileName: "[project]/app/HowToPlay.tsx",
                        lineNumber: 289,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-pixel",
                        style: {
                            fontSize: 8,
                            color: '#fff',
                            textShadow: '1px 1px 0 #000'
                        },
                        children: [
                            page + 1,
                            " / ",
                            PAGES.length
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/HowToPlay.tsx",
                        lineNumber: 290,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 288,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 flex flex-1 items-center justify-center",
                style: {
                    padding: 12
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        width: '100%',
                        maxWidth: 760,
                        background: '#2d3550',
                        border: '4px solid #ffd600',
                        boxShadow: '6px 6px 0 #141a2e'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "font-pixel text-center",
                            style: {
                                background: 'linear-gradient(#fff176,#ffc107)',
                                color: '#3a2a00',
                                padding: '10px 8px',
                                fontSize: 13,
                                borderBottom: '4px solid #141a2e'
                            },
                            children: [
                                "CARA BERMAIN · ",
                                PAGES[page].title
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/HowToPlay.tsx",
                            lineNumber: 296,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                padding: 16,
                                minHeight: 300
                            },
                            role: "region",
                            "aria-live": "polite",
                            children: PAGES[page].render()
                        }, void 0, false, {
                            fileName: "[project]/app/HowToPlay.tsx",
                            lineNumber: 303,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center justify-between",
                            style: {
                                gap: 10,
                                padding: '0 16px 16px'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    label: "SEBELUMNYA",
                                    color: "blue",
                                    scale: 1.75,
                                    onClick: prev,
                                    disabled: page === 0
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 309,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center",
                                    style: {
                                        gap: 6
                                    },
                                    "aria-label": "Halaman panduan",
                                    children: PAGES.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            "aria-label": `Halaman ${i + 1}: ${p.title}`,
                                            "aria-current": i === page,
                                            onClick: ()=>setPage(i),
                                            style: {
                                                width: 12,
                                                height: 12,
                                                padding: 0,
                                                border: '2px solid #141a2e',
                                                background: i === page ? '#ffd600' : '#46527f',
                                                cursor: 'pointer'
                                            }
                                        }, p.title, false, {
                                            fileName: "[project]/app/HowToPlay.tsx",
                                            lineNumber: 312,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 310,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelButton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    label: page === last ? 'MULAI MAIN' : 'SELANJUTNYA',
                                    color: "green",
                                    scale: 1.75,
                                    onClick: next
                                }, void 0, false, {
                                    fileName: "[project]/app/HowToPlay.tsx",
                                    lineNumber: 322,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/HowToPlay.tsx",
                            lineNumber: 308,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/HowToPlay.tsx",
                    lineNumber: 295,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/HowToPlay.tsx",
                lineNumber: 294,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/HowToPlay.tsx",
        lineNumber: 283,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/PixelButton.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PixelButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
/**
 * components/PixelButton.tsx
 * Tombol pixel memakai aset UI kit (/ui/elements/btn_<warna>_normal|pressed.png, 96x24 px seni)
 * dengan fallback CSS bila gambar tidak ditemukan.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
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
    const [pressed, setPressed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const w = artWidth * scale;
    const h = 24 * scale;
    const fb = FALLBACK[color];
    const src = `/ui/elements/btn_${color}_${pressed ? 'pressed' : 'normal'}.png`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
            !failed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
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
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
}),
"[project]/components/SunnyLandBackground.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SunnyLandBackground
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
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
    const [failedAssets, setFailedAssets] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [elapsed, setElapsed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [baseFrame, setBaseFrame] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const tileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const camXRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const handleError = (key)=>{
        setFailedAssets((prev)=>({
                ...prev,
                [key]: true
            }));
    };
    const bgSrc = BG_MAP[variant] ?? BG_MAP.title;
    const bgFailed = Boolean(failedAssets[bgSrc]);
    const birdFailed = Boolean(failedAssets[BIRD_SHEET_SRC]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!animateAtmosphere) return;
        let rafId;
        let lastTime = performance.now();
        let frameTimer = 0;
        const tick = (now)=>{
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            frameTimer += dt;
            if (frameTimer >= 0.12) {
                frameTimer = 0;
                setBaseFrame((prev)=>(prev + 1) % BIRD_FRAMES);
            }
            setElapsed((prev)=>prev + dt);
            rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
        return ()=>cancelAnimationFrame(rafId);
    }, [
        animateAtmosphere
    ]);
    // Geser latar mengikuti kamera game (hanya mode 'tile'); diubah langsung pada elemen agar tanpa re-render
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (fit !== 'tile' || !scrollEvent) return;
        const apply = ()=>{
            const el = tileRef.current;
            if (!el) return;
            const scale = (tileHeight ?? el.clientHeight) / worldHeight;
            el.style.backgroundPositionX = `${Math.round(-camXRef.current * scale)}px`;
        };
        const onCam = (e)=>{
            camXRef.current = e.detail.x;
            apply();
        };
        window.addEventListener(scrollEvent, onCam);
        window.addEventListener('resize', apply);
        apply();
        return ()=>{
            window.removeEventListener(scrollEvent, onCam);
            window.removeEventListener('resize', apply);
        };
    }, [
        fit,
        scrollEvent,
        worldHeight,
        tileHeight
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `pointer-events-none absolute inset-0 select-none overflow-hidden ${className}`,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0",
                style: {
                    background: fit === 'tile' && tileHeight ? skyFill : 'linear-gradient(180deg, #4fc3f7 0%, #81d4fa 52%, #b9f6ca 100%)'
                }
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            !bgFailed && fit === 'cover' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: bgSrc,
                alt: "",
                onError: ()=>handleError(bgSrc),
                className: "absolute inset-0 h-full w-full object-cover [image-rendering:pixelated]"
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 172,
                columnNumber: 9
            }, this),
            !bgFailed && fit === 'tile' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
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
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute",
                    style: {
                        top: `${cloud.topPercent}%`,
                        left: 0,
                        opacity: cloud.opacity,
                        transform: `translate3d(${xPercent}vw, 0, 0) scale(${cloud.scale})`,
                        transformOrigin: 'top left',
                        imageRendering: 'pixelated'
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelCloud, {}, void 0, false, {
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
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                    children: !birdFailed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelBirdFallback, {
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
            !birdFailed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: BIRD_SHEET_SRC,
                alt: "",
                onError: ()=>handleError(BIRD_SHEET_SRC),
                className: "hidden"
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 262,
                columnNumber: 9
            }, this),
            bgFailed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                    !skyOnly && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
/** Awan pixel art bergaya Sunny Land */ function PixelCloud() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            position: 'relative',
            width: 96,
            height: 36,
            imageRendering: 'pixelated'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
/** Fallback burung pixel kecil jika sprite sheet burung tidak ditemukan */ function PixelBirdFallback({ frame }) {
    const wingUp = frame === 0 || frame === 1;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            position: 'relative',
            width: 16,
            height: 16,
            imageRendering: 'pixelated'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
            wingUp ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
}),
"[project]/lib/assetPath.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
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
    const [url, setUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(undefined);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let alive = true;
        resolveAsset(kind, [
            file
        ]).then((u)=>alive && setUrl(u));
        return ()=>{
            alive = false;
        };
    }, [
        kind,
        file
    ]);
    return url;
}
}),
"[project]/lib/gameData.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
const TOTAL_QUESTIONS = MONSTERS.reduce((n, m)=>n + m.questions.length, 0); // 6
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
}),
];

//# sourceMappingURL=_1upz783ijea-k._.js.map