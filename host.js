// 《野菩薩》主持人流程控台 (DM Flow Master)
// 專業雙甲板 Web Audio 混音引擎 × 離線快取預載 × 手機帶場最佳化

const FLOW_FOLDER = "流程歌单";
const AUDIO_CACHE_NAME = "yps-host-audio-v3";

// 13 幕主流程清單（音檔已統一響度平衡與 192kbps 輕量化）
const MAIN_STAGES = [
  {
    id: "stage-00",
    category: "main",
    stageNum: "00",
    stageName: "野菩薩演繹",
    title: "情天情海",
    artist: "杜薇、马晓灿",
    file: "00.野菩薩演繹-杜薇、马晓灿 - 情天情海.mp3",
    duration: "02:31",
    durationSec: 151.0,
    sceneTag: "沉浸開場・演繹底噪",
    coverImg: "cover/shengxia.jpg"
  },
  {
    id: "stage-01",
    category: "main",
    stageNum: "01",
    stageName: "候場入座",
    title: "飞鸟各投林",
    artist: "林雨申",
    file: "01.候場-林雨申 - 飞鸟各投林.mp3",
    duration: "03:03",
    durationSec: 183.5,
    sceneTag: "迎賓暖場・落座破冰",
    coverImg: "cover/dingzi.jpg"
  },
  {
    id: "stage-02",
    category: "main",
    stageNum: "02",
    stageName: "序幕",
    title: "The Last Buddha",
    artist: "Anti-General",
    file: "02.序幕-Anti-General - The Last Buddha.mp3",
    duration: "05:36",
    durationSec: 336.0,
    sceneTag: "世界觀建立・震撼序章",
    coverImg: "cover/guixiang.jpg"
  },
  {
    id: "stage-03",
    category: "main",
    stageNum: "03",
    stageName: "第一幕",
    title: "In Course Of The Miraculous Live (Part 1)",
    artist: "惘闻",
    file: "03.第一幕-惘闻 - In Course Of The Miraculous Live (Part1).mp3",
    duration: "11:44",
    durationSec: 704.5,
    sceneTag: "第一幕閱讀・初次了解",
    coverImg: "cover/meimeng.jpg"
  },
  {
    id: "stage-04",
    category: "main",
    stageNum: "04",
    stageName: "第二幕",
    title: "Burning Fireplace with Crackling Fire Sounds",
    artist: "Sleepy Times",
    file: "04.第二幕-Sleepy Times - Burning Fireplace with Crackling Fire Sounds, Pt_ 16.mp3",
    duration: "02:26",
    durationSec: 146.9,
    sceneTag: "火光白噪音・環境氛圍",
    coverImg: "cover/shengtun.jpg"
  },
  {
    id: "stage-05",
    category: "main",
    stageNum: "05",
    stageName: "第三幕",
    title: "Ágúst",
    artist: "Ólafur Arnalds",
    file: "05.第三幕-Ólafur Arnalds - Ágúst.mp3",
    duration: "03:06",
    durationSec: 186.1,
    sceneTag: "第三幕深層閱讀・線索推動",
    coverImg: "cover/yuanwang.jpg"
  },
  {
    id: "stage-06",
    category: "main",
    stageNum: "06",
    stageName: "第四幕",
    title: "Love and Glory",
    artist: "Ólafur Arnalds & Nils Frahm",
    file: "06.第四幕-Ólafur Arnalds _ Nils Frahm - Love and Glory.mp3",
    duration: "05:26",
    durationSec: 326.8,
    sceneTag: "命運交織・暗潮洶湧",
    coverImg: "cover/yinping.jpg"
  },
  {
    id: "stage-07",
    category: "main",
    stageNum: "07",
    stageName: "第五幕",
    title: "This Place Is a Shelter",
    artist: "Ólafur Arnalds",
    file: "07.第五幕-Ólafur Arnalds - This Place Is a Shelter.mp3",
    duration: "02:18",
    durationSec: 138.4,
    sceneTag: "避難之所・決裂邊緣",
    coverImg: "cover/kongwu.jpg"
  },
  {
    id: "stage-08",
    category: "main",
    stageNum: "08",
    stageName: "第六幕",
    title: "但求疼",
    artist: "谭维维",
    file: "08.第六幕-谭维维 - 但求疼.mp3",
    duration: "05:55",
    durationSec: 355.0,
    sceneTag: "情緒爆發・命運抗爭",
    coverImg: "cover/shengxia.jpg"
  },
  {
    id: "stage-09",
    category: "main",
    stageNum: "09",
    stageName: "野菩薩真相",
    title: "千万亿个梦",
    artist: "贰佰",
    file: "09.野菩薩真相-贰佰 - 千万亿个梦.mp3",
    duration: "05:38",
    durationSec: 338.1,
    sceneTag: "真相揭曉・震撼還原",
    coverImg: "cover/shengtun.jpg"
  },
  {
    id: "stage-10",
    category: "main",
    stageNum: "10",
    stageName: "真相後演繹",
    title: "成为“我”的凭证",
    artist: "邓泽西",
    file: "10.真相後演繹-邓泽西 - 成为“我”的凭证.mp3",
    duration: "05:30",
    durationSec: 330.6,
    sceneTag: "自我追尋・痛徹心扉",
    coverImg: "cover/guixiang.jpg"
  },
  {
    id: "stage-11",
    category: "main",
    stageNum: "11",
    stageName: "結尾演繹",
    title: "鸡鸣寺（带铃声版）",
    artist: "原聲劇終演繹",
    file: "11.結尾演繹-鸡鸣寺（带铃声）.mp3",
    duration: "09:56",
    durationSec: 596.6,
    sceneTag: "劇終高潮・鈴響魂歸",
    coverImg: "cover/dingzi.jpg"
  },
  {
    id: "stage-12",
    category: "main",
    stageNum: "12",
    stageName: "結尾後清晰版",
    title: "鸡鸣寺 (Jiming Temple)",
    artist: "浅水ShallowEnd",
    file: "12.結尾後清晰版-浅水ShallowEnd - 鸡鸣寺 (Jiming Temple).mp3",
    duration: "09:46",
    durationSec: 586.7,
    sceneTag: "覆盤散場・餘音繚繞",
    coverImg: "cover/meimeng.jpg"
  }
];

