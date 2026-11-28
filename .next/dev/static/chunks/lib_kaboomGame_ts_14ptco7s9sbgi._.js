(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/kaboomGame.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GAME_H",
    ()=>GAME_H,
    "GAME_W",
    ()=>GAME_W,
    "MAX_HP",
    ()=>MAX_HP,
    "initKaboomGame",
    ()=>initKaboomGame
]);
/**
 * lib/kaboomGame.ts
 * Gameplay Kaboom.js (platformer 2D) memakai aset memori_pack_v2.
 *
 * - Lokasi aset dicari otomatis (public/sprites/*, public/tilesets/*, dll) sehingga
 *   struktur folder yang berbeda tetap terbaca. Jika background tidak ditemukan,
 *   dipakai latar cadangan (langit + rumput) dan peringatan tampil di console.
 * - Dunia 2400px (5 layar), kamera mengikuti pemain. Resolusi game tetap 480x360
 *   (sesuai game_bg.png); ukuran tampilan diatur CSS di KaboomCanvas.
 * - Kontrol: A/D atau panah = gerak, SPACE/W/Atas = lompat, F = serang pedang.
 *   Event touch: game_left, game_right, game_stop_h, game_jump, game_attack.
 * - Pause lewat event window "game_set_paused" (detail: boolean).
 *
 * Dibuat untuk kaboom@3000.x
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$kaboom$2f$dist$2f$kaboom$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/kaboom/dist/kaboom.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/contexts/GameContext.tsx [app-client] (ecmascript)");
;
;
const GAME_W = 480;
const GAME_H = 360;
const W = GAME_W;
const H = GAME_H;
const WORLD_W = 2400;
const GROUND_Y = 296; // garis tanah pada game_bg.png (480x360)
const MAX_HP = 5;
const ATTACK_COOLDOWN = 0.35;
const ATTACK_REACH = 60; // jarak serang di depan pemain (px dunia)
const KAI = {
    base: 'kai_dino',
    speed: 230,
    jump: 540
}; // cepat
const OYEN = {
    base: 'oyen_cat',
    speed: 200,
    jump: 640
}; // lompat tinggi
const FICO = {
    base: 'fico_capybara',
    speed: 210,
    jump: 540
}; // seimbang
const STATS = {
    kai: KAI,
    bunny: KAI,
    oyen: OYEN,
    cat: OYEN,
    fico: FICO,
    fox: FICO
};
const GEM_ANIMS = [
    'kenangan',
    'memori',
    'ingatan',
    'kisah'
];
const PLATFORMS = [
    {
        x: 480,
        y: 210,
        w: 120
    },
    {
        x: 800,
        y: 210,
        w: 120
    },
    {
        x: 1020,
        y: 140,
        w: 140
    },
    {
        x: 1500,
        y: 210,
        w: 140
    },
    {
        x: 1800,
        y: 210,
        w: 120
    },
    {
        x: 2000,
        y: 140,
        w: 140
    }
];
// 8 slot serpihan (pusat gem)
const FRAG_SLOTS = [
    {
        x: 260,
        y: GROUND_Y - 34
    },
    {
        x: 540,
        y: 210 - 26
    },
    {
        x: 860,
        y: 210 - 26
    },
    {
        x: 1090,
        y: 140 - 26
    },
    {
        x: 1400,
        y: GROUND_Y - 34
    },
    {
        x: 1570,
        y: 210 - 26
    },
    {
        x: 2070,
        y: 140 - 26
    },
    {
        x: 2280,
        y: GROUND_Y - 34
    }
];
// frame: 0 batu, 1 semak berduri, 2 blok akar
const OBSTACLES = [
    {
        x: 400,
        f: 0
    },
    {
        x: 700,
        f: 1
    },
    {
        x: 1250,
        f: 2
    },
    {
        x: 1700,
        f: 0
    },
    {
        x: 1960,
        f: 1
    },
    {
        x: 2200,
        f: 2
    }
];
// hp = jumlah pukulan, reward = poin saat dikalahkan
const ENEMIES = [
    {
        kind: 'mon1',
        size: 48,
        minX: 930,
        maxX: 1160,
        speed: 50,
        hp: 1,
        reward: 50
    },
    {
        kind: 'mon2',
        size: 64,
        minX: 1620,
        maxX: 1900,
        speed: 40,
        hp: 2,
        reward: 100
    }
];
// ── PENCARI ASET ──────────────────────────────────────────────
const BLANK_PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
function candidateDirs(kind) {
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
/** Cari file pada beberapa folder umum; kembalikan URL pertama yang ada. */ async function findAsset(kind, files) {
    for (const dir of candidateDirs(kind)){
        for (const f of files){
            const url = `${dir}/${f}`.replace(/\/{2,}/g, '/');
            if (await exists(url)) return url;
        }
    }
    console.warn(`[Memori] Aset tidak ditemukan: ${files.join(' | ')} (folder dicoba: ${candidateDirs(kind).join(', ')})`);
    return null;
}
async function initKaboomGame(canvas, character, cb) {
    const stats = STATS[character.id] ?? KAI;
    const frags = __TURBOPACK__imported__module__$5b$project$5d2f$contexts$2f$GameContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MEMORY_FRAGMENTS"].slice(0, FRAG_SLOTS.length);
    // cari semua aset lebih dulu (paralel)
    const [bgUrl, playerUrl, mon1Url, mon2Url, obstacleUrl, gemUrl] = await Promise.all([
        findAsset('backgrounds', [
            'game_bg.png',
            'game_bg_480x360.png',
            'game_bg_960x720.png'
        ]),
        findAsset('characters', [
            `${stats.base}_side_sheet.png`
        ]),
        findAsset('monsters', [
            'monster_1_semak_batu_sheet.png'
        ]),
        findAsset('monsters', [
            'monster_2_penjaga_lumut_sheet.png'
        ]),
        findAsset('obstacles', [
            'obstacles_sheet.png'
        ]),
        findAsset('items', [
            'serpihan_kenangan_sheet.png'
        ])
    ]);
    const k = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$kaboom$2f$dist$2f$kaboom$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        canvas,
        width: W,
        height: H,
        scale: 1,
        pixelDensity: 1,
        crisp: true,
        background: [
            110,
            198,
            255
        ],
        global: false,
        debug: false
    });
    // ── ASET ────────────────────────────────────────────────────
    if (bgUrl) k.loadSprite('bg', bgUrl);
    k.loadSprite('player', playerUrl ?? BLANK_PNG, {
        sliceX: 8,
        anims: {
            idle: {
                from: 0,
                to: 1,
                loop: true,
                speed: 2
            },
            walk: {
                from: 2,
                to: 5,
                loop: true,
                speed: 10
            },
            jumpUp: {
                from: 6,
                to: 6
            },
            jumpFall: {
                from: 7,
                to: 7
            }
        }
    });
    const monAnims = {
        idle: {
            from: 0,
            to: 1,
            loop: true,
            speed: 3
        },
        attack: {
            from: 2,
            to: 4,
            speed: 8
        },
        hit: {
            from: 5,
            to: 5
        },
        dead: {
            from: 6,
            to: 8,
            speed: 6
        }
    };
    k.loadSprite('mon1', mon1Url ?? BLANK_PNG, {
        sliceX: 9,
        anims: monAnims
    });
    k.loadSprite('mon2', mon2Url ?? BLANK_PNG, {
        sliceX: 9,
        anims: monAnims
    });
    k.loadSprite('obstacles', obstacleUrl ?? BLANK_PNG, {
        sliceX: 3
    });
    k.loadSprite('gems', gemUrl ?? BLANK_PNG, {
        sliceX: 16,
        anims: {
            kenangan: {
                from: 0,
                to: 3,
                loop: true,
                speed: 6
            },
            memori: {
                from: 4,
                to: 7,
                loop: true,
                speed: 6
            },
            ingatan: {
                from: 8,
                to: 11,
                loop: true,
                speed: 6
            },
            kisah: {
                from: 12,
                to: 15,
                loop: true,
                speed: 6
            }
        }
    });
    // ── LISTENER WINDOW (touch + pause) ─────────────────────────
    let leftUntil = 0;
    let rightUntil = 0;
    let jumpRequest = null;
    let attackRequest = null;
    const onLeft = ()=>{
        leftUntil = k.time() + 0.1;
    };
    const onRight = ()=>{
        rightUntil = k.time() + 0.1;
    };
    const onStopH = ()=>{
        leftUntil = 0;
        rightUntil = 0;
    };
    const onJump = ()=>jumpRequest?.();
    const onAttack = ()=>attackRequest?.();
    const onPause = (e)=>{
        k.debug.paused = Boolean(e.detail);
    };
    window.addEventListener('game_left', onLeft);
    window.addEventListener('game_right', onRight);
    window.addEventListener('game_stop_h', onStopH);
    window.addEventListener('game_jump', onJump);
    window.addEventListener('game_attack', onAttack);
    window.addEventListener('game_set_paused', onPause);
    // ── SCENE ───────────────────────────────────────────────────
    k.scene('main', ()=>{
        k.setGravity(1200);
        let hp = MAX_HP;
        let score = 0;
        const collected = [];
        let playTime = 0;
        let ended = false;
        let facing = 1;
        let invincibleUntil = 0;
        let knockUntil = 0;
        let knockDir = 0;
        let lastAttack = -10;
        let prevY = GROUND_Y;
        let rising = false;
        let falling = false;
        // ── LATAR ─────────────────────────────────────────────────
        if (bgUrl) {
            for(let i = 0; i * W < WORLD_W; i++){
                k.add([
                    k.sprite('bg', {
                        width: W,
                        height: H
                    }),
                    k.pos(i * W, 0),
                    k.z(-100)
                ]);
            }
        } else {
            // cadangan bila game_bg.png tidak ditemukan
            k.add([
                k.rect(WORLD_W, GROUND_Y),
                k.pos(0, 0),
                k.color(110, 198, 255),
                k.z(-100)
            ]);
            k.add([
                k.rect(WORLD_W, H - GROUND_Y),
                k.pos(0, GROUND_Y),
                k.color(141, 110, 99),
                k.z(-100)
            ]);
            k.add([
                k.rect(WORLD_W, 8),
                k.pos(0, GROUND_Y),
                k.color(92, 184, 91),
                k.z(-99)
            ]);
        }
        // tanah & dinding tak terlihat
        k.add([
            k.rect(WORLD_W + 400, 200),
            k.pos(-200, GROUND_Y),
            k.area(),
            k.body({
                isStatic: true
            }),
            k.opacity(0),
            'ground'
        ]);
        k.add([
            k.rect(40, 1000),
            k.pos(-40, -500),
            k.area(),
            k.body({
                isStatic: true
            }),
            k.opacity(0)
        ]);
        k.add([
            k.rect(40, 1000),
            k.pos(WORLD_W, -500),
            k.area(),
            k.body({
                isStatic: true
            }),
            k.opacity(0)
        ]);
        // platform satu arah
        PLATFORMS.forEach((p)=>{
            k.add([
                k.rect(p.w, 14),
                k.pos(p.x, p.y),
                k.area(),
                k.body({
                    isStatic: true
                }),
                k.color(141, 110, 99),
                k.outline(2, k.rgb(43, 33, 64)),
                'platform',
                'soft'
            ]);
            k.add([
                k.rect(p.w, 5),
                k.pos(p.x, p.y),
                k.color(140, 240, 96),
                k.z(1)
            ]);
        });
        // rintangan
        OBSTACLES.forEach((o)=>{
            k.add([
                k.sprite('obstacles', {
                    frame: o.f
                }),
                k.pos(o.x, GROUND_Y + 1),
                k.anchor('bot'),
                k.scale(1.5),
                k.area(),
                'obstacle'
            ]);
        });
        // serpihan kenangan
        frags.forEach((frag, i)=>{
            const s = FRAG_SLOTS[i];
            const g = k.add([
                k.sprite('gems', {
                    anim: GEM_ANIMS[i % 4]
                }),
                k.pos(s.x, s.y),
                k.anchor('center'),
                k.scale(2),
                k.area(),
                k.z(5),
                'fragment',
                {
                    frag,
                    baseY: s.y,
                    phase: i
                }
            ]);
            g.onUpdate(()=>{
                g.pos.y = g.baseY + Math.sin(k.time() * 3 + g.phase) * 4;
            });
        });
        // monster patroli
        ENEMIES.forEach((m)=>{
            const e = k.add([
                k.sprite(m.kind, {
                    anim: 'idle'
                }),
                k.pos((m.minX + m.maxX) / 2, GROUND_Y + 1),
                k.anchor('bot'),
                k.area(),
                k.z(4),
                'enemy',
                {
                    dir: -1,
                    minX: m.minX,
                    maxX: m.maxX,
                    speed: m.speed,
                    dead: false,
                    hitH: m.size,
                    hp: m.hp,
                    reward: m.reward
                }
            ]);
            e.onUpdate(()=>{
                if (e.dead || ended) return;
                e.pos.x += e.dir * e.speed * k.dt();
                if (e.pos.x < e.minX) e.dir = 1;
                if (e.pos.x > e.maxX) e.dir = -1;
                e.flipX = e.dir > 0; // sprite monster menghadap kiri
            });
        });
        // pemain
        const player = k.add([
            k.sprite('player', {
                anim: 'idle'
            }),
            k.pos(80, GROUND_Y),
            k.anchor('bot'),
            k.scale(2),
            k.area(),
            k.body({
                jumpForce: stats.jump
            }),
            k.opacity(1),
            k.z(10),
            'player'
        ]);
        prevY = player.pos.y;
        // ── HELPER ────────────────────────────────────────────────
        const result = ()=>({
                score,
                collected: [
                    ...collected
                ],
                total: frags.length,
                timeElapsed: Math.round(playTime)
            });
        const finish = (win)=>{
            if (ended) return;
            ended = true;
            player.opacity = 1;
            if (win) {
                player.play('idle');
                player.jump(420);
                k.wait(1.1, ()=>cb.onGameComplete(result()));
            } else {
                k.wait(0.6, ()=>cb.onGameOver?.(result()));
            }
        };
        const floatText = (txt, x, y, col)=>{
            k.add([
                k.text(txt, {
                    size: 12
                }),
                k.pos(x, y),
                k.anchor('center'),
                k.color(...col),
                k.z(50),
                k.lifespan(0.8, {
                    fade: 0.3
                }),
                k.move(k.UP, 40)
            ]);
        };
        const hurt = (fromX)=>{
            if (ended || k.time() < invincibleUntil) return;
            hp -= 1;
            cb.onHpChange?.(hp, MAX_HP);
            invincibleUntil = k.time() + 1.4;
            knockDir = player.pos.x < fromX ? -1 : 1;
            knockUntil = k.time() + 0.22;
            if (player.isGrounded()) player.jump(320);
            k.shake(5);
            if (hp <= 0) finish(false);
        };
        const damageEnemy = (e, dmg, push)=>{
            if (e.dead) return;
            e.hp -= dmg;
            e.play('hit');
            if (e.hp > 0) {
                e.pos.x += push * 14;
                k.wait(0.25, ()=>{
                    if (e.exists() && !e.dead) e.play('idle');
                });
                return;
            }
            e.dead = true;
            k.wait(0.2, ()=>{
                if (e.exists()) e.play('dead');
            });
            k.wait(0.9, ()=>{
                if (e.exists()) k.destroy(e);
            });
            score += e.reward;
            cb.onScoreChange(score);
            floatText(`+${e.reward}`, e.pos.x, e.pos.y - e.hitH, [
                255,
                255,
                255
            ]);
        };
        // ── AKSI: LOMPAT & SERANG ─────────────────────────────────
        const tryJump = ()=>{
            if (ended) return;
            if (player.isGrounded()) player.jump();
        };
        jumpRequest = tryJump;
        [
            'space',
            'up',
            'w'
        ].forEach((key)=>k.onKeyPress(key, tryJump));
        const tryAttack = ()=>{
            if (ended) return;
            const now = k.time();
            if (now < lastAttack + ATTACK_COOLDOWN) return;
            lastAttack = now;
            const px = player.pos.x;
            const py = player.pos.y;
            // efek tebasan pedang (3 garis)
            for(let i = 0; i < 3; i++){
                k.add([
                    k.rect(26, 4),
                    k.pos(px + facing * (34 + i * 4), py - 26 + (i - 1) * 14),
                    k.rotate(facing * (-35 + i * 35)),
                    k.anchor('center'),
                    k.color(255, 255, 255),
                    k.opacity(0.95),
                    k.z(20),
                    k.lifespan(0.18, {
                        fade: 0.12
                    })
                ]);
            }
            // kena monster di depan?
            k.get('enemy').forEach((e)=>{
                if (e.dead) return;
                const dx = (e.pos.x - px) * facing; // positif = di depan pemain
                if (dx > -10 && dx < ATTACK_REACH + e.hitH * 0.5 && Math.abs(e.pos.y - py) < 50) {
                    damageEnemy(e, 1, facing);
                }
            });
        };
        attackRequest = tryAttack;
        k.onKeyPress('f', tryAttack);
        // platform satu arah
        if (typeof player.onBeforePhysicsResolve === 'function') {
            player.onBeforePhysicsResolve((collision)=>{
                const t = collision.target;
                if (t && t.is && t.is('soft')) {
                    const feetAbove = player.pos.y <= t.pos.y + 8;
                    if (rising || !feetAbove) collision.preventResolution();
                }
            });
        }
        // ── TABRAKAN ──────────────────────────────────────────────
        player.onCollide('fragment', (g)=>{
            if (g.taken || ended) return;
            g.taken = true;
            k.destroy(g);
            const pts = g.frag.points ?? 100;
            score += pts;
            collected.push(g.frag);
            cb.onScoreChange(score);
            cb.onMemoryCollect(g.frag);
            floatText(`+${pts}`, g.pos.x, g.pos.y - 14, [
                255,
                214,
                0
            ]);
            if (collected.length >= frags.length) finish(true);
        });
        player.onCollide('obstacle', (o)=>hurt(o.pos.x));
        player.onCollide('enemy', (e)=>{
            if (e.dead || ended) return;
            const stomp = falling && player.pos.y <= e.pos.y - e.hitH * 0.5;
            if (stomp) {
                damageEnemy(e, 1, 0);
                player.jump(380);
            } else {
                hurt(e.pos.x);
            }
        });
        // ── LOOP UTAMA ────────────────────────────────────────────
        k.onUpdate(()=>{
            const now = k.time();
            falling = player.pos.y > prevY + 0.01;
            rising = player.pos.y < prevY - 0.01;
            prevY = player.pos.y;
            k.camPos(Math.min(Math.max(player.pos.x, W / 2), WORLD_W - W / 2), H / 2);
            if (ended) return;
            playTime += k.dt();
            let dir = 0;
            if (k.isKeyDown('left') || k.isKeyDown('a') || now < leftUntil) dir -= 1;
            if (k.isKeyDown('right') || k.isKeyDown('d') || now < rightUntil) dir += 1;
            const knocked = now < knockUntil;
            player.move(knocked ? knockDir * 170 : dir * stats.speed, 0);
            if (dir !== 0 && !knocked) facing = dir;
            player.flipX = facing < 0;
            const grounded = player.isGrounded();
            const want = !grounded ? falling ? 'jumpFall' : 'jumpUp' : dir !== 0 ? 'walk' : 'idle';
            if (player.curAnim() !== want) player.play(want);
            player.opacity = now < invincibleUntil ? Math.floor(now * 14) % 2 ? 0.35 : 1 : 1;
        });
        cb.onHpChange?.(hp, MAX_HP);
    });
    k.go('main');
    // ── CLEANUP ─────────────────────────────────────────────────
    return ()=>{
        window.removeEventListener('game_left', onLeft);
        window.removeEventListener('game_right', onRight);
        window.removeEventListener('game_stop_h', onStopH);
        window.removeEventListener('game_jump', onJump);
        window.removeEventListener('game_attack', onAttack);
        window.removeEventListener('game_set_paused', onPause);
        try {
            k.quit?.();
        } catch  {
        /* ignore */ }
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=lib_kaboomGame_ts_14ptco7s9sbgi._.js.map