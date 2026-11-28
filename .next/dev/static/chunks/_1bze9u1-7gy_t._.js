(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/menu/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MenuPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * app/menu/page.tsx  —  PAGE 2: Character Selection Menu
 * Player picks a character (fico, oyen, kai) before entering the game.
 * Selected character is passed via URL query param to the game page.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SunnyLandBackground$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SunnyLandBackground.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelCharacter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/PixelCharacter.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/contexts/GameContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function PixelActionButton({ normalSrc, pressedSrc, fallbackClassName, disabled = false, onClick, style, children }) {
    _s();
    const [pressed, setPressed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [imgFailed, setImgFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const activeSrc = pressed ? pressedSrc : normalSrc;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        disabled: disabled,
        onClick: onClick,
        onMouseDown: ()=>!disabled && setPressed(true),
        onMouseUp: ()=>setPressed(false),
        onMouseLeave: ()=>setPressed(false),
        onTouchStart: ()=>!disabled && setPressed(true),
        onTouchEnd: ()=>setPressed(false),
        className: "relative inline-flex items-center justify-center transition-transform active:translate-y-0.5",
        style: {
            opacity: disabled ? 0.45 : 1,
            cursor: disabled ? 'not-allowed' : 'pointer',
            imageRendering: 'pixelated',
            ...style
        },
        children: [
            !imgFailed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: activeSrc,
                alt: "",
                onError: ()=>setImgFailed(true),
                draggable: false,
                className: "pointer-events-none absolute inset-0 h-full w-full object-fill [image-rendering:pixelated]"
            }, void 0, false, {
                fileName: "[project]/app/menu/page.tsx",
                lineNumber: 58,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `${fallbackClassName} pointer-events-none absolute inset-0`
            }, void 0, false, {
                fileName: "[project]/app/menu/page.tsx",
                lineNumber: 66,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "font-pixel relative z-10 text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.85)]",
                children: children
            }, void 0, false, {
                fileName: "[project]/app/menu/page.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/menu/page.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_s(PixelActionButton, "MRjbt+u5QN/HKJhehUlX9i/CMBc=");
_c = PixelActionButton;
function MenuPage() {
    _s1();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { setSelectedCharacter } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGame"])();
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [hovering, setHovering] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const handleSelect = (char)=>{
        setSelected(char);
        setSelectedCharacter(char);
    };
    const handleStart = ()=>{
        if (!selected) return;
        setSelectedCharacter(selected);
        router.push(`/game?character=${selected.id}`);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MenuPage.useEffect": ()=>{
            const onKeyDown = {
                "MenuPage.useEffect.onKeyDown": (e)=>{
                    if (e.key === 'Enter' && selected) {
                        e.preventDefault();
                        router.push(`/game?character=${selected.id}`);
                    }
                }
            }["MenuPage.useEffect.onKeyDown"];
            window.addEventListener('keydown', onKeyDown);
            return ({
                "MenuPage.useEffect": ()=>window.removeEventListener('keydown', onKeyDown)
            })["MenuPage.useEffect"];
        }
    }["MenuPage.useEffect"], [
        selected,
        router
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative flex min-h-screen w-full flex-col overflow-hidden",
        style: {
            minHeight: '100svh'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SunnyLandBackground$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                variant: "menu",
                animateAtmosphere: true
            }, void 0, false, {
                fileName: "[project]/app/menu/page.tsx",
                lineNumber: 109,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute inset-0",
                style: {
                    background: 'linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(26,26,46,0.82) 100%)'
                }
            }, void 0, false, {
                fileName: "[project]/app/menu/page.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 flex items-center justify-between px-4 pt-4 pb-2 md:px-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelActionButton, {
                        normalSrc: "/ui/elements/btn_red_normal.png",
                        pressedSrc: "/ui/elements/btn_red_pressed.png",
                        fallbackClassName: "btn-pixel btn-pixel-red",
                        onClick: ()=>router.push('/'),
                        style: {
                            padding: '10px 16px'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontSize: 8
                            },
                            children: "← KEMBALI"
                        }, void 0, false, {
                            fileName: "[project]/app/menu/page.tsx",
                            lineNumber: 127,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/menu/page.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "font-pixel text-center",
                        style: {
                            fontSize: 'clamp(8px, 2vw, 14px)',
                            color: '#FFD700',
                            textShadow: '2px 2px 0 #000'
                        },
                        children: "PILIH KARAKTER"
                    }, void 0, false, {
                        fileName: "[project]/app/menu/page.tsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hidden w-[100px] sm:block"
                    }, void 0, false, {
                        fileName: "[project]/app/menu/page.tsx",
                        lineNumber: 141,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/menu/page.tsx",
                lineNumber: 119,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-pixel mb-8 text-center",
                        style: {
                            fontSize: 'clamp(7px, 1.5vw, 10px)',
                            color: '#F8FAFC',
                            textShadow: '2px 2px 0 rgba(0,0,0,0.85)',
                            lineHeight: 2
                        },
                        children: "Siapa yang akan menemanimu mengumpulkan kenangan?"
                    }, void 0, false, {
                        fileName: "[project]/app/menu/page.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-8 grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-3",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CHARACTERS"].map((char)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CharacterCard, {
                                character: char,
                                isSelected: selected?.id === char.id,
                                isHovering: hovering === char.id,
                                onSelect: ()=>handleSelect(char),
                                onHover: (h)=>setHovering(h ? char.id : null)
                            }, char.id, false, {
                                fileName: "[project]/app/menu/page.tsx",
                                lineNumber: 161,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/menu/page.tsx",
                        lineNumber: 159,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pixel-panel mb-6 w-full max-w-md p-4 text-center",
                        style: {
                            minHeight: 68,
                            border: '3px solid #FFD700'
                        },
                        children: selected ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-pixel mb-2",
                                    style: {
                                        fontSize: 10,
                                        color: '#FFD700'
                                    },
                                    children: [
                                        selected.emoji,
                                        " ",
                                        selected.name
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/menu/page.tsx",
                                    lineNumber: 179,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-center gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatBadge, {
                                            label: "SPD",
                                            value: selected.speed,
                                            max: 1.5,
                                            color: "#5db85b"
                                        }, void 0, false, {
                                            fileName: "[project]/app/menu/page.tsx",
                                            lineNumber: 183,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatBadge, {
                                            label: "JMP",
                                            value: selected.jumpPower,
                                            max: 1.5,
                                            color: "#87CEEB"
                                        }, void 0, false, {
                                            fileName: "[project]/app/menu/page.tsx",
                                            lineNumber: 184,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/menu/page.tsx",
                                    lineNumber: 182,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/menu/page.tsx",
                            lineNumber: 178,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-pixel",
                            style: {
                                fontSize: 8,
                                color: '#CBD5E1'
                            },
                            children: "Pilih karaktermu di atas ↑"
                        }, void 0, false, {
                            fileName: "[project]/app/menu/page.tsx",
                            lineNumber: 188,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/menu/page.tsx",
                        lineNumber: 173,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelActionButton, {
                        normalSrc: "/ui/elements/btn_blue_normal.png",
                        pressedSrc: "/ui/elements/btn_blue_pressed.png",
                        fallbackClassName: "btn-pixel btn-pixel-purple",
                        disabled: !selected,
                        onClick: handleStart,
                        style: {
                            minWidth: 240,
                            padding: '15px 36px'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontSize: 'clamp(8px, 2vw, 12px)'
                            },
                            children: "▶ MULAI PERMAINAN"
                        }, void 0, false, {
                            fileName: "[project]/app/menu/page.tsx",
                            lineNumber: 206,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/menu/page.tsx",
                        lineNumber: 195,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-pixel mt-4",
                        style: {
                            fontSize: 7,
                            color: '#E0F2FE',
                            textShadow: '1px 1px 0 rgba(0,0,0,0.8)'
                        },
                        children: "Tekan ENTER setelah memilih karakter"
                    }, void 0, false, {
                        fileName: "[project]/app/menu/page.tsx",
                        lineNumber: 209,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/menu/page.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 w-full px-4 py-4",
                style: {
                    background: 'rgba(10,15,28,0.78)',
                    borderTop: '3px solid #3d8b37'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto grid max-w-2xl grid-cols-2 gap-3 md:grid-cols-4",
                    children: controls.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "font-pixel mb-1",
                                    style: {
                                        fontSize: 14
                                    },
                                    children: c.icon
                                }, void 0, false, {
                                    fileName: "[project]/app/menu/page.tsx",
                                    lineNumber: 229,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-pixel",
                                    style: {
                                        fontSize: 7,
                                        color: '#98FB98'
                                    },
                                    children: c.action
                                }, void 0, false, {
                                    fileName: "[project]/app/menu/page.tsx",
                                    lineNumber: 232,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-pixel mt-0.5",
                                    style: {
                                        fontSize: 6,
                                        color: '#CBD5E1'
                                    },
                                    children: c.key
                                }, void 0, false, {
                                    fileName: "[project]/app/menu/page.tsx",
                                    lineNumber: 235,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, i, true, {
                            fileName: "[project]/app/menu/page.tsx",
                            lineNumber: 228,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/app/menu/page.tsx",
                    lineNumber: 226,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/menu/page.tsx",
                lineNumber: 222,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/menu/page.tsx",
        lineNumber: 104,
        columnNumber: 5
    }, this);
}
_s1(MenuPage, "oNdmYlGlh17+sK9ikEHdITI1DXc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGame"]
    ];
});
_c1 = MenuPage;
function CharacterCard({ character, isSelected, isHovering, onSelect, onHover }) {
    const activeAnim = isSelected || isHovering ? 'run' : 'idle';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: onSelect,
        onMouseEnter: ()=>onHover(true),
        onMouseLeave: ()=>onHover(false),
        onTouchStart: ()=>onSelect(),
        className: `char-card flex w-full cursor-pointer flex-col items-center rounded-none px-5 py-6 transition-all ${isSelected ? 'selected' : ''}`,
        style: {
            outline: 'none'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-4 flex min-h-[180px] items-center justify-center",
                style: {
                    animation: isSelected ? 'float 2s ease-in-out infinite' : 'none'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PixelCharacter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    character: character,
                    scale: 3.75,
                    facing: "front",
                    animate: activeAnim
                }, void 0, false, {
                    fileName: "[project]/app/menu/page.tsx",
                    lineNumber: 284,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/menu/page.tsx",
                lineNumber: 278,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-pixel mb-2 text-center",
                style: {
                    fontSize: 10,
                    color: isSelected ? '#FFD700' : '#fff',
                    lineHeight: 1.6
                },
                children: [
                    character.emoji,
                    " ",
                    character.name
                ]
            }, void 0, true, {
                fileName: "[project]/app/menu/page.tsx",
                lineNumber: 293,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-pixel text-center",
                style: {
                    fontSize: 7,
                    color: '#CBD5E1',
                    lineHeight: 1.8
                },
                children: character.description
            }, void 0, false, {
                fileName: "[project]/app/menu/page.tsx",
                lineNumber: 305,
                columnNumber: 7
            }, this),
            isSelected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "font-pixel mt-3",
                style: {
                    fontSize: 8,
                    color: '#FFD700',
                    padding: '4px 8px',
                    border: '2px solid #FFD700',
                    background: 'rgba(241,196,15,0.12)'
                },
                children: "✓ DIPILIH"
            }, void 0, false, {
                fileName: "[project]/app/menu/page.tsx",
                lineNumber: 314,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/menu/page.tsx",
        lineNumber: 266,
        columnNumber: 5
    }, this);
}
_c2 = CharacterCard;
// ── STAT BADGE ────────────────────────────────
function StatBadge({ label, value, max, color }) {
    const pct = Math.min(100, Math.max(0, Math.round(value / max * 100)));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "text-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-pixel mb-1",
                style: {
                    fontSize: 7,
                    color: '#CBD5E1'
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/app/menu/page.tsx",
                lineNumber: 347,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    width: 60,
                    height: 8,
                    background: '#1a1a2e',
                    border: '2px solid #374151'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        width: `${pct}%`,
                        height: '100%',
                        background: color
                    }
                }, void 0, false, {
                    fileName: "[project]/app/menu/page.tsx",
                    lineNumber: 358,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/menu/page.tsx",
                lineNumber: 350,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/menu/page.tsx",
        lineNumber: 346,
        columnNumber: 5
    }, this);
}
_c3 = StatBadge;
// ── CONTROLS DATA ─────────────────────────────
const controls = [
    {
        icon: '⬅➡',
        action: 'GERAK',
        key: 'WASD · ←/→'
    },
    {
        icon: '⬆',
        action: 'LONCAT',
        key: 'W · ↑ · SPACE'
    },
    {
        icon: '💎',
        action: 'AMBIL',
        key: 'Sentuh Fragmen'
    },
    {
        icon: '📱',
        action: 'MOBILE',
        key: 'D-Pad Layar'
    }
];
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "PixelActionButton");
__turbopack_context__.k.register(_c1, "MenuPage");
__turbopack_context__.k.register(_c2, "CharacterCard");
__turbopack_context__.k.register(_c3, "StatBadge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/PixelCharacter.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PixelCharacter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * PixelCharacter.tsx
 * Renders a single animated frame from memori_pack_v2 sprite sheets
 * with CSS pixel-grid fallback if the image fails to load.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const SPRITE_MAP = {
    fico: {
        front: '/sprites/fico_capybara_front_sheet.png',
        side: '/sprites/fico_capybara_side_sheet.png',
        frames: 8,
        fallbackKind: 'fox'
    },
    oyen: {
        front: '/sprites/oyen_cat_front_sheet.png',
        side: '/sprites/oyen_cat_side_sheet.png',
        frames: 8,
        fallbackKind: 'cat'
    },
    kai: {
        front: '/sprites/kai_dino_front_sheet.png',
        side: '/sprites/kai_dino_side_sheet.png',
        frames: 8,
        fallbackKind: 'bunny'
    },
    // Alias kompatibilitas
    fox: {
        front: '/sprites/fico_capybara_front_sheet.png',
        side: '/sprites/fico_capybara_side_sheet.png',
        frames: 8,
        fallbackKind: 'fox'
    },
    cat: {
        front: '/sprites/oyen_cat_front_sheet.png',
        side: '/sprites/oyen_cat_side_sheet.png',
        frames: 8,
        fallbackKind: 'cat'
    },
    bunny: {
        front: '/sprites/kai_dino_front_sheet.png',
        side: '/sprites/kai_dino_side_sheet.png',
        frames: 8,
        fallbackKind: 'bunny'
    }
};
function PixelCharacter({ character, scale = 1, animate = 'idle', facing, className = '' }) {
    _s();
    const [failedSrc, setFailedSrc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [frameIndex, setFrameIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const size = Math.round(48 * scale);
    const entry = SPRITE_MAP[character.id] ?? SPRITE_MAP.fico;
    const resolvedFacing = facing ?? (animate === 'idle' ? 'front' : 'side');
    const spriteSrc = resolvedFacing === 'front' ? entry.front : entry.side;
    const isFailed = Boolean(failedSrc[spriteSrc]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PixelCharacter.useEffect": ()=>{
            if (isFailed || entry.frames <= 1) return;
            const intervalMs = animate === 'run' ? 110 : animate === 'idle' ? 220 : 160;
            const timer = setInterval({
                "PixelCharacter.useEffect.timer": ()=>{
                    setFrameIndex({
                        "PixelCharacter.useEffect.timer": (prev)=>(prev + 1) % entry.frames
                    }["PixelCharacter.useEffect.timer"]);
                }
            }["PixelCharacter.useEffect.timer"], intervalMs);
            return ({
                "PixelCharacter.useEffect": ()=>clearInterval(timer)
            })["PixelCharacter.useEffect"];
        }
    }["PixelCharacter.useEffect"], [
        animate,
        entry.frames,
        isFailed
    ]);
    const bgPosX = entry.frames > 1 ? `${frameIndex / (entry.frames - 1) * 100}%` : '0%';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `relative inline-flex items-center justify-center select-none ${className}`,
        style: {
            width: size,
            height: size,
            imageRendering: 'pixelated'
        },
        children: !isFailed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: spriteSrc,
                    alt: character.name ?? character.id,
                    onError: ()=>setFailedSrc((prev)=>({
                                ...prev,
                                [spriteSrc]: true
                            })),
                    draggable: false,
                    className: "sr-only"
                }, void 0, false, {
                    fileName: "[project]/components/PixelCharacter.tsx",
                    lineNumber: 115,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    role: "img",
                    "aria-label": character.name ?? character.id,
                    style: {
                        width: '100%',
                        height: '100%',
                        backgroundImage: `url("${spriteSrc}")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: `${entry.frames * 100}% 100%`,
                        backgroundPosition: `${bgPosX} 0%`,
                        imageRendering: 'pixelated'
                    }
                }, void 0, false, {
                    fileName: "[project]/components/PixelCharacter.tsx",
                    lineNumber: 125,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/PixelCharacter.tsx",
            lineNumber: 113,
            columnNumber: 9
        }, this) : entry.fallbackKind === 'cat' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CatSprite, {
            color: character.color,
            accent: character.accentColor,
            scale: scale
        }, void 0, false, {
            fileName: "[project]/components/PixelCharacter.tsx",
            lineNumber: 140,
            columnNumber: 9
        }, this) : entry.fallbackKind === 'bunny' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BunnySprite, {
            color: character.color,
            accent: character.accentColor,
            scale: scale
        }, void 0, false, {
            fileName: "[project]/components/PixelCharacter.tsx",
            lineNumber: 142,
            columnNumber: 9
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FoxSprite, {
            color: character.color,
            accent: character.accentColor,
            scale: scale
        }, void 0, false, {
            fileName: "[project]/components/PixelCharacter.tsx",
            lineNumber: 144,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/PixelCharacter.tsx",
        lineNumber: 104,
        columnNumber: 5
    }, this);
}
_s(PixelCharacter, "wHPnPMdTs5HQMtQTQhthOZS9rME=");
_c = PixelCharacter;
// ── SHARED HELPERS ───────────────────────────
const PX = (n, scale)=>n * scale;
_c1 = PX;
const cell = (x, y, w, h, color, scale)=>({
        position: 'absolute',
        left: PX(x, scale),
        top: PX(y, scale),
        width: PX(w, scale),
        height: PX(h, scale),
        background: color,
        imageRendering: 'pixelated'
    });
// ── FOX SPRITE (Fallback) ────────────────────
function FoxSprite({ color, accent, scale }) {
    const s = scale;
    const dark = '#8B3A0F';
    const white = '#FFF5E0';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            position: 'relative',
            width: PX(48, s),
            height: PX(48, s)
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(8, 4, 8, 10, color, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 184,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(32, 4, 8, 10, color, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 185,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(10, 6, 4, 6, accent, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 186,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(34, 6, 4, 6, accent, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 187,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(8, 12, 32, 20, color, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 188,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(14, 24, 20, 8, white, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 189,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(14, 16, 6, 6, dark, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 190,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(28, 16, 6, 6, dark, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 191,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(16, 17, 2, 2, white, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 192,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(30, 17, 2, 2, white, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 193,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(22, 26, 4, 3, dark, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 194,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(10, 32, 28, 14, color, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 195,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(36, 28, 8, 18, color, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 196,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(37, 36, 7, 10, white, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 197,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(12, 44, 8, 4, dark, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(28, 44, 8, 4, dark, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 199,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(16, 34, 16, 8, white, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 200,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/PixelCharacter.tsx",
        lineNumber: 183,
        columnNumber: 5
    }, this);
}
_c2 = FoxSprite;
// ── CAT SPRITE (Fallback) ────────────────────
function CatSprite({ color, accent, scale }) {
    const s = scale;
    const dark = '#3A1A5A';
    const white = '#F0E0FF';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            position: 'relative',
            width: PX(48, s),
            height: PX(48, s)
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(10, 2, 6, 12, color, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 220,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(32, 2, 6, 12, color, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 221,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(11, 4, 4, 7, accent, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 222,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(33, 4, 4, 7, accent, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 223,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(6, 12, 36, 18, color, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 224,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(8, 20, 10, 8, white, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 225,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(30, 20, 10, 8, white, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 226,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(13, 15, 8, 8, dark, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 227,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(27, 15, 8, 8, dark, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 228,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(15, 17, 4, 4, '#00FFAA', s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(29, 17, 4, 4, '#00FFAA', s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 230,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(14, 16, 2, 2, white, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 231,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(28, 16, 2, 2, white, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(22, 24, 4, 3, '#FF69B4', s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 233,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(4, 24, 10, 1, dark, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 234,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(34, 24, 10, 1, dark, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 235,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(8, 30, 32, 14, color, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 236,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(14, 32, 20, 10, white, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 237,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(0, 32, 10, 6, color, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 238,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(0, 36, 8, 4, accent, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 239,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(10, 42, 8, 4, dark, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 240,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(30, 42, 8, 4, dark, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 241,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/PixelCharacter.tsx",
        lineNumber: 219,
        columnNumber: 5
    }, this);
}
_c3 = CatSprite;
// ── BUNNY SPRITE (Fallback) ──────────────────
function BunnySprite({ color, accent, scale }) {
    const s = scale;
    const dark = '#2a4a2a';
    const white = '#F0FFF0';
    const pink = '#FFB6C1';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            position: 'relative',
            width: PX(48, s),
            height: PX(48, s)
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(13, 0, 7, 20, color, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 262,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(28, 0, 7, 20, color, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 263,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(14, 2, 5, 15, pink, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 264,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(29, 2, 5, 15, pink, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 265,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(8, 16, 32, 20, color, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 266,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(8, 24, 10, 8, pink, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 267,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(30, 24, 10, 8, pink, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 268,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(14, 20, 6, 6, dark, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 269,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(28, 20, 6, 6, dark, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 270,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(16, 21, 2, 2, white, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 271,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(30, 21, 2, 2, white, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 272,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(22, 28, 4, 3, pink, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 273,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(8, 34, 32, 12, color, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 274,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(13, 35, 22, 10, white, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 275,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(36, 32, 10, 10, white, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 276,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(10, 44, 10, 4, accent, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 277,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: cell(28, 44, 10, 4, accent, s)
            }, void 0, false, {
                fileName: "[project]/components/PixelCharacter.tsx",
                lineNumber: 278,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/PixelCharacter.tsx",
        lineNumber: 261,
        columnNumber: 5
    }, this);
}
_c4 = BunnySprite;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "PixelCharacter");
__turbopack_context__.k.register(_c1, "PX");
__turbopack_context__.k.register(_c2, "FoxSprite");
__turbopack_context__.k.register(_c3, "CatSprite");
__turbopack_context__.k.register(_c4, "BunnySprite");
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
function SunnyLandBackground({ variant = 'title', skyOnly = false, animateAtmosphere = true, className = '' }) {
    _s();
    const [failedAssets, setFailedAssets] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [elapsed, setElapsed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [baseFrame, setBaseFrame] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `pointer-events-none absolute inset-0 select-none overflow-hidden ${className}`,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0",
                style: {
                    background: 'linear-gradient(180deg, #4fc3f7 0%, #81d4fa 52%, #b9f6ca 100%)'
                }
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this),
            !bgFailed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: bgSrc,
                alt: "",
                onError: ()=>handleError(bgSrc),
                className: "absolute inset-0 h-full w-full object-cover [image-rendering:pixelated]"
            }, void 0, false, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 121,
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
                        lineNumber: 145,
                        columnNumber: 13
                    }, this)
                }, cloud.id, false, {
                    fileName: "[project]/components/SunnyLandBackground.tsx",
                    lineNumber: 133,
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
                        lineNumber: 172,
                        columnNumber: 17
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PixelBirdFallback, {
                        frame: frame
                    }, void 0, false, {
                        fileName: "[project]/components/SunnyLandBackground.tsx",
                        lineNumber: 184,
                        columnNumber: 17
                    }, this)
                }, bird.id, false, {
                    fileName: "[project]/components/SunnyLandBackground.tsx",
                    lineNumber: 158,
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
                lineNumber: 192,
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
                        lineNumber: 203,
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
                                lineNumber: 216,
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
                                lineNumber: 220,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/SunnyLandBackground.tsx",
                        lineNumber: 215,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 202,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SunnyLandBackground.tsx",
        lineNumber: 106,
        columnNumber: 5
    }, this);
}
_s(SunnyLandBackground, "oCvhMNbB/11E7+CO1UlmVRaiYYg=");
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
                lineNumber: 244,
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
                lineNumber: 245,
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
                lineNumber: 247,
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
                lineNumber: 248,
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
                lineNumber: 249,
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
                lineNumber: 250,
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
                lineNumber: 251,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SunnyLandBackground.tsx",
        lineNumber: 235,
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
                lineNumber: 262,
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
                lineNumber: 264,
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
                        lineNumber: 268,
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
                        lineNumber: 269,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SunnyLandBackground.tsx",
                lineNumber: 267,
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
                        lineNumber: 273,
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
                        lineNumber: 274,
                        columnNumber: 11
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
        lineNumber: 260,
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
"[project]/contexts/GameContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CHARACTERS",
    ()=>CHARACTERS,
    "GameProvider",
    ()=>GameProvider,
    "MEMORY_FRAGMENTS",
    ()=>MEMORY_FRAGMENTS,
    "useGame",
    ()=>useGame
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
/**
 * GameContext.tsx
 * Global state management for the Pixel Game: Memori & Ingatan
 * Stores selected character, collected memories, and final score.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
const CHARACTERS = [
    {
        id: 'fico',
        name: 'Fico Capybara',
        description: 'Tenang & lincah. Menjelajahi Sunny Land demi menyatukan kenangan.',
        color: '#A97142',
        accentColor: '#FFD700',
        speed: 1.15,
        jumpPower: 1.1,
        emoji: '🦫'
    },
    {
        id: 'oyen',
        name: 'Oyen Cat',
        description: 'Gesit & penuh rasa ingin tahu. Menemukan ingatan di balik rintangan.',
        color: '#F48C24',
        accentColor: '#FFF3B0',
        speed: 1.25,
        jumpPower: 1.15,
        emoji: '🐱'
    },
    {
        id: 'kai',
        name: 'Kai Dino',
        description: 'Kuat & berani. Menghadapi monster penjaga ingatan dengan mantap.',
        color: '#3BB273',
        accentColor: '#FF595E',
        speed: 1.0,
        jumpPower: 1.25,
        emoji: '🦖'
    }
];
const MEMORY_FRAGMENTS = [
    {
        id: 1,
        text: 'Suara tawa di sore hari…',
        color: '#FFD700',
        points: 10
    },
    {
        id: 2,
        text: 'Aroma hujan pertama musim semi…',
        color: '#87CEEB',
        points: 10
    },
    {
        id: 3,
        text: 'Genggaman tangan yang hangat…',
        color: '#FF69B4',
        points: 15
    },
    {
        id: 4,
        text: 'Lagu yang dinyanyikan ibu…',
        color: '#DDA0DD',
        points: 15
    },
    {
        id: 5,
        text: 'Cahaya matahari di bawah pohon…',
        color: '#FFA500',
        points: 20
    },
    {
        id: 6,
        text: 'Rasa kue buatan nenek…',
        color: '#F4A460',
        points: 20
    },
    {
        id: 7,
        text: 'Malam bintang bersama sahabat…',
        color: '#9370DB',
        points: 25
    },
    {
        id: 8,
        text: 'Janji yang tak terlupakan…',
        color: '#FF4500',
        points: 30
    }
];
// =============================================
// CONTEXT
// =============================================
const GameContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function GameProvider({ children }) {
    _s();
    const [selectedCharacter, setSelectedCharacterState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [gameResult, setGameResultState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const setSelectedCharacter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameProvider.useCallback[setSelectedCharacter]": (char)=>{
            setSelectedCharacterState(char);
        }
    }["GameProvider.useCallback[setSelectedCharacter]"], []);
    const setGameResult = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameProvider.useCallback[setGameResult]": (result)=>{
            setGameResultState(result);
        }
    }["GameProvider.useCallback[setGameResult]"], []);
    const resetGame = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GameProvider.useCallback[resetGame]": ()=>{
            setGameResultState(null);
        }
    }["GameProvider.useCallback[resetGame]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GameContext.Provider, {
        value: {
            selectedCharacter,
            setSelectedCharacter,
            gameResult,
            setGameResult,
            resetGame
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/contexts/GameContext.tsx",
        lineNumber: 127,
        columnNumber: 5
    }, this);
}
_s(GameProvider, "lq/e7b61APh5ycFy05rlb3r9J1g=");
_c = GameProvider;
function useGame() {
    _s1();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(GameContext);
    if (!ctx) throw new Error('useGame must be used inside <GameProvider>');
    return ctx;
}
_s1(useGame, "/dMy7t63NXD4eYACoT93CePwGrg=");
var _c;
__turbopack_context__.k.register(_c, "GameProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
"[project]/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_1bze9u1-7gy_t._.js.map