// 《野菩薩》主持人流程控台 (DM Flow Master) - 雙甲板音訊引擎與控場邏輯

const FLOW_FOLDER = "流程歌单";

// 13 幕主流程清單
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

// 預設與存儲鍵值
const STORAGE_KEY_PASS = "yps_dm_passcode";
const STORAGE_KEY_AUTH = "yps_dm_auth_session";
const STORAGE_KEY_SETTINGS = "yps_dm_settings";
const DEFAULT_PASS = "yps888";

// 控台核心狀態
const dmState = {
  activeTrack: null,
  activeTrackIndex: -1,
  activeList: "main", // "main" | "character" | "search"
  isPlaying: false,
  isDucking: false,
  isMuted: false,
  loopMode: "loop", // "loop" (單曲循環) | "sequence" (流程連播)
  masterVolume: 0.85,
  duckingVolume: 0.2,
  fadeDuration: 2.0, // 秒
  searchKeyword: ""
};

// 雙甲板音訊實例（用於無縫平滑交叉淡入淡出）
const deckA = new Audio();
const deckB = new Audio();
deckA.preload = "auto";
deckB.preload = "auto";

let activeDeck = deckA;
let inactiveDeck = deckB;
let fadeInterval = null;
let consoleInitialized = false;

// ================= 安全驗證模組 =================
function getStoredPassword() {
  return localStorage.getItem(STORAGE_KEY_PASS) || DEFAULT_PASS;
}