// 角色專屬演繹與沉浸曲
const CHARACTER_TRACKS = [
  {
    id: "char-shengxia",
    category: "character",
    charName: "盛夏",
    title: "蝴蝶 (Demo)",
    artist: "魏诗莹（Wishbao）",
    file: "盛夏-魏诗莹（Wishbao） - 蝴蝶 (Demo).mp3",
    duration: "03:10",
    durationSec: 190.6,
    tag: "盛夏專屬演繹",
    coverImg: "cover/shengxia.jpg"
  },
  {
    id: "char-guixiang",
    category: "character",
    charName: "歸鄉",
    title: "燃烧",
    artist: "陈文非",
    file: "歸鄉-陈文非 - 燃烧.mp3",
    duration: "04:22",
    durationSec: 262.0,
    tag: "歸鄉專屬演繹",
    coverImg: "cover/guixiang.jpg"
  },
  {
    id: "char-kongwu",
    category: "character",
    charName: "空屋",
    title: "局外人",
    artist: "宁梦恬",
    file: "空屋-宁梦恬 - 局外人.mp3",
    duration: "04:11",
    durationSec: 251.6,
    tag: "空屋專屬演繹",
    coverImg: "cover/kongwu.jpg"
  },
  {
    id: "char-meimeng-1",
    category: "character",
    charName: "美夢 (曲目一)",
    title: "蝴蝶",
    artist: "魏诗莹（Wishbao）",
    file: "美夢1-魏诗莹（Wishbao） - 蝴蝶.mp3",
    duration: "03:50",
    durationSec: 230.0,
    tag: "美夢專屬演繹 1",
    coverImg: "cover/meimeng.jpg"
  },
  {
    id: "char-meimeng-2",
    category: "character",
    charName: "美夢 (曲目二)",
    title: "你我沉默在时间始前 (intro.)",
    artist: "浅水ShallowEnd",
    file: "美夢2-浅水ShallowEnd - 你我沉默在时间始前 (intro.).mp3",
    duration: "03:17",
    durationSec: 197.3,
    tag: "美夢專屬演繹 2",
    coverImg: "cover/meimeng.jpg"
  },
  {
    id: "char-yuanwang",
    category: "character",
    charName: "遠望",
    title: "模糊",
    artist: "张鑫",
    file: "遠望-张鑫 - 模糊.mp3",
    duration: "04:09",
    durationSec: 249.7,
    tag: "遠望專屬演繹",
    coverImg: "cover/yuanwang.jpg"
  },
  {
    id: "char-yinping",
    category: "character",
    charName: "銀屏",
    title: "我要你",
    artist: "李友廷",
    file: "銀屏-李友廷 - 我要你.mp3",
    duration: "04:05",
    durationSec: 245.4,
    tag: "銀屏專屬演繹",
    coverImg: "cover/yinping.jpg"
  },
  {
    id: "char-shengtun",
    category: "character",
    charName: "生吞",
    title: "群山之外",
    artist: "贰佰",
    file: "生吞-贰佰 - 群山之外.mp3",
    duration: "04:52",
    durationSec: 292.0,
    tag: "生吞專屬演繹",
    coverImg: "cover/shengtun.jpg"
  },
  {
    id: "char-dingzi",
    category: "character",
    charName: "釘子",
    title: "灿",
    artist: "旧北乐队",
    file: "釘子-旧北乐队 - 灿.mp3",
    duration: "06:22",
    durationSec: 382.0,
    tag: "釘子專屬演繹",
    coverImg: "cover/dingzi.jpg"
  }
];

const ALL_TRACKS = [...MAIN_STAGES, ...CHARACTER_TRACKS];

// 儲存鍵值
const STORAGE_KEY_PASS = "yps_dm_passcode";
const STORAGE_KEY_AUTH = "yps_dm_auth_session";
const STORAGE_KEY_VOLUME = "yps_dm_master_volume";
const STORAGE_KEY_FADE = "yps_dm_fade_duration";
const STORAGE_KEY_TRIMS = "yps_dm_track_trims";
const DEFAULT_PASS = "yps888";

// 極短靜音 WAV（用於 iOS Safari 在首次點擊時解鎖雙甲板音訊播放權限）
const SILENT_WAV_URI =
  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

// 控台核心狀態
const dmState = {
  activeTrack: null,
  loadingTrackFile: null,
  isPlaying: false,
  isDucking: false,
  isMuted: false,
  loopMode: "loop", // "loop" (單曲循環) | "sequence" (流程連播)
  masterVolume: 0.85,
  duckingMultiplier: 0.22,
  fadeDuration: 2.0, // 秒
  searchKeyword: "",
  trackTrims: {}, // { [trackId]: 0.5 ~ 1.5 }
  cachedFiles: new Set(),
  isPreloadingAll: false,
  preloadCancelled: false
};

// ================= 雙甲板 Web Audio 混音引擎 =================
const IS_FILE_PROTOCOL = window.location.protocol === "file:";
const SUPPORTS_CACHE_API = !IS_FILE_PROTOCOL && "caches" in window && window.isSecureContext;

const deckA = createDeck("A");
const deckB = createDeck("B");

function createDeck(id) {
  const audio = new Audio();
  audio.preload = "auto";
  audio.playsInline = true;
  if (!IS_FILE_PROTOCOL) {
    audio.crossOrigin = "anonymous";
  }
  return {
    id,
    audio,
    sourceNode: null,
    gainNode: null,
    trackFile: null,
    trackId: null,
    fallbackTried: false,
    unlocked: false,
    stopTimer: null,
    fadeRaf: null,
    currentGain: 1.0
  };
}

let activeDeck = deckA;
let inactiveDeck = deckB;

let audioCtx = null;
let masterGainNode = null;
let limiterNode = null;
let useWebAudio = false;
let consoleInitialized = false;
let switchToken = 0;

// 記憶體 Blob URL 與進行中的 Fetch 去重
const blobUrlMap = new Map(); // file -> blobUrl
const inFlightFetchMap = new Map(); // file -> Promise<string | null>

function initWebAudioGraph() {
  if (audioCtx || IS_FILE_PROTOCOL) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  try {
    audioCtx = new AudioContextClass();
    masterGainNode = audioCtx.createGain();
    masterGainNode.gain.setValueAtTime(getMasterGainTarget(), audioCtx.currentTime);

    // 防爆音軟壓限器（避免兩首重疊 Crossfade 或突然高音破音）
    limiterNode = audioCtx.createDynamicsCompressor();
    limiterNode.threshold.setValueAtTime(-3.0, audioCtx.currentTime);
    limiterNode.knee.setValueAtTime(6.0, audioCtx.currentTime);
    limiterNode.ratio.setValueAtTime(12.0, audioCtx.currentTime);
    limiterNode.attack.setValueAtTime(0.003, audioCtx.currentTime);
    limiterNode.release.setValueAtTime(0.15, audioCtx.currentTime);

    masterGainNode.connect(limiterNode);
    limiterNode.connect(audioCtx.destination);

    [deckA, deckB].forEach(deck => {
      deck.sourceNode = audioCtx.createMediaElementSource(deck.audio);
      deck.gainNode = audioCtx.createGain();
      deck.gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
      deck.sourceNode.connect(deck.gainNode);
      deck.gainNode.connect(masterGainNode);
      // 交給 GainNode 控制音量，原生 audio.volume 固定為 1
      deck.audio.volume = 1;
    });

    useWebAudio = true;
  } catch (err) {
    console.warn("Web Audio API 初始化失敗，自動回退至原生音訊模式：", err);
    useWebAudio = false;
  }
}

// 在使用者手勢中同步解鎖 AudioContext 與雙甲板（確保 iOS Safari 非同步載入後也能立即播放）
function unlockAudioForMobile() {
  initWebAudioGraph();
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }

  [deckA, deckB].forEach(deck => {
    if (!deck.unlocked && !deck.trackFile && deck.audio.paused) {
      deck.unlocked = true;
      try {
        deck.audio.src = SILENT_WAV_URI;
        const p = deck.audio.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            if (!deck.trackFile) {
              deck.audio.pause();
              deck.audio.currentTime = 0;
            }
          }).catch(() => {
            deck.unlocked = false;
          });
        }
      } catch (_) {
        deck.unlocked = false;
      }
    }
  });
}

function getMasterGainTarget() {
  if (dmState.isMuted) return 0;
  const duck = dmState.isDucking ? dmState.duckingMultiplier : 1.0;
  return Math.max(0, Math.min(1, dmState.masterVolume * duck));
}

function getTrackTrim(trackId) {
  if (!trackId) return 1.0;
  const val = dmState.trackTrims[trackId];
  return typeof val === "number" && Number.isFinite(val) ? Math.max(0.5, Math.min(1.5, val)) : 1.0;
}

function applyMasterGain(rampSec = 0.08) {
  const target = getMasterGainTarget();
  if (useWebAudio && audioCtx && masterGainNode) {
    const now = audioCtx.currentTime;
    const param = masterGainNode.gain;
    cancelGainAutomation(param, now);
    if (rampSec <= 0.01) {
      param.setValueAtTime(target, now);
    } else {
      param.linearRampToValueAtTime(target, now + rampSec);
    }
  } else {
    // 非 Web Audio 回退模式：依各甲板當前比例更新原生 volume
    [deckA, deckB].forEach(deck => {
      if (!deck.audio.paused) {
        deck.audio.volume = Math.max(0, Math.min(1, deck.currentGain * target));
      }
    });
  }
}

function cancelGainAutomation(param, now) {
  if (typeof param.cancelAndHoldAtTime === "function") {
    try {
      param.cancelAndHoldAtTime(now);
      return;
    } catch (_) {}
  }
  const cur = param.value;
  param.cancelScheduledValues(now);
  param.setValueAtTime(cur, now);
}

// 產生等功率淡入 / 淡出曲線（避免線性切換中間塌陷或突兀）
function buildEqualPowerCurve(fromGain, toGain, isFadeIn, steps = 32) {
  const curve = new Float32Array(steps);
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    const ratio = isFadeIn ? Math.sin(t * Math.PI * 0.5) : Math.cos(t * Math.PI * 0.5);
    curve[i] = isFadeIn
      ? fromGain + (toGain - fromGain) * ratio
      : toGain + (fromGain - toGain) * ratio;
  }
  return curve;
}

function cancelDeckTimers(deck) {
  if (deck.stopTimer) {
    clearTimeout(deck.stopTimer);
    deck.stopTimer = null;
  }
  if (deck.fadeRaf) {
    cancelAnimationFrame(deck.fadeRaf);
    deck.fadeRaf = null;
  }
}

function setDeckGainImmediate(deck, gainValue) {
  cancelDeckTimers(deck);
  deck.currentGain = gainValue;
  if (useWebAudio && audioCtx && deck.gainNode) {
    const now = audioCtx.currentTime;
    cancelGainAutomation(deck.gainNode.gain, now);
    deck.gainNode.gain.setValueAtTime(gainValue, now);
  } else {
    deck.audio.volume = Math.max(0, Math.min(1, gainValue * getMasterGainTarget()));
  }
}

function rampDeckGain(deck, fromGain, toGain, durationSec, isFadeIn, onComplete = null) {
  cancelDeckTimers(deck);
  const dur = Math.max(0, durationSec);

  if (dur <= 0.05) {
    setDeckGainImmediate(deck, toGain);
    if (onComplete) onComplete();
    return;
  }

  if (useWebAudio && audioCtx && deck.gainNode) {
    const now = audioCtx.currentTime;
    const param = deck.gainNode.gain;
    cancelGainAutomation(param, now);
    param.setValueAtTime(fromGain, now);
    try {
      const curve = buildEqualPowerCurve(fromGain, toGain, isFadeIn);
      param.setValueCurveAtTime(curve, now, dur);
    } catch (_) {
      param.linearRampToValueAtTime(toGain, now + dur);
    }
    deck.currentGain = toGain;
    if (onComplete) {
      deck.stopTimer = setTimeout(() => {
        deck.stopTimer = null;
        onComplete();
      }, Math.ceil(dur * 1000) + 40);
    }
  } else {
    // 回退模式（file:// 本機測試）使用 requestAnimationFrame 單一計時器
    const startTime = performance.now();
    const durMs = dur * 1000;
    const tick = (nowTs) => {
      const t = Math.min(1, (nowTs - startTime) / durMs);
      const ratio = isFadeIn ? Math.sin(t * Math.PI * 0.5) : Math.cos(t * Math.PI * 0.5);
      const val = isFadeIn
        ? fromGain + (toGain - fromGain) * ratio
        : toGain + (fromGain - toGain) * ratio;
      deck.currentGain = val;
      deck.audio.volume = Math.max(0, Math.min(1, val * getMasterGainTarget()));
      if (t < 1) {
        deck.fadeRaf = requestAnimationFrame(tick);
      } else {
        deck.fadeRaf = null;
        if (onComplete) onComplete();
      }
    };
    deck.fadeRaf = requestAnimationFrame(tick);
  }
}

// ================= 安全驗證模組 =================
function getStoredPassword() {
  return localStorage.getItem(STORAGE_KEY_PASS) || DEFAULT_PASS;
}

function checkInitialAuth() {
  const isAuth =
    localStorage.getItem(STORAGE_KEY_AUTH) === "true" ||
    sessionStorage.getItem(STORAGE_KEY_AUTH) === "true";
  if (isAuth) {
    unlockConsole();
  } else {
    document.getElementById("authGate").style.display = "flex";
    document.getElementById("consoleApp").style.display = "none";
  }
}

function handleLoginSubmit(e) {
  if (e) e.preventDefault();
  const inputEl = document.getElementById("authPasswordInput");
  const errorEl = document.getElementById("authErrorMsg");
  const rememberEl = document.getElementById("rememberDeviceCheckbox");
  const entered = (inputEl.value || "").trim();

  if (entered === getStoredPassword()) {
    unlockAudioForMobile();
    if (rememberEl.checked) {
      localStorage.setItem(STORAGE_KEY_AUTH, "true");
    } else {
      sessionStorage.setItem(STORAGE_KEY_AUTH, "true");
    }
    unlockConsole();
  } else {
    inputEl.classList.add("shake");
    errorEl.textContent = "密碼錯誤，請確認主持人專屬密碼";
    setTimeout(() => inputEl.classList.remove("shake"), 400);
  }
}

function unlockConsole() {
  document.getElementById("authGate").style.display = "none";
  const app = document.getElementById("consoleApp");
  app.style.display = "flex";
  initConsoleUI();
  showToast("歡迎進入《野菩薩》主持人流程控台");
}

function lockConsole() {
  pausePlayback(true);
  localStorage.removeItem(STORAGE_KEY_AUTH);
  sessionStorage.removeItem(STORAGE_KEY_AUTH);
  document.getElementById("consoleApp").style.display = "none";
  document.getElementById("authGate").style.display = "flex";
  document.getElementById("authPasswordInput").value = "";
  document.getElementById("authErrorMsg").textContent = "";
  showToast("控台已安全上鎖");
}

// ================= 音訊路徑與離線快取模組 =================
function buildAudioUrl(folder, fileName, normForm = null) {
  const f = normForm ? fileName.normalize(normForm) : fileName;
  return `${encodeURIComponent(folder)}/${encodeURIComponent(f)}`;
}

function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return "00:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

async function cleanupOldCaches() {
  if (!SUPPORTS_CACHE_API) return;
  try {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(k => k.startsWith("yps-host-audio-") && k !== AUDIO_CACHE_NAME)
        .map(k => caches.delete(k))
    );
  } catch (_) {}
}