function checkInitialAuth() {
  const isAuth = localStorage.getItem(STORAGE_KEY_AUTH) === "true";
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

  const correctPass = getStoredPassword();

  if (entered === correctPass) {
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

// ================= 音訊輔助函數 =================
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

// ================= 雙甲板平滑淡入淡出核心 =================
function getTargetVolume() {
  if (dmState.isMuted) return 0;
  if (dmState.isDucking) return dmState.duckingVolume;
  return dmState.masterVolume;
}

function playTrack(track, instant = false) {
  if (!track) return;
  const isSameTrack = dmState.activeTrack && dmState.activeTrack.file === track.file;

  if (isSameTrack) {
    if (!dmState.isPlaying) {
      resumePlayback();
    }
    return;
  }

  // 切換不同歌曲
  dmState.activeTrack = track;
  dmState.activeTrackIndex = MAIN_STAGES.findIndex(t => t.file === track.file);

  updateNowPlayingDeck(track);
  highlightActiveCard();

  const nextDeck = activeDeck === deckA ? deckB : deckA;
  const prevDeck = activeDeck;

  nextDeck.dataset.trackFile = track.file;
  nextDeck.dataset.unicodeFallbackTried = "false";
  nextDeck.src = buildAudioUrl(FLOW_FOLDER, track.file);
  nextDeck.currentTime = 0;

  const targetVol = getTargetVolume();

  if (instant || dmState.fadeDuration <= 0.1 || prevDeck.paused) {
    if (fadeInterval) clearInterval(fadeInterval);
    prevDeck.pause();
    prevDeck.currentTime = 0;
    nextDeck.volume = targetVol;
    nextDeck.play().catch(e => console.warn("Auto-play prevented", e));
    activeDeck = nextDeck;
    inactiveDeck = prevDeck;
    dmState.isPlaying = true;
    updatePlayPauseButton();
    updateMediaSession(track);
    return;
  }

  // 平滑交叉淡入淡出 (Crossfade)
  if (fadeInterval) clearInterval(fadeInterval);
  nextDeck.volume = 0;
  nextDeck.play().catch(e => console.warn("Play error:", e));

  const steps = 25;
  const stepTime = (dmState.fadeDuration * 1000) / steps;
  let currentStep = 0;
  const startPrevVol = prevDeck.volume;

  fadeInterval = setInterval(() => {
    currentStep++;
    const progress = currentStep / steps;

    // 舊音軌淡出
    prevDeck.volume = Math.max(0, startPrevVol * (1 - progress));

    // 新音軌淡入
    nextDeck.volume = Math.min(targetVol, targetVol * progress);

    if (currentStep >= steps) {
      clearInterval(fadeInterval);
      fadeInterval = null;
      prevDeck.pause();
      prevDeck.currentTime = 0;
      nextDeck.volume = targetVol;
      activeDeck = nextDeck;
      inactiveDeck = prevDeck;
    }
  }, stepTime);

  dmState.isPlaying = true;
  updatePlayPauseButton();
  updateMediaSession(track);
}

function resumePlayback() {
  if (!dmState.activeTrack) {
    playTrack(MAIN_STAGES[0]);
    return;
  }

  if (!activeDeck.src || activeDeck.dataset.trackFile !== dmState.activeTrack.file) {
    activeDeck.dataset.trackFile = dmState.activeTrack.file;
    activeDeck.dataset.unicodeFallbackTried = "false";
    activeDeck.src = buildAudioUrl(FLOW_FOLDER, dmState.activeTrack.file);
    activeDeck.currentTime = 0;
  }

  const targetVol = getTargetVolume();
  if (dmState.fadeDuration > 0.2) {
    activeDeck.volume = 0;
    activeDeck.play().catch(e => console.warn(e));
    let vol = 0;
    const step = targetVol / 15;
    const timer = setInterval(() => {
      vol = Math.min(targetVol, vol + step);
      activeDeck.volume = vol;
      if (vol >= targetVol) clearInterval(timer);
    }, 40);
  } else {
    activeDeck.volume = targetVol;
    activeDeck.play().catch(e => console.warn(e));
  }

  dmState.isPlaying = true;
  updatePlayPauseButton();
  highlightActiveCard();
}

function pausePlayback(instant = false) {
  if (instant || dmState.fadeDuration <= 0.2) {
    if (fadeInterval) clearInterval(fadeInterval);
    activeDeck.pause();
    dmState.isPlaying = false;
    updatePlayPauseButton();
    highlightActiveCard();
    return;
  }

  // 平滑淡出暫停
  const startVol = activeDeck.volume;
  const steps = 20;
  const stepTime = (dmState.fadeDuration * 1000) / steps;
  let cur = 0;

  if (fadeInterval) clearInterval(fadeInterval);
  fadeInterval = setInterval(() => {
    cur++;
    const ratio = 1 - (cur / steps);
    activeDeck.volume = Math.max(0, startVol * ratio);
    if (cur >= steps) {
      clearInterval(fadeInterval);
      fadeInterval = null;
      activeDeck.pause();
      activeDeck.volume = getTargetVolume();
      dmState.isPlaying = false;
      updatePlayPauseButton();
      highlightActiveCard();
    }
  }, stepTime);
}

function togglePlayPause() {
  if (dmState.isPlaying) {
    pausePlayback();
  } else {
    resumePlayback();
  }
}

function playPrevTrack() {
  if (MAIN_STAGES.length === 0) return;
  let idx = MAIN_STAGES.findIndex(t => dmState.activeTrack && t.file === dmState.activeTrack.file);
  if (idx <= 0) idx = MAIN_STAGES.length - 1;
  else idx--;
  playTrack(MAIN_STAGES[idx]);
}

function playNextTrack() {
  if (MAIN_STAGES.length === 0) return;
  let idx = MAIN_STAGES.findIndex(t => dmState.activeTrack && t.file === dmState.activeTrack.file);
  if (idx < 0 || idx >= MAIN_STAGES.length - 1) idx = 0;
  else idx++;
  playTrack(MAIN_STAGES[idx]);
}

// ================= DM 特殊控場功能 =================
// 1. DM 說話壓音 (Ducking)
function toggleDucking() {
  dmState.isDucking = !dmState.isDucking;
  const btn = document.getElementById("duckingBtn");
  if (btn) btn.classList.toggle("active-ducking", dmState.isDucking);

  const target = getTargetVolume();
  smoothVolumeAdjust(activeDeck, target, 250);

  showToast(dmState.isDucking ? "🎙️ 已啟動主持人壓音（降至20%）" : "🎙️ 已恢復原主音量");
}

// 2. 一鍵平滑淡出暫停 (Fade Out)
function triggerSmoothFadeOut() {
  if (!dmState.isPlaying) return;
  showToast("🌊 正在平滑淡出...");
  pausePlayback(false);
}

// 3. 一鍵靜音
function toggleMute() {
  dmState.isMuted = !dmState.isMuted;
  const volIcon = document.getElementById("volumeIcon");
  const muteBtn = document.getElementById("muteBtn");

  const target = getTargetVolume();
  activeDeck.volume = target;

  if (volIcon) {
    volIcon.textContent = dmState.isMuted ? "🔇" : (dmState.masterVolume > 0.5 ? "🔊" : "🔉");
  }
  if (muteBtn) {
    muteBtn.classList.toggle("active-fade", dmState.isMuted);
  }
  showToast(dmState.isMuted ? "🔇 已開啟全靜音" : "🔊 已取消靜音");
}

// 4. 循環模式切換
function toggleLoopMode() {
  dmState.loopMode = dmState.loopMode === "loop" ? "sequence" : "loop";
  const btn = document.getElementById("loopModeBtn");
  if (btn) {
    btn.innerHTML = dmState.loopMode === "loop" ? "🔂 單曲循環" : "🔁 順序連播";
    btn.classList.toggle("active", dmState.loopMode === "loop");
  }
  showToast(dmState.loopMode === "loop" ? "模式：單曲循環（適合讀本與搜證）" : "模式：順序連播（流程自動接續）");
}

function smoothVolumeAdjust(audioEl, targetVol, durationMs) {
  const steps = 15;
  const stepTime = durationMs / steps;
  const startVol = audioEl.volume;
  const diff = targetVol - startVol;
  let cur = 0;

  const timer = setInterval(() => {
    cur++;
    audioEl.volume = Math.max(0, Math.min(1, startVol + diff * (cur / steps)));
    if (cur >= steps) {
      clearInterval(timer);
      audioEl.volume = targetVol;
    }
  }, stepTime);
}

// ================= UI 渲染與互動更新 =================
function initConsoleUI() {
  renderMainFlowList();
  renderCharacterGrid();
  if (!consoleInitialized) {
    bindAudioEvents(deckA);
    bindAudioEvents(deckB);
    bindControls();
    consoleInitialized = true;
  }
  loadSettings();

  // 若尚未選取歌曲，預設顯示第一首候場
  if (!dmState.activeTrack && MAIN_STAGES.length > 0) {
    dmState.activeTrack = MAIN_STAGES[1]; // 01. 候場
    updateNowPlayingDeck(MAIN_STAGES[1]);
  }
}

function renderMainFlowList() {
  const container = document.getElementById("flowListContainer");
  if (!container) return;

  const query = dmState.searchKeyword.toLowerCase();
  const list = MAIN_STAGES.filter(t => 
    t.stageName.toLowerCase().includes(query) ||
    t.title.toLowerCase().includes(query) ||
    t.artist.toLowerCase().includes(query) ||
    t.stageNum.includes(query)
  );

  container.innerHTML = list.map(item => `
    <div class="flow-card ${dmState.activeTrack && dmState.activeTrack.file === item.file ? 'playing' : ''}" 
         onclick="playTrackByFile('${item.file}')" id="card-${item.id}">
      <div class="card-left">
        <span class="stage-badge-number">${item.stageNum}</span>
        <div class="card-info">
          <div class="card-stage-title">
            <span class="stage-name-text">${item.stageName}</span>
            <span class="stage-scene-tag">${item.sceneTag}</span>
          </div>
          <div class="card-track-title">
            <span>${item.title}</span>
            <span class="card-artist">${item.artist ? '· ' + item.artist : ''}</span>
          </div>
        </div>
      </div>
      <div class="card-right">
        <div class="soundwave-box">
          <span></span><span></span><span></span><span></span>
        </div>
        <span class="card-duration">${item.duration}</span>
        <button class="card-play-action-btn" title="立即切換播放" onclick="event.stopPropagation(); playTrackByFile('${item.file}')">
          ${dmState.activeTrack && dmState.activeTrack.file === item.file && dmState.isPlaying ? '⏸' : '▶'}
        </button>
      </div>
    </div>
  `).join("");
}

function renderCharacterGrid() {
  const container = document.getElementById("charGridContainer");
  if (!container) return;

  const query = dmState.searchKeyword.toLowerCase();
  const list = CHARACTER_TRACKS.filter(t => 
    t.charName.toLowerCase().includes(query) ||
    t.title.toLowerCase().includes(query) ||
    t.artist.toLowerCase().includes(query)
  );

  container.innerHTML = list.map(item => `
    <div class="char-card ${dmState.activeTrack && dmState.activeTrack.file === item.file ? 'playing' : ''}" 
         onclick="playTrackByFile('${item.file}')" id="card-${item.id}">
      <div class="char-thumb">
        <img src="${item.coverImg}" alt="${item.charName}" onerror="this.src='cover/shengxia.jpg'" />
      </div>
      <div class="char-card-body">
        <div>
          <div class="char-card-header">
            <span class="char-name">${item.charName}</span>
            <span class="stage-scene-tag">${item.tag}</span>
          </div>
          <div class="char-track-title">${item.title}</div>
          <div class="char-track-artist">${item.artist || '原聲'}</div>
        </div>
        <div class="char-card-footer">
          <span class="char-duration">${item.duration}</span>
          <button class="card-play-action-btn" title="演繹插播" onclick="event.stopPropagation(); playTrackByFile('${item.file}')">
            ${dmState.activeTrack && dmState.activeTrack.file === item.file && dmState.isPlaying ? '⏸' : '▶'}
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

function playTrackByFile(fileName) {
  const target = ALL_TRACKS.find(t => t.file === fileName);
  if (target) {
    if (dmState.activeTrack && dmState.activeTrack.file === target.file && dmState.isPlaying) {
      pausePlayback();
    } else {
      playTrack(target);
    }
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
}

function updatePlayPauseButton() {
  const btn = document.getElementById("mainPlayBtn");
  if (btn) {
    btn.innerHTML = dmState.isPlaying ? "❚❚" : "▶";
    btn.setAttribute("title", dmState.isPlaying ? "暫停 (Space)" : "播放 (Space)");
  }
  highlightActiveCard();
}

function highlightActiveCard() {
  document.querySelectorAll(".flow-card, .char-card").forEach(el => {
    el.classList.remove("playing");
    const playBtn = el.querySelector(".card-play-action-btn");
    if (playBtn) playBtn.textContent = "▶";
  });

  if (!dmState.activeTrack) return;

  ALL_TRACKS.forEach(t => {
    if (t.file === dmState.activeTrack.file) {
      const card = document.getElementById(`card-${t.id}`);
      if (card) {
        card.classList.add("playing");
        const playBtn = card.querySelector(".card-play-action-btn");
        if (playBtn) playBtn.textContent = dmState.isPlaying ? "⏸" : "▶";
      }
    }
  });
}

// 綁定音訊事件監聽
function bindAudioEvents(audioObj) {
  audioObj.addEventListener("timeupdate", () => {
    if (audioObj !== activeDeck) return;
    const cur = audioObj.currentTime;
    const dur = audioObj.duration || 1;
    const fill = document.getElementById("progressFill");
    const label = document.getElementById("currentTimeLabel");

    if (fill) fill.style.width = `${(cur / dur) * 100}%`;
    if (label) label.textContent = formatTime(cur);
  });

  audioObj.addEventListener("ended", () => {
    if (audioObj !== activeDeck) return;
    if (dmState.loopMode === "loop") {
      audioObj.currentTime = 0;
      audioObj.play().catch(e => console.warn(e));
    } else {
      // 流程連播：自動跳到下一幕
      playNextTrack();
    }
  });

  // 自動處理跨平台伺服器（GitHub Pages / Vercel / macOS）NFC / NFD 檔名編碼相容
  audioObj.addEventListener("error", () => {
    const fileName = audioObj.dataset.trackFile;
    if (fileName && audioObj.dataset.unicodeFallbackTried !== "true") {
      audioObj.dataset.unicodeFallbackTried = "true";
      const nfdUrl = buildAudioUrl(FLOW_FOLDER, fileName, "NFD");
      if (audioObj.src !== new URL(nfdUrl, window.location.href).href) {
        audioObj.src = nfdUrl;
        if (dmState.isPlaying && audioObj === activeDeck) {
          audioObj.play().catch(e => console.warn(e));
        }
      }
    }
  });
}

// 綁定控制項與事件
function bindControls() {
  // 播放/暫停按鈕
  document.getElementById("mainPlayBtn")?.addEventListener("click", togglePlayPause);
  document.getElementById("prevTrackBtn")?.addEventListener("click", playPrevTrack);
  document.getElementById("nextTrackBtn")?.addEventListener("click", playNextTrack);
  document.getElementById("loopModeBtn")?.addEventListener("click", toggleLoopMode);

  // 頂部快捷按鈕
  document.getElementById("duckingBtn")?.addEventListener("click", toggleDucking);
  document.getElementById("fadeBtn")?.addEventListener("click", triggerSmoothFadeOut);
  document.getElementById("muteBtn")?.addEventListener("click", toggleMute);
  document.getElementById("lockBtn")?.addEventListener("click", lockConsole);
  document.getElementById("settingsBtn")?.addEventListener("click", openSettingsModal);

  // 音量推桿
  const volumeSlider = document.getElementById("volumeSlider");
  volumeSlider?.addEventListener("input", (e) => {
    const val = parseFloat(e.target.value);
    dmState.masterVolume = val;
    if (!dmState.isDucking && !dmState.isMuted) {
      activeDeck.volume = val;
    }
    const percentEl = document.getElementById("volumePercentLabel");
    if (percentEl) percentEl.textContent = `${Math.round(val * 100)}%`;
  });

  // 音量圖示點擊切換靜音
  document.getElementById("volumeIcon")?.addEventListener("click", toggleMute);

  // 淡出秒數按鈕群
  document.querySelectorAll(".fade-opt-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".fade-opt-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      dmState.fadeDuration = parseFloat(btn.dataset.fade || "2");
      showToast(`淡入淡出已設為 ${dmState.fadeDuration} 秒`);
    });
  });

  // 進度條跳轉
  const progressBar = document.getElementById("progressBarContainer");
  progressBar?.addEventListener("click", (e) => {
    if (!activeDeck.duration) return;
    const rect = progressBar.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    activeDeck.currentTime = pos * activeDeck.duration;
  });

  // 搜尋過濾
  const searchInput = document.getElementById("searchInput");
  searchInput?.addEventListener("input", (e) => {
    dmState.searchKeyword = e.target.value.trim();
    renderMainFlowList();
    renderCharacterGrid();
  });

  // 標籤切換
  document.querySelectorAll(".tab-btn").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const targetId = tab.dataset.target;
      document.querySelectorAll(".tab-content-panel").forEach(p => p.classList.remove("active"));
      document.getElementById(targetId)?.classList.add("active");
    });
  });

  // 鍵盤快捷鍵
  window.addEventListener("keydown", (e) => {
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
      activeDeck.currentTime = Math.max(0, activeDeck.currentTime - 5);
    } else if (e.code === "ArrowRight") {
      activeDeck.currentTime = Math.min(activeDeck.duration || 9999, activeDeck.currentTime + 5);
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
  setTimeout(closeSettingsModal, 1000);
}

function loadSettings() {
  // 載入預設音量
  const volEl = document.getElementById("volumeSlider");
  if (volEl) volEl.value = dmState.masterVolume;
  activeDeck.volume = dmState.masterVolume;
}

// ================= MediaSession API =================
function updateMediaSession(track) {
  if ("mediaSession" in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: `${track.stageName || track.charName} · ${track.artist || '野菩薩'}`,
      album: "《野菩薩》主持人流程控台",
      artwork: [{ src: track.coverImg || "cover/shengxia.jpg", sizes: "512x512", type: "image/jpeg" }]
    });

    navigator.mediaSession.setActionHandler("play", () => resumePlayback());
    navigator.mediaSession.setActionHandler("pause", () => pausePlayback());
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
  }, 2400);
}

// 頁面初始化
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("authLoginForm")?.addEventListener("submit", handleLoginSubmit);
  checkInitialAuth();
});