async function scanExistingCache() {
  if (!SUPPORTS_CACHE_API) {
    updateCacheBarUI();
    return;
  }
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME);
    const checks = await Promise.all(
      ALL_TRACKS.map(async track => {
        const nfcUrl = buildAudioUrl(FLOW_FOLDER, track.file);
        let match = await cache.match(nfcUrl);
        if (!match) {
          const nfdUrl = buildAudioUrl(FLOW_FOLDER, track.file, "NFD");
          if (nfdUrl !== nfcUrl) match = await cache.match(nfdUrl);
        }
        return match ? track.file : null;
      })
    );
    dmState.cachedFiles.clear();
    checks.forEach(f => {
      if (f) dmState.cachedFiles.add(f);
    });
  } catch (err) {
    console.warn("掃描離線快取失敗：", err);
  }
  updateCacheBarUI();
  updateAllCardCacheBadges();
}

// 取得音檔本地 Blob URL（優先記憶體 -> Cache API -> 網路抓取並寫入快取）
async function getOrFetchTrackUrl(track, silent = false) {
  if (blobUrlMap.has(track.file)) {
    return blobUrlMap.get(track.file);
  }
  if (IS_FILE_PROTOCOL) {
    return buildAudioUrl(FLOW_FOLDER, track.file);
  }
  if (inFlightFetchMap.has(track.file)) {
    return inFlightFetchMap.get(track.file);
  }

  const job = (async () => {
    const nfcUrl = buildAudioUrl(FLOW_FOLDER, track.file);
    const nfdUrl = buildAudioUrl(FLOW_FOLDER, track.file, "NFD");

    // 1. 先查 Cache API（斷網也能秒開）
    if (SUPPORTS_CACHE_API) {
      try {
        const cache = await caches.open(AUDIO_CACHE_NAME);
        let cachedResp = await cache.match(nfcUrl);
        if (!cachedResp && nfdUrl !== nfcUrl) {
          cachedResp = await cache.match(nfdUrl);
        }
        if (cachedResp && cachedResp.ok) {
          const blob = await cachedResp.blob();
          const blobUrl = URL.createObjectURL(blob);
          blobUrlMap.set(track.file, blobUrl);
          dmState.cachedFiles.add(track.file);
          updateCardCacheBadge(track.id, true);
          return blobUrl;
        }
      } catch (err) {
        console.warn("讀取快取失敗：", err);
      }
    }

    // 2. 網路下載（自動處理 NFC -> NFD 回退）
    try {
      let usedUrl = nfcUrl;
      let resp = await fetch(nfcUrl);
      if (!resp.ok && nfdUrl !== nfcUrl) {
        usedUrl = nfdUrl;
        resp = await fetch(nfdUrl);
      }
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

      if (SUPPORTS_CACHE_API) {
        try {
          const cache = await caches.open(AUDIO_CACHE_NAME);
          await cache.put(usedUrl, resp.clone());
          dmState.cachedFiles.add(track.file);
          updateCardCacheBadge(track.id, true);
          updateCacheBarUI();
        } catch (cacheErr) {
          console.warn("寫入離線快取失敗（可能空間不足）：", cacheErr);
        }
      }

      const blob = await resp.blob();
      const blobUrl = URL.createObjectURL(blob);
      blobUrlMap.set(track.file, blobUrl);
      return blobUrl;
    } catch (err) {
      if (!silent) console.warn("下載音檔失敗，回退直接串流：", track.file, err);
      return nfcUrl;
    }
  })();

  inFlightFetchMap.set(track.file, job);
  try {
    return await job;
  } finally {
    inFlightFetchMap.delete(track.file);
  }
}

// 智慧背景預載接下來 2 幕
function preloadUpcomingStages(currentTrack) {
  if (!currentTrack || IS_FILE_PROTOCOL) return;
  const idx = MAIN_STAGES.findIndex(t => t.file === currentTrack.file);
  if (idx < 0) return;

  const upcoming = [MAIN_STAGES[idx + 1], MAIN_STAGES[idx + 2]].filter(Boolean);
  upcoming.forEach(nextTrack => {
    if (!blobUrlMap.has(nextTrack.file)) {
      getOrFetchTrackUrl(nextTrack, true).catch(() => {});
    }
  });
}

// 一鍵離線預載全部 22 首（分批 3 首並行，避免塞爆手機行動網路）
async function togglePreloadAll() {
  unlockAudioForMobile();
  if (!SUPPORTS_CACHE_API) {
    showToast("本機檔案模式無需快取，請於線上網址使用離線預載");
    return;
  }

  if (dmState.isPreloadingAll) {
    dmState.preloadCancelled = true;
    showToast("正在停止預載...");
    return;
  }

  const remaining = ALL_TRACKS.filter(t => !dmState.cachedFiles.has(t.file));
  if (remaining.length === 0) {
    showToast("✅ 全部 22 首均已快取，隨時可 0 延遲秒切！");
    return;
  }

  dmState.isPreloadingAll = true;
  dmState.preloadCancelled = false;
  updateCacheBarUI();
  showToast(`開始預載 ${remaining.length} 首流程音檔，請稍候...`);

  const concurrency = 3;
  let cursor = 0;

  async function worker() {
    while (cursor < remaining.length && !dmState.preloadCancelled) {
      const track = remaining[cursor++];
      await getOrFetchTrackUrl(track, true);
      updateCacheBarUI();
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, remaining.length) }, () => worker()));

  dmState.isPreloadingAll = false;
  updateCacheBarUI();

  if (dmState.preloadCancelled) {
    showToast(`已暫停預載（目前快取 ${dmState.cachedFiles.size} / ${ALL_TRACKS.length} 首）`);
  } else if (dmState.cachedFiles.size === ALL_TRACKS.length) {
    showToast("🎉 全部 22 首已快取完成！整場帶團 0 延遲秒切");
  } else {
    showToast(`預載結束：已快取 ${dmState.cachedFiles.size} / ${ALL_TRACKS.length} 首`);
  }
}

async function clearOfflineAudioCache() {
  blobUrlMap.forEach(url => {
    if (url.startsWith("blob:")) URL.revokeObjectURL(url);
  });
  blobUrlMap.clear();
  dmState.cachedFiles.clear();

  if (SUPPORTS_CACHE_API) {
    try {
      await caches.delete(AUDIO_CACHE_NAME);
    } catch (_) {}
  }
  updateCacheBarUI();
  updateAllCardCacheBadges();
  showToast("🗑️ 已清除本機離線音檔快取");
}

// ================= 等待音訊就緒輔助 =================
function waitForAudioReady(audioEl, timeoutMs = 15000) {
  return new Promise(resolve => {
    if (audioEl.readyState >= 3) {
      resolve(true);
      return;
    }
    let settled = false;
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      audioEl.removeEventListener("canplay", onReady);
      audioEl.removeEventListener("loadeddata", onReady);
      audioEl.removeEventListener("error", onErr);
      resolve(ok);
    };
    const onReady = () => finish(true);
    const onErr = () => finish(false);
    const timer = setTimeout(() => finish(true), timeoutMs);

    audioEl.addEventListener("canplay", onReady, { once: true });
    audioEl.addEventListener("loadeddata", onReady, { once: true });
    audioEl.addEventListener("error", onErr, { once: true });
  });
}

// ================= 核心播放與就緒後等功率 Crossfade =================
async function playTrack(track, instant = false) {
  if (!track) return;
  unlockAudioForMobile();

  const isSameTrack = dmState.activeTrack && dmState.activeTrack.file === track.file;
  if (isSameTrack && activeDeck.trackFile === track.file) {
    if (!dmState.isPlaying) {
      resumePlayback();
    }
    return;
  }

  const myToken = ++switchToken;
  const isAlreadyInMemory = blobUrlMap.has(track.file) || IS_FILE_PROTOCOL;

  // 若尚未載入記憶體，先顯示載入中，舊歌繼續平順播放不斷層！
  if (!isAlreadyInMemory) {
    dmState.loadingTrackFile = track.file;
    updateLoadingVisuals();
  }

  const resolvedUrl = await getOrFetchTrackUrl(track);
  if (myToken !== switchToken) {
    // 主持人已改點其他歌，安全放棄舊請求
    return;
  }

  const nextDeck = activeDeck === deckA ? deckB : deckA;
  const prevDeck = activeDeck;
  cancelDeckTimers(nextDeck);

  nextDeck.trackFile = track.file;
  nextDeck.trackId = track.id;
  nextDeck.fallbackTried = false;
  nextDeck.audio.src = resolvedUrl;
  nextDeck.audio.currentTime = 0;
  nextDeck.audio.load();

  // 等新歌確定就緒（canplay），才啟動淡入淡出
  await waitForAudioReady(nextDeck.audio);
  if (myToken !== switchToken) return;

  dmState.loadingTrackFile = null;
  dmState.activeTrack = track;
  updateNowPlayingDeck(track);

  const trackTrim = getTrackTrim(track.id);
  const fadeSec = instant ? 0 : dmState.fadeDuration;
  const prevWasPlaying = !prevDeck.audio.paused && prevDeck.trackFile;

  // 先立刻切換 activeDeck 指標，避免淡出期間拉音量或進度條誤操作到舊歌
  activeDeck = nextDeck;
  inactiveDeck = prevDeck;

  if (audioCtx && audioCtx.state === "suspended") {
    try {
      await audioCtx.resume();
    } catch (_) {}
  }

  if (fadeSec <= 0.05 || !prevWasPlaying) {
    cancelDeckTimers(prevDeck);
    prevDeck.audio.pause();
    prevDeck.audio.currentTime = 0;
    setDeckGainImmediate(prevDeck, 0);

    setDeckGainImmediate(nextDeck, trackTrim);
    try {
      await nextDeck.audio.play();
    } catch (err) {
      console.warn("播放受限：", err);
      showToast("請再點一下播放鍵以啟動音訊");
    }
  } else {
    // 先靜音開播新甲板，再與舊甲板同步進行等功率 Crossfade
    setDeckGainImmediate(nextDeck, 0.0001);
    try {
      await nextDeck.audio.play();
    } catch (err) {
      console.warn("Crossfade 播放失敗：", err);
    }

    const prevCurrentGain =
      useWebAudio && prevDeck.gainNode ? prevDeck.gainNode.gain.value : prevDeck.currentGain;

    // 舊甲板等功率淡出並在結束後安全暫停
    rampDeckGain(prevDeck, prevCurrentGain, 0, fadeSec, false, () => {
      if (prevDeck !== activeDeck) {
        prevDeck.audio.pause();
        prevDeck.audio.currentTime = 0;
      }
    });

    // 新甲板等功率淡入至本曲微調增益
    rampDeckGain(nextDeck, 0.0001, trackTrim, fadeSec, true);
  }

  dmState.isPlaying = !nextDeck.audio.paused;
  updatePlayPauseButton();
  updateLoadingVisuals();
  updateMediaSession(track);

  // 背景自動預載接下來兩幕
  preloadUpcomingStages(track);
}

async function resumePlayback() {
  unlockAudioForMobile();
  if (!dmState.activeTrack) {
    playTrack(MAIN_STAGES[0]);
    return;
  }

  // 若第一次打開控台只預選了 01.候場、尚未載入進甲板
  if (activeDeck.trackFile !== dmState.activeTrack.file || !activeDeck.audio.src) {
    playTrack(dmState.activeTrack, false);
    return;
  }

  if (audioCtx && audioCtx.state === "suspended") {
    try {
      await audioCtx.resume();
    } catch (_) {}
  }

  const trackTrim = getTrackTrim(dmState.activeTrack.id);
  const fadeSec = Math.min(dmState.fadeDuration, 1.2);

  if (fadeSec > 0.1) {
    setDeckGainImmediate(activeDeck, 0.0001);
    try {
      await activeDeck.audio.play();
      rampDeckGain(activeDeck, 0.0001, trackTrim, fadeSec, true);
    } catch (err) {
      console.warn("恢復播放失敗：", err);
    }
  } else {
    setDeckGainImmediate(activeDeck, trackTrim);
    try {
      await activeDeck.audio.play();
    } catch (err) {
      console.warn("恢復播放失敗：", err);
    }
  }

  dmState.isPlaying = !activeDeck.audio.paused;
  updatePlayPauseButton();
}

function pausePlayback(instant = false) {
  const deck = activeDeck;
  if (deck.audio.paused) {
    dmState.isPlaying = false;
    updatePlayPauseButton();
    return;
  }

  if (instant || dmState.fadeDuration <= 0.1) {
    cancelDeckTimers(deck);
    deck.audio.pause();
    dmState.isPlaying = false;
    updatePlayPauseButton();
    return;
  }

  const curGain = useWebAudio && deck.gainNode ? deck.gainNode.gain.value : deck.currentGain;
  dmState.isPlaying = false;
  updatePlayPauseButton();

  rampDeckGain(deck, curGain, 0, dmState.fadeDuration, false, () => {
    if (!dmState.isPlaying && deck === activeDeck) {
      deck.audio.pause();
      setDeckGainImmediate(deck, getTrackTrim(dmState.activeTrack?.id));
    }
  });
}

function togglePlayPause() {
  if (dmState.isPlaying) {
    pausePlayback(false);
  } else {
    resumePlayback();
  }
}

function playPrevTrack() {
  if (MAIN_STAGES.length === 0) return;
  let idx = MAIN_STAGES.findIndex(t => dmState.activeTrack && t.file === dmState.activeTrack.file);
  idx = idx <= 0 ? MAIN_STAGES.length - 1 : idx - 1;
  playTrack(MAIN_STAGES[idx]);
}

function playNextTrack() {
  if (MAIN_STAGES.length === 0) return;
  let idx = MAIN_STAGES.findIndex(t => dmState.activeTrack && t.file === dmState.activeTrack.file);
  idx = idx < 0 || idx >= MAIN_STAGES.length - 1 ? 0 : idx + 1;
  playTrack(MAIN_STAGES[idx]);
}

// ================= DM 控場功能與單曲音量微調 =================
function toggleDucking() {
  unlockAudioForMobile();
  dmState.isDucking = !dmState.isDucking;
  document.getElementById("duckingBtn")?.classList.toggle("active-ducking", dmState.isDucking);
  applyMasterGain(0.3);
  showToast(dmState.isDucking ? "🎙️ 已啟動旁白壓音（降至 22%）" : "🎙️ 已平滑恢復主音量");
}

function triggerSmoothFadeOut() {
  if (!dmState.isPlaying) return;
  showToast(`🌊 正在 ${dmState.fadeDuration}s 平滑淡出...`);
  pausePlayback(false);
}

function toggleMute() {
  unlockAudioForMobile();
  dmState.isMuted = !dmState.isMuted;
  applyMasterGain(0.08);
  updateVolumeUI();
  document.getElementById("muteBtn")?.classList.toggle("active-fade", dmState.isMuted);
  showToast(dmState.isMuted ? "🔇 已開啟全靜音" : "🔊 已取消靜音");
}

function toggleLoopMode() {
  dmState.loopMode = dmState.loopMode === "loop" ? "sequence" : "loop";
  const btn = document.getElementById("loopModeBtn");
  if (btn) {
    btn.innerHTML = dmState.loopMode === "loop" ? "🔂 單曲循環" : "🔁 順序連播";
    btn.classList.toggle("active", dmState.loopMode === "loop");
  }
  showToast(
    dmState.loopMode === "loop"
      ? "模式：單曲循環（適合讀本與搜證）"
      : "模式：順序連播（播畢自動接續下一幕）"
  );
}

// 單曲音量微調（50% ~ 150%，每格 5%，自動記憶）
function adjustCurrentTrackTrim(delta) {
  if (!dmState.activeTrack) return;
  unlockAudioForMobile();
  const id = dmState.activeTrack.id;
  const current = getTrackTrim(id);
  const next = Math.round(Math.max(0.5, Math.min(1.5, current + delta)) * 100) / 100;
  setTrackTrim(id, next);
}

function resetCurrentTrackTrim() {
  if (!dmState.activeTrack) return;
  setTrackTrim(dmState.activeTrack.id, 1.0);
  showToast("已重設本曲微調為 100%");
}

function setTrackTrim(trackId, value) {
  if (Math.abs(value - 1.0) < 0.005) {
    delete dmState.trackTrims[trackId];
  } else {
    dmState.trackTrims[trackId] = value;
  }
  try {
    localStorage.setItem(STORAGE_KEY_TRIMS, JSON.stringify(dmState.trackTrims));
  } catch (_) {}

  // 若正在播放此曲，即時平滑套用
  if (activeDeck.trackId === trackId && !activeDeck.audio.paused) {
    const cur = useWebAudio && activeDeck.gainNode ? activeDeck.gainNode.gain.value : activeDeck.currentGain;
    rampDeckGain(activeDeck, cur, value, 0.12, value >= cur);
  }

  updateTrimUI();
  renderMainFlowList();
  renderCharacterGrid();
}

function resetAllTrackTrims() {
  dmState.trackTrims = {};
  localStorage.removeItem(STORAGE_KEY_TRIMS);
  if (activeDeck.trackId && !activeDeck.audio.paused) {
    setDeckGainImmediate(activeDeck, 1.0);
  }
  updateTrimUI();
  renderMainFlowList();
  renderCharacterGrid();
  showToast("↺ 已重設全部單曲音量微調");
}

// ================= UI 渲染與狀態更新 =================
function initConsoleUI() {
  loadSettings();
  renderMainFlowList();
  renderCharacterGrid();

  if (!consoleInitialized) {
    bindDeckEvents(deckA);
    bindDeckEvents(deckB);
    bindControls();
    consoleInitialized = true;
  }

  if (!dmState.activeTrack && MAIN_STAGES.length > 0) {
    dmState.activeTrack = MAIN_STAGES[1]; // 預設顯示 01.候場
    updateNowPlayingDeck(MAIN_STAGES[1]);
  } else if (dmState.activeTrack) {
    updateNowPlayingDeck(dmState.activeTrack);
  }

  cleanupOldCaches().then(() => scanExistingCache());
}

function buildTrackTrimBadge(trackId) {
  const trim = getTrackTrim(trackId);
  if (Math.abs(trim - 1.0) < 0.005) return "";
  const pct = Math.round(trim * 100);
  return `<span class="trim-pill" title="已套用單曲音量微調">🔊 ${pct}%</span>`;
}

function buildCacheBadge(track) {
  const cached = dmState.cachedFiles.has(track.file);
  return `<span class="cache-dot ${cached ? "cached" : ""}" data-cache-id="${track.id}" title="${
    cached ? "已離線快取（0 延遲秒切）" : "線上串流（可點上方一鍵預載）"
  }">${cached ? "⚡" : "•"}</span>`;
}

function renderMainFlowList() {
  const container = document.getElementById("flowListContainer");
  if (!container) return;

  const query = dmState.searchKeyword.toLowerCase();
  const list = MAIN_STAGES.filter(
    t =>
      t.stageName.toLowerCase().includes(query) ||
      t.title.toLowerCase().includes(query) ||
      t.artist.toLowerCase().includes(query) ||
      t.stageNum.includes(query)
  );

  container.innerHTML = list
    .map(item => {
      const isActive = dmState.activeTrack && dmState.activeTrack.file === item.file;
      const isLoading = dmState.loadingTrackFile === item.file;
      return `
    <div class="flow-card ${isActive ? "playing" : ""} ${isLoading ? "loading" : ""}"
         onclick="playTrackById('${item.id}')" id="card-${item.id}">
      <div class="card-left">
        <span class="stage-badge-number">${item.stageNum}</span>
        <div class="card-info">
          <div class="card-stage-title">
            <span class="stage-name-text">${item.stageName}</span>
            <span class="stage-scene-tag">${item.sceneTag}</span>
            ${buildTrackTrimBadge(item.id)}
          </div>
          <div class="card-track-title">
            <span>${item.title}</span>
            <span class="card-artist">${item.artist ? "· " + item.artist : ""}</span>
          </div>
        </div>
      </div>
      <div class="card-right">
        ${buildCacheBadge(item)}
        <div class="soundwave-box">
          <span></span><span></span><span></span><span></span>
        </div>
        <span class="card-duration">${isLoading ? "載入中" : item.duration}</span>
        <button class="card-play-action-btn" title="立即切換播放" onclick="event.stopPropagation(); playTrackById('${item.id}')">
          ${isLoading ? "⏳" : isActive && dmState.isPlaying ? "⏸" : "▶"}
        </button>
      </div>
    </div>
  `;
    })
    .join("");
}

function renderCharacterGrid() {
  const container = document.getElementById("charGridContainer");
  if (!container) return;

  const query = dmState.searchKeyword.toLowerCase();
  const list = CHARACTER_TRACKS.filter(
    t =>
      t.charName.toLowerCase().includes(query) ||
      t.title.toLowerCase().includes(query) ||
      t.artist.toLowerCase().includes(query)
  );

  container.innerHTML = list
    .map(item => {
      const isActive = dmState.activeTrack && dmState.activeTrack.file === item.file;
      const isLoading = dmState.loadingTrackFile === item.file;
      return `
    <div class="char-card ${isActive ? "playing" : ""} ${isLoading ? "loading" : ""}"
         onclick="playTrackById('${item.id}')" id="card-${item.id}">
      <div class="char-thumb">
        <img src="${item.coverImg}" alt="${item.charName}" onerror="this.src='cover/shengxia.jpg'" />
      </div>
      <div class="char-card-body">
        <div>
          <div class="char-card-header">
            <span class="char-name">${item.charName}</span>
            <div class="char-badges">
              ${buildTrackTrimBadge(item.id)}
              ${buildCacheBadge(item)}
            </div>
          </div>
          <div class="char-track-title">${item.title}</div>
          <div class="char-track-artist">${item.artist || "原聲"}</div>
        </div>
        <div class="char-card-footer">
          <span class="char-duration">${isLoading ? "載入中..." : item.duration}</span>
          <button class="card-play-action-btn" title="演繹插播" onclick="event.stopPropagation(); playTrackById('${item.id}')">
            ${isLoading ? "⏳" : isActive && dmState.isPlaying ? "⏸" : "▶"}
          </button>
        </div>
      </div>
    </div>
  `;
    })
    .join("");
}

function playTrackById(trackId) {
  const target = ALL_TRACKS.find(t => t.id === trackId);
  if (!target) return;
  if (dmState.activeTrack && dmState.activeTrack.id === target.id && dmState.isPlaying) {
    pausePlayback(false);
  } else {
    playTrack(target, false);
  }
}

function updateNowPlayingDeck(track) {
  document.getElementById("deckStageTag").textContent = track.stageName || track.charName || "流程音樂";
  document.getElementById("deckTitle").textContent = track.title;
  document.getElementById("deckArtist").textContent = track.artist || "《野菩薩》原聲";
  document.getElementById("totalTimeLabel").textContent = track.duration || "00:00";

  const thumb = document.getElementById("deckThumbImg");
  if (thumb && track.coverImg) {
    thumb.src = track.coverImg;
  }
  updateTrimUI();
}

function updateTrimUI() {
  const valueEl = document.getElementById("trackTrimValue");
  if (!valueEl) return;
  const trim = getTrackTrim(dmState.activeTrack?.id);
  const pct = Math.round(trim * 100);
  valueEl.textContent = `${pct}%`;
  valueEl.classList.toggle("modified", Math.abs(trim - 1.0) >= 0.005);
}

function updateVolumeUI() {
  const volIcon = document.getElementById("volumeIcon");
  const percentEl = document.getElementById("volumePercentLabel");
  const slider = document.getElementById("volumeSlider");
  if (slider) slider.value = dmState.masterVolume;
  if (percentEl) percentEl.textContent = `${Math.round(dmState.masterVolume * 100)}%`;
  if (volIcon) {
    volIcon.textContent = dmState.isMuted || dmState.masterVolume === 0
      ? "🔇"
      : dmState.masterVolume > 0.5
      ? "🔊"
      : "🔉";
  }
}

function updatePlayPauseButton() {
  const btn = document.getElementById("mainPlayBtn");
  if (btn) {
    btn.innerHTML = dmState.isPlaying ? "❚❚" : "▶";
    btn.setAttribute("title", dmState.isPlaying ? "暫停 (Space)" : "播放 (Space)");
  }
  highlightActiveCard();
}

function updateLoadingVisuals() {
  highlightActiveCard();
}

function highlightActiveCard() {
  document.querySelectorAll(".flow-card, .char-card").forEach(el => {
    el.classList.remove("playing", "loading");
    const playBtn = el.querySelector(".card-play-action-btn");
    if (playBtn) playBtn.textContent = "▶";
  });

  if (dmState.activeTrack) {
    const card = document.getElementById(`card-${dmState.activeTrack.id}`);
    if (card) {
      card.classList.add("playing");
      const playBtn = card.querySelector(".card-play-action-btn");
      if (playBtn) playBtn.textContent = dmState.isPlaying ? "⏸" : "▶";
    }
  }

  if (dmState.loadingTrackFile) {
    const loadingTrack = ALL_TRACKS.find(t => t.file === dmState.loadingTrackFile);
    if (loadingTrack) {
      const card = document.getElementById(`card-${loadingTrack.id}`);
      if (card) {
        card.classList.add("loading");
        const playBtn = card.querySelector(".card-play-action-btn");
        if (playBtn) playBtn.textContent = "⏳";
      }
    }
  }
}

function updateCardCacheBadge(trackId, cached) {
  const dot = document.querySelector(`[data-cache-id="${trackId}"]`);
  if (!dot) return;
  dot.classList.toggle("cached", cached);
  dot.textContent = cached ? "⚡" : "•";
  dot.title = cached ? "已離線快取（0 延遲秒切）" : "線上串流（可點上方一鍵預載）";
}

function updateAllCardCacheBadges() {
  ALL_TRACKS.forEach(t => updateCardCacheBadge(t.id, dmState.cachedFiles.has(t.file)));
}

function updateCacheBarUI() {
  const count = dmState.cachedFiles.size;
  const total = ALL_TRACKS.length;
  const statusEl = document.getElementById("cacheStatusText");
  const fillEl = document.getElementById("cacheProgressFill");
  const btnEl = document.getElementById("preloadAllBtn");
  const barEl = document.getElementById("cacheBanner");

  if (!statusEl || !btnEl) return;

  const pct = Math.round((count / total) * 100);
  if (fillEl) fillEl.style.width = `${pct}%`;

  if (!SUPPORTS_CACHE_API) {
    statusEl.textContent = "本機模式：直接讀取本地音檔（0 延遲）";
    btnEl.style.display = "none";
    if (fillEl) fillEl.style.width = "100%";
    barEl?.classList.add("ready");
    return;
  }

  btnEl.style.display = "inline-flex";

  if (dmState.isPreloadingAll) {
    statusEl.textContent = `📥 預載中 ${count} / ${total} 首 (${pct}%)...`;
    btnEl.textContent = "⏸ 暫停預載";
    barEl?.classList.remove("ready");
    barEl?.classList.add("loading");
  } else if (count >= total) {
    statusEl.textContent = `⚡ 已離線快取全部 ${total} 首・斷網也能 0 延遲秒切`;
    btnEl.textContent = "✅ 已就緒";
    barEl?.classList.remove("loading");
    barEl?.classList.add("ready");
  } else {
    statusEl.textContent = `⚡ 離線快取：${count} / ${total} 首（開場前點一下防網路延遲）`;
    btnEl.textContent = count > 0 ? "📥 繼續預載" : "📥 一鍵預載全流程";
    barEl?.classList.remove("loading", "ready");
  }
}

// ================= 綁定雙甲板音訊事件 =================
function bindDeckEvents(deck) {
  const audioObj = deck.audio;

  audioObj.addEventListener("timeupdate", () => {
    if (deck !== activeDeck) return;
    const cur = audioObj.currentTime;
    const dur = audioObj.duration || 1;
    const fill = document.getElementById("progressFill");
    const label = document.getElementById("currentTimeLabel");
    if (fill) fill.style.width = `${Math.min(100, (cur / dur) * 100)}%`;
    if (label) label.textContent = formatTime(cur);
  });

  audioObj.addEventListener("loadedmetadata", () => {
    if (deck !== activeDeck) return;
    if (Number.isFinite(audioObj.duration) && audioObj.duration > 0) {
      document.getElementById("totalTimeLabel").textContent = formatTime(audioObj.duration);
    }
  });

  audioObj.addEventListener("ended", () => {
    if (deck !== activeDeck) return;
    if (dmState.loopMode === "loop") {
      audioObj.currentTime = 0;
      audioObj.play().catch(e => console.warn(e));
    } else {
      playNextTrack();
    }
  });

  audioObj.addEventListener("error", () => {
    if (!deck.trackFile || deck.fallbackTried) return;
    deck.fallbackTried = true;
    const nfdUrl = buildAudioUrl(FLOW_FOLDER, deck.trackFile, "NFD");
    if (audioObj.src !== new URL(nfdUrl, window.location.href).href) {
      audioObj.src = nfdUrl;
      if (dmState.isPlaying && deck === activeDeck) {
        audioObj.play().catch(e => console.warn(e));
      }
    }
  });
}

// ================= 綁定介面控制與手勢 =================
function bindControls() {
  document.getElementById("mainPlayBtn")?.addEventListener("click", togglePlayPause);
  document.getElementById("prevTrackBtn")?.addEventListener("click", playPrevTrack);
  document.getElementById("nextTrackBtn")?.addEventListener("click", playNextTrack);
  document.getElementById("loopModeBtn")?.addEventListener("click", toggleLoopMode);

  document.getElementById("duckingBtn")?.addEventListener("click", toggleDucking);
  document.getElementById("fadeBtn")?.addEventListener("click", triggerSmoothFadeOut);
  document.getElementById("muteBtn")?.addEventListener("click", toggleMute);
  document.getElementById("lockBtn")?.addEventListener("click", lockConsole);
  document.getElementById("settingsBtn")?.addEventListener("click", openSettingsModal);
  document.getElementById("preloadAllBtn")?.addEventListener("click", togglePreloadAll);

  // 單曲微調按鈕
  document.getElementById("trimDownBtn")?.addEventListener("click", () => adjustCurrentTrackTrim(-0.05));
  document.getElementById("trimUpBtn")?.addEventListener("click", () => adjustCurrentTrackTrim(0.05));
  document.getElementById("trackTrimValue")?.addEventListener("click", resetCurrentTrackTrim);

  // 主音量推桿
  const volumeSlider = document.getElementById("volumeSlider");
  volumeSlider?.addEventListener("input", e => {
    unlockAudioForMobile();
    const val = parseFloat(e.target.value);
    dmState.masterVolume = val;
    if (dmState.isMuted && val > 0) {
      dmState.isMuted = false;
      document.getElementById("muteBtn")?.classList.remove("active-fade");
    }
    try {
      localStorage.setItem(STORAGE_KEY_VOLUME, String(val));
    } catch (_) {}
    applyMasterGain(0.04);
    updateVolumeUI();
  });

  document.getElementById("volumeIcon")?.addEventListener("click", toggleMute);

  // 淡入淡出秒數選擇
  document.querySelectorAll(".fade-opt-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".fade-opt-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      dmState.fadeDuration = parseFloat(btn.dataset.fade || "2");
      try {
        localStorage.setItem(STORAGE_KEY_FADE, String(dmState.fadeDuration));
      } catch (_) {}
      showToast(`淡入淡出已設為 ${dmState.fadeDuration} 秒`);
    });
  });

  // 進度條跳轉（支援滑鼠與觸控點擊）
  const progressBar = document.getElementById("progressBarContainer");
  progressBar?.addEventListener("click", e => {
    if (!activeDeck.audio.duration) return;
    const rect = progressBar.getBoundingClientRect();
    const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    activeDeck.audio.currentTime = pos * activeDeck.audio.duration;
  });

  // 搜尋過濾
  document.getElementById("searchInput")?.addEventListener("input", e => {
    dmState.searchKeyword = e.target.value.trim();
    renderMainFlowList();
    renderCharacterGrid();
  });

  // 標籤頁切換
  document.querySelectorAll(".tab-btn").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const targetId = tab.dataset.target;
      document.querySelectorAll(".tab-content-panel").forEach(p => p.classList.remove("active"));
      document.getElementById(targetId)?.classList.add("active");
    });
  });

  // 手機切回前景時自動喚醒 AudioContext
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  });

  // 筆電外接鍵盤快捷鍵
  window.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT") return;
    if (e.code === "Space") {
      e.preventDefault();
      togglePlayPause();
    } else if (e.key === "d" || e.key === "D") {
      toggleDucking();
    } else if (e.key === "f" || e.key === "F") {
      triggerSmoothFadeOut();
    } else if (e.key === "m" || e.key === "M") {
      toggleMute();
    } else if (e.code === "ArrowLeft") {
      activeDeck.audio.currentTime = Math.max(0, activeDeck.audio.currentTime - 5);
    } else if (e.code === "ArrowRight") {
      activeDeck.audio.currentTime = Math.min(
        activeDeck.audio.duration || 9999,
        activeDeck.audio.currentTime + 5
      );
    }
  });
}

// ================= 設定彈窗模組 =================
function openSettingsModal() {
  document.getElementById("settingsModal").classList.add("open");
}

function closeSettingsModal() {
  document.getElementById("settingsModal").classList.remove("open");
  document.getElementById("oldPassInput").value = "";
  document.getElementById("newPassInput").value = "";
  document.getElementById("settingsMsg").textContent = "";
}

function saveSettings() {
  const oldPass = document.getElementById("oldPassInput").value.trim();
  const newPass = document.getElementById("newPassInput").value.trim();
  const msgEl = document.getElementById("settingsMsg");

  const currentPass = getStoredPassword();

  if (oldPass || newPass) {
    if (oldPass !== currentPass) {
      msgEl.textContent = "舊密碼不正確";
      msgEl.style.color = "var(--rose-red)";
      return;
    }
    if (newPass.length < 4) {
      msgEl.textContent = "新密碼長度至少需要 4 位數";
      msgEl.style.color = "var(--rose-red)";
      return;
    }
    localStorage.setItem(STORAGE_KEY_PASS, newPass);
    msgEl.textContent = "密碼修改成功！請牢記新密碼";
    msgEl.style.color = "var(--emerald-green)";
  }

  showToast("設定已保存");
  setTimeout(closeSettingsModal, 900);
}

function loadSettings() {
  const savedVol = parseFloat(localStorage.getItem(STORAGE_KEY_VOLUME));
  if (Number.isFinite(savedVol) && savedVol >= 0 && savedVol <= 1) {
    dmState.masterVolume = savedVol;
  }

  const savedFade = parseFloat(localStorage.getItem(STORAGE_KEY_FADE));
  if (Number.isFinite(savedFade) && savedFade >= 0 && savedFade <= 5) {
    dmState.fadeDuration = savedFade;
    document.querySelectorAll(".fade-opt-btn").forEach(btn => {
      btn.classList.toggle("active", parseFloat(btn.dataset.fade) === savedFade);
    });
  }

  try {
    const rawTrims = localStorage.getItem(STORAGE_KEY_TRIMS);
    if (rawTrims) {
      const parsed = JSON.parse(rawTrims);
      if (parsed && typeof parsed === "object") {
        dmState.trackTrims = parsed;
      }
    }
  } catch (_) {}

  updateVolumeUI();
  applyMasterGain(0);
}

// ================= MediaSession API =================
function updateMediaSession(track) {
  if ("mediaSession" in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: `${track.stageName || track.charName} · ${track.artist || "野菩薩"}`,
      album: "《野菩薩》主持人流程控台",
      artwork: [{ src: track.coverImg || "cover/shengxia.jpg", sizes: "512x512", type: "image/jpeg" }]
    });

    navigator.mediaSession.setActionHandler("play", () => resumePlayback());
    navigator.mediaSession.setActionHandler("pause", () => pausePlayback(false));
    navigator.mediaSession.setActionHandler("previoustrack", () => playPrevTrack());
    navigator.mediaSession.setActionHandler("nexttrack", () => playNextTrack());
  }
}

// ================= 浮動通知提示 (Toast) =================
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toastMsg");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// 頁面初始化
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("authLoginForm")?.addEventListener("submit", handleLoginSubmit);
  checkInitialAuth();
});
