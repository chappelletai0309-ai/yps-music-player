// 《野菩薩》角色專屬歌單音樂播放器 - 完整角色曲庫與播放控制邏輯

const CHARACTERS = [
  {
    id: "shengxia",
    name: "盛夏",
    fullName: "《盛夏》",
    folder: "盛夏",
    gender: "female",
    genderLabel: "🌺 女性角色",
    coverImg: "cover/shengxia.jpg",
    symbol: "🧶 紅色的羊毛襪子・滾燙初心",
    soulDesc: "被愛澆灌長大的小太陽、與命運規則硬碰硬的抗爭者、跨越歲月依然滾燙的純粹情誼。",
    quote: "「我想給你織好多好多紅色的羊毛襪子，給你軟軟的、毛茸茸的命運。」",
    tracks: [
      { file: "dark snowy night.mp3", title: "dark snowy night", duration: "03:08", durationSec: 188.3 },
      { file: "green to blue.mp3", title: "green to blue", duration: "03:04", durationSec: 183.7 },
      { file: "love theme.mp3", title: "love theme", duration: "04:30", durationSec: 270.1 },
      { file: "one last time (Super Slowed)_EG.mp3", title: "one last time (Super Slowed)", tag: "Slowed", duration: "02:33", durationSec: 153.3 },
      { file: "甲辰花街国师塔夜游记 (Annual Memories).mp3", title: "甲辰花街國師塔夜遊記 (Annual Memories)", duration: "05:59", durationSec: 359.4 },
      { file: "蝴蝶.mp3", title: "蝴蝶", duration: "03:50", durationSec: 230.0 },
      { file: "送别.mp3", title: "送別", duration: "04:15", durationSec: 255.1 }
    ]
  },
  {
    id: "dingzi",
    name: "釘子",
    fullName: "《釘子》",
    folder: "钉子",
    gender: "female",
    genderLabel: "🌺 女性角色",
    coverImg: "cover/dingzi.jpg",
    symbol: "♟️ 塗黑的記憶・極限拉扯",
    soulDesc: "清醒強大的破局者、靠自己雙手往上爬的野心家、在最在乎的人面前「不敢拿起」的極致拉扯。",
    quote: "「我們兩個還真是默契，你求神塗黑了他的過往，他求神塗黑了你的記憶，誰也別把誰撿起來。」",
    tracks: [
      { file: "Nuit.mp3", title: "Nuit", duration: "03:25", durationSec: 205.1 },
      { file: "Secret.mp3", title: "Secret", duration: "03:06", durationSec: 185.7 },
      { file: "Secret变奏.mp3", title: "Secret 變奏", tag: "變奏版", duration: "02:49", durationSec: 168.9 },
      { file: "Seven Seals.mp3", title: "Seven Seals", duration: "03:33", durationSec: 212.8 },
      { file: "灿.mp3", title: "燦", duration: "06:22", durationSec: 382.0 },
      { file: "离心力.mp3", title: "離心力", duration: "05:33", durationSec: 333.0 },
      { file: "背过手.mp3", title: "背過手", duration: "04:26", durationSec: 266.3 }
    ]
  },
  {
    id: "guixiang",
    name: "歸鄉",
    fullName: "《歸鄉》",
    folder: "归乡",
    gender: "female",
    genderLabel: "🌺 女性角色",
    coverImg: "cover/guixiang.jpg",
    symbol: "🌾 放開的稻草・破繭和解",
    soulDesc: "曾在愛裡迷失方向的溺水者、經歷心碎與拉扯後的破繭重生、學會鬆開浮木並緊緊抱住自己的和解之旅。",
    quote: "「放開那根抓得滿手是血的稻草吧，這一次，去成為你自己。」",
    tracks: [
      { file: "Inspirational Shimmering.mp3", title: "Inspirational Shimmering", duration: "02:17", durationSec: 137.4 },
      { file: "坠落 (Demo).mp3", title: "墜落 (Demo)", tag: "Demo", duration: "04:44", durationSec: 284.2 },
      { file: "夢遊.mp3", title: "夢遊", duration: "03:44", durationSec: 224.2 },
      { file: "脏.mp3", title: "髒", duration: "04:31", durationSec: 270.6 },
      { file: "遗忘.mp3", title: "遺忘", duration: "04:26", durationSec: 266.4 }
    ]
  },
  {
    id: "meimeng",
    name: "美夢",
    fullName: "《美夢》",
    folder: "美梦",
    gender: "female",
    genderLabel: "🌺 女性角色",
    coverImg: "cover/meimeng.jpg",
    symbol: "🕯️ 穿越黑夜的眼睛・純粹救贖",
    soulDesc: "在具體苦難與家庭傷痕中掙扎的野草、遇見超越世俗定義的純粹救贖、為愛無悔奔赴的勇敢靈魂。",
    quote: "「在認識你之後，我回想過往時一點都不痛苦，因為透過你的眼睛，我看見的全是愛。」",
    tracks: [
      { file: "你我沉默在时间始前.mp3", title: "你我沉默在時間始前", duration: "03:17", durationSec: 197.3 },
      { file: "冰層下.mp3", title: "冰層下", duration: "03:54", durationSec: 234.4 },
      { file: "昨夜的枪声.mp3", title: "昨夜的槍聲", duration: "04:20", durationSec: 260.0 },
      { file: "梦醒时分.mp3", title: "夢醒時分", duration: "04:07", durationSec: 246.8 },
      { file: "蝴蝶(Demo).mp3", title: "蝴蝶 (Demo)", tag: "Demo", duration: "03:11", durationSec: 190.6 },
      { file: "西伯利亞.mp3", title: "西伯利亞", duration: "06:25", durationSec: 385.2 },
      { file: "送往繁星.mp3", title: "送往繁星", duration: "04:44", durationSec: 283.8 }
    ]
  },
  {
    id: "shengtun",
    name: "生吞",
    fullName: "《生吞》",
    folder: "生吞",
    gender: "male",
    genderLabel: "🌲 男性角色",
    coverImg: "cover/shengtun.jpg",
    symbol: "🚬 半支未抽完的煙・無聲之影",
    soulDesc: "自底層崛起的沉穩強者、不講世俗規則只看生存需求、將最深沉的愛意藏進影子裡的無聲守護。",
    quote: "「我這輩子只為那半支煙而活；影子無聲，但影子從未離開過你半步。」",
    tracks: [
      { file: "E\u0301phe\u0301me\u0300re.mp3", title: "Éphémère", duration: "01:43", durationSec: 103.1 },
      { file: "Secret.mp3", title: "Secret", duration: "03:06", durationSec: 185.7 },
      { file: "不知疲倦.mp3", title: "不知疲倦", duration: "04:05", durationSec: 244.7 },
      { file: "周转.mp3", title: "周轉", duration: "01:36", durationSec: 96.4 },
      { file: "壓.mp3", title: "壓", duration: "03:50", durationSec: 229.6 },
      { file: "是我.mp3", title: "是我", duration: "04:14", durationSec: 253.6 },
      { file: "最后的麻山.mp3", title: "最後的麻山", duration: "08:23", durationSec: 502.8 },
      { file: "病.mp3", title: "病", duration: "03:47", durationSec: 226.5 }
    ]
  },
  {
    id: "yuanwang",
    name: "遠望",
    fullName: "《遠望》",
    folder: "远望",
    gender: "male",
    genderLabel: "🌲 男性角色",
    coverImg: "cover/yuanwang.jpg",
    symbol: "🌙 逆著人海的悲憫・溫柔寬恕",
    soulDesc: "站在人群邊緣的孤獨掉隊者、溫柔到骨子裡的悲憫與寬恕、在黑夜盡頭與自我達成和解的通透靈魂。",
    quote: "「你是不是遇到了什麼困難？沒關係，哪怕你把刀扎向我，我也知道你只是太想救你在乎的人了。」",
    tracks: [
      { file: "Dirty Hair.mp3", title: "Dirty Hair", duration: "04:49", durationSec: 288.8 },
      { file: "同道中人 Night Thoughts.mp3", title: "同道中人 Night Thoughts", duration: "04:09", durationSec: 249.0 },
      { file: "坠落 (Demo).mp3", title: "墜落 (Demo)", tag: "Demo", duration: "04:44", durationSec: 284.2 },
      { file: "月球下的人.mp3", title: "月球下的人", duration: "04:44", durationSec: 284.0 },
      { file: "流年.mp3", title: "流年", duration: "04:37", durationSec: 277.0 }
    ]
  },
  {
    id: "yinping",
    name: "銀屏",
    fullName: "《銀屏》",
    folder: "银屏",
    gender: "male",
    genderLabel: "🌲 男性角色",
    coverImg: "cover/yinping.jpg",
    symbol: "🍦 盛夏的光明奶磚・赤誠守望",
    soulDesc: "滿懷赤誠與義氣的純真少年、為守護重要夥伴不惜孤身走入黑夜、緊守承諾與英雄夢的守望者。",
    quote: "「像曾經並肩作戰的那個夏天一樣，就算世界上有再多看不見的黑手，我也會替你們擋在前面。」",
    tracks: [
      { file: "tragedy.mp3", title: "tragedy", duration: "02:14", durationSec: 134.2 },
      { file: "城里的月光.mp3", title: "城裡的月光", duration: "05:21", durationSec: 321.4 },
      { file: "宇宙兄弟.mp3", title: "宇宙兄弟", duration: "07:57", durationSec: 476.7 },
      { file: "开往春天的地铁.mp3", title: "開往春天的地鐵", duration: "03:53", durationSec: 232.5 },
      { file: "我要你.mp3", title: "我要你", duration: "04:05", durationSec: 245.4 },
      { file: "最浪漫的事.mp3", title: "最浪漫的事", duration: "04:27", durationSec: 266.5 },
      { file: "道别是一件难事.mp3", title: "道別是一件難事", duration: "04:09", durationSec: 249.0 }
    ]
  },
  {
    id: "kongwu",
    name: "空屋",
    fullName: "《空屋》",
    folder: "空屋",
    gender: "male",
    genderLabel: "🌲 男性角色",
    coverImg: "cover/kongwu.jpg",
    symbol: "📄 滿室沙沙作響的稿紙・純愛迴響",
    soulDesc: "厭棄世俗物慾的純愛信仰者、直面現實生活對愛情的磨損與叩問、在執念盡頭迎來宿命迴響的孤高行者。",
    quote: "「當風把滿屋的稿紙吹得沙沙作響，那不是風在撲向你，那是我在擁抱你，是我不存在的心跳在一遍遍告訴你——我愛你。」",
    tracks: [
      { file: "上海观光客.mp3", title: "上海觀光客", duration: "03:34", durationSec: 213.8 },
      { file: "半身.mp3", title: "半身", duration: "05:12", durationSec: 311.7 },
      { file: "我不想一个人.mp3", title: "我不想一個人", duration: "04:20", durationSec: 259.9 },
      { file: "果然你还是.mp3", title: "果然你還是", duration: "06:18", durationSec: 378.0 },
      { file: "记忆隧道.mp3", title: "記憶隧道", duration: "06:39", durationSec: 399.2 }
    ]
  }
];

// Global Player State
const state = {
  viewMode: "overview",        // "overview" | "character"
  genderFilter: "all",         // "all" | "female" | "male"
  searchQuery: "",
  selectedCharId: "shengxia",  // Character currently viewed in playlist stage
  playingCharId: "shengxia",   // Character whose track is loaded in the player
  playingTrackIdx: 0,
  isPlaying: false,
  loopMode: "one",             // Default: "one" (單曲循環), can toggle to "all" (歌單循環)
  volume: 0.75,
  lastVolume: 0.75,
  isSeeking: false,
  triedUnicodeFallback: false
};

function getCharacterById(charId) {
  return CHARACTERS.find((c) => c.id === charId) || CHARACTERS[0];
}

function buildAudioSrc(folder, fileName, normForm = null) {
  const f = normForm ? fileName.normalize(normForm) : fileName;
  return `${encodeURIComponent(folder)}/${encodeURIComponent(f)}`;
}

function formatSeconds(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function getTotalDurationText(tracks) {
  const totalSec = tracks.reduce((acc, t) => acc + (t.durationSec || 0), 0);
  const mins = Math.round(totalSec / 60);
  return `約 ${mins} 分鐘`;
}

// =========================================================
// UI Rendering: Quick Character Strip, Gallery & Stage
// =========================================================

function renderQuickCharacterStrip() {
  const stripEl = document.getElementById("char-quick-strip");
  if (!stripEl) return;

  stripEl.innerHTML = CHARACTERS.map((ch) => {
    const isSelected = state.viewMode === "character" && state.selectedCharId === ch.id;
    const isPlayingChar = state.isPlaying && state.playingCharId === ch.id;
    return `
      <button
        type="button"
        class="char-strip-item ${isSelected ? "active" : ""} ${isPlayingChar ? "playing" : ""}"
        onclick="openCharacterPlaylist('${ch.id}')"
        title="點進《${ch.name}》專屬歌單（${ch.tracks.length} 首）"
      >
        <img src="${ch.coverImg}" alt="${ch.name}" class="char-strip-avatar" loading="lazy" />
        <span class="char-strip-name">${ch.name}</span>
        <span class="char-strip-count">${ch.tracks.length} 首</span>
      </button>
    `;
  }).join("");
}

function getFilteredCharacters() {
  const q = state.searchQuery.trim().toLowerCase();
  return CHARACTERS.filter((ch) => {
    if (state.genderFilter !== "all" && ch.gender !== state.genderFilter) {
      return false;
    }
    if (!q) return true;
    const matchChar =
      ch.name.toLowerCase().includes(q) ||
      ch.folder.toLowerCase().includes(q) ||
      ch.soulDesc.toLowerCase().includes(q) ||
      ch.symbol.toLowerCase().includes(q);
    const matchTrack = ch.tracks.some(
      (t) => t.title.toLowerCase().includes(q) || t.file.toLowerCase().includes(q)
    );
    return matchChar || matchTrack;
  });
}

function renderOverviewGallery() {
  const overviewEl = document.getElementById("overview-section");
  const stageEl = document.getElementById("playlist-stage-section");
  if (!overviewEl || !stageEl) return;

  if (state.viewMode !== "overview") {
    overviewEl.style.display = "none";
    stageEl.style.display = "block";
    return;
  }

  overviewEl.style.display = "block";
  stageEl.style.display = "none";

  const filtered = getFilteredCharacters();
  const q = state.searchQuery.trim().toLowerCase();

  if (filtered.length === 0) {
    overviewEl.innerHTML = `
      <div class="section-header-bar">
        <div class="section-header-title">🔍 找不到符合「${escapeHtml(state.searchQuery)}」的角色或曲目</div>
        <button type="button" class="back-overview-btn" onclick="clearSearch()">清除搜尋條件</button>
      </div>
    `;
    return;
  }

  const cardsHtml = filtered
    .map((ch) => {
      const isPlayingThisChar = state.playingCharId === ch.id && state.isPlaying;
      const previewTracks = q
        ? ch.tracks.filter(
            (t) => t.title.toLowerCase().includes(q) || t.file.toLowerCase().includes(q)
          )
        : ch.tracks.slice(0, 3);
      const displayPreviews = (previewTracks.length > 0 ? previewTracks : ch.tracks.slice(0, 3))
        .slice(0, 3)
        .map((t) => `<span class="preview-track-chip">♪ ${escapeHtml(t.title)}</span>`)
        .join("");

      return `
        <article
          class="char-gallery-card ${isPlayingThisChar ? "is-playing-char" : ""}"
          onclick="openCharacterPlaylist('${ch.id}')"
        >
          <div class="char-card-cover-wrap">
            <img src="${ch.coverImg}" alt="${ch.fullName} 角色封面" class="char-card-cover-img" loading="lazy" />
            <div class="char-card-cover-Shade"></div>
            <div class="char-card-badges">
              <span class="char-gender-pill">${ch.genderLabel}</span>
              <span class="char-track-count-pill">${ch.tracks.length} 首曲目</span>
            </div>
            <div
              class="char-card-play-overlay"
              onclick="event.stopPropagation(); quickPlayCharacter('${ch.id}')"
              title="直接播放《${ch.name}》歌單"
            >
              ${isPlayingThisChar ? "⏸" : "▶"}
            </div>
          </div>
          <div class="char-card-body">
            <div class="char-card-title-row">
              <h3 class="char-card-name">${ch.fullName}</h3>
              <span class="char-card-symbol">${ch.symbol.split("・")[0]}</span>
            </div>
            <p class="char-card-desc">${ch.soulDesc}</p>
            <div class="char-card-preview-tracks">
              ${displayPreviews}
              ${ch.tracks.length > 3 ? `<span class="preview-track-chip">+${ch.tracks.length - 3} 首...</span>` : ""}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  const filterTitleMap = {
    all: "✨ 《野菩薩》全角色專屬歌單總覽（8 位角色・共 51 首曲目）",
    female: "🌺 女性角色專屬歌單（盛夏・釘子・歸鄉・美夢）",
    male: "🌲 男性角色專屬歌單（生吞・遠望・銀屏・空屋）"
  };

  overviewEl.innerHTML = `
    <div class="section-header-bar">
      <div class="section-header-title">${filterTitleMap[state.genderFilter]}</div>
      <div class="section-header-sub">點選任一角色卡片進入專屬歌單聆聽（預設單曲循環播放）</div>
    </div>
    <div class="character-grid">
      ${cardsHtml}
    </div>
  `;
}

function renderPlaylistStage() {
  const stageEl = document.getElementById("playlist-stage-section");
  if (!stageEl) return;

  if (state.viewMode !== "character") {
    stageEl.style.display = "none";
    return;
  }

  stageEl.style.display = "block";
  const ch = getCharacterById(state.selectedCharId);
  const currentIdxInChars = CHARACTERS.findIndex((c) => c.id === ch.id);
  const prevChar = CHARACTERS[(currentIdxInChars - 1 + CHARACTERS.length) % CHARACTERS.length];
  const nextChar = CHARACTERS[(currentIdxInChars + 1) % CHARACTERS.length];

  const isThisCharPlaying = state.playingCharId === ch.id && state.isPlaying;
  const q = state.searchQuery.trim().toLowerCase();

  const tracksHtml = ch.tracks
    .map((track, idx) => {
      const isCurrentTrack = state.playingCharId === ch.id && state.playingTrackIdx === idx;
      const isTrackPlaying = isCurrentTrack && state.isPlaying;

      if (
        q &&
        !track.title.toLowerCase().includes(q) &&
        !track.file.toLowerCase().includes(q) &&
        !ch.name.toLowerCase().includes(q)
      ) {
        return "";
      }

      const indexDisplay = isCurrentTrack
        ? `<div class="eq-bars ${isTrackPlaying ? "" : "paused"}">
             <span class="eq-bar"></span>
             <span class="eq-bar"></span>
             <span class="eq-bar"></span>
           </div>`
        : String(idx + 1).padStart(2, "0");

      const loopBadgeText =
        state.loopMode === "one" ? "🔂 單曲循環中" : "🔁 歌單循環中";

      return `
        <div
          class="track-row ${isCurrentTrack ? "active" : ""}"
          onclick="selectAndPlayTrack('${ch.id}', ${idx})"
        >
          <div class="track-index-col">${indexDisplay}</div>
          <div class="track-main-col">
            <div class="track-title-line">
              <span class="track-title">${escapeHtml(track.title)}</span>
              ${track.tag ? `<span class="track-tag">${escapeHtml(track.tag)}</span>` : ""}
            </div>
            <div class="track-sub">${ch.fullName} 角色歌單 ・ 檔案：${escapeHtml(track.file.normalize("NFC"))}</div>
          </div>
          <div class="track-meta-col">
            <span class="track-loop-badge">${loopBadgeText}</span>
            <span class="track-duration">${track.duration}</span>
            <button
              type="button"
              class="track-play-btn"
              aria-label="${isTrackPlaying ? "暫停" : "播放"} ${escapeHtml(track.title)}"
              onclick="event.stopPropagation(); selectAndPlayTrack('${ch.id}', ${idx})"
            >
              ${isTrackPlaying ? "⏸" : "▶"}
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  stageEl.innerHTML = `
    <div class="playlist-stage">
      <div class="stage-top-nav">
        <button type="button" class="back-overview-btn" onclick="switchToOverview()">
          ← 返回全部角色總覽（8 位角色）
        </button>
        <div class="stage-nav-arrows">
          <button type="button" class="stage-step-btn" onclick="openCharacterPlaylist('${prevChar.id}')">
            ‹ 上一位：${prevChar.name}
          </button>
          <button type="button" class="stage-step-btn" onclick="openCharacterPlaylist('${nextChar.id}')">
            下一位：${nextChar.name} ›
          </button>
        </div>
      </div>

      <div class="stage-hero">
        <div
          class="stage-cover-box"
          onclick="openCoverLightbox('${ch.coverImg}', '${ch.fullName} 官方角色封面')"
          title="點擊放大檢視《${ch.name}》角色封面"
        >
          <img src="${ch.coverImg}" alt="${ch.fullName} 角色封面" class="stage-cover-img" />
          <span class="cover-zoom-badge">🔍 放大封面</span>
        </div>

        <div class="stage-info">
          <div class="stage-eyebrow">
            <span>${ch.genderLabel}</span>
            <span>｜</span>
            <span>${ch.symbol}</span>
          </div>

          <div class="stage-title-row">
            <h2 class="stage-char-name">${ch.fullName} 專屬歌單</h2>
            <span class="stage-meta-stats">共 ${ch.tracks.length} 首曲目 ・ ${getTotalDurationText(ch.tracks)}</span>
          </div>

          <div class="stage-soul-box">
            <strong>【靈魂底色】</strong>${ch.soulDesc}
          </div>

          <div class="stage-quote">${ch.quote}</div>

          <div class="stage-actions">
            <button type="button" class="btn-primary-klein" onclick="quickPlayCharacter('${ch.id}')">
              <span>${isThisCharPlaying ? "⏸ 暫停播放" : "▶ 播放《" + ch.name + "》歌單"}</span>
            </button>
            <button
              type="button"
              class="btn-secondary-silver"
              onclick="openCoverLightbox('${ch.coverImg}', '${ch.fullName} 官方角色封面')"
            >
              🖼️ 檢視角色海報大圖
            </button>
          </div>
        </div>
      </div>

      <div class="tracklist-container">
        <div class="tracklist-header">
          <span>🎵 點選下方曲目即可開始聆聽（預設單首歌曲無限循環播放）</span>
          <span>時長 / 狀態</span>
        </div>
        <div class="track-list">
          ${tracksHtml || `<div style="padding:18px; color:var(--text-muted); text-align:center;">此角色歌單中沒有符合搜尋關鍵字的曲目</div>`}
        </div>
      </div>
    </div>
  `;
}

function renderAll() {
  renderQuickCharacterStrip();
  renderOverviewGallery();
  renderPlaylistStage();
  updateBottomPlayerUI();
}

// =========================================================
// Navigation & Filtering Actions
// =========================================================

function openCharacterPlaylist(charId) {
  state.selectedCharId = charId;
  state.viewMode = "character";
  renderAll();
  const stageSection = document.getElementById("playlist-stage-section");
  if (stageSection) {
    stageSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function switchToOverview() {
  state.viewMode = "overview";
  renderAll();
}

function setGenderFilter(filterVal) {
  state.genderFilter = filterVal;
  state.viewMode = "overview";
  document.querySelectorAll(".filter-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === filterVal);
  });
  renderAll();
}

function onSearchInput(val) {
  state.searchQuery = val;
  const clearBtn = document.getElementById("search-clear-btn");
  if (clearBtn) {
    clearBtn.classList.toggle("visible", val.trim().length > 0);
  }
  renderAll();
}

function clearSearch() {
  const input = document.getElementById("search-input");
  if (input) input.value = "";
  onSearchInput("");
}

// =========================================================
// Core Audio Playback Engine
// =========================================================

function getAudioElement() {
  return document.getElementById("main-audio");
}

function loadTrackIntoAudio(charId, trackIdx, autoPlay = false) {
  const audio = getAudioElement();
  if (!audio) return;

  const ch = getCharacterById(charId);
  const safeIdx = Math.max(0, Math.min(trackIdx, ch.tracks.length - 1));
  const track = ch.tracks[safeIdx];

  state.playingCharId = ch.id;
  state.playingTrackIdx = safeIdx;
  state.triedUnicodeFallback = false;

  audio.src = buildAudioSrc(ch.folder, track.file);
  audio.loop = state.loopMode === "one";
  audio.volume = state.volume;

  updateMediaSession(ch, track);
  updateBottomPlayerUI();

  if (autoPlay) {
    playCurrentAudio();
  }
}

function playCurrentAudio() {
  const audio = getAudioElement();
  if (!audio) return;

  if (!audio.getAttribute("src")) {
    loadTrackIntoAudio(state.playingCharId, state.playingTrackIdx, false);
  }

  audio.loop = state.loopMode === "one";
  audio.volume = state.volume;

  audio
    .play()
    .then(() => {
      state.isPlaying = true;
      renderAll();
    })
    .catch((err) => {
      console.warn("Audio playback interrupted or blocked:", err);
      state.isPlaying = false;
      renderAll();
    });
}

function pauseCurrentAudio() {
  const audio = getAudioElement();
  if (!audio) return;
  audio.pause();
  state.isPlaying = false;
  renderAll();
}

function toggleMainPlayPause() {
  if (state.isPlaying) {
    pauseCurrentAudio();
  } else {
    playCurrentAudio();
  }
}

function selectAndPlayTrack(charId, trackIdx) {
  const isSameTrack = state.playingCharId === charId && state.playingTrackIdx === trackIdx;
  if (isSameTrack) {
    toggleMainPlayPause();
    return;
  }
  loadTrackIntoAudio(charId, trackIdx, true);
  const ch = getCharacterById(charId);
  const track = ch.tracks[trackIdx];
  showToast(`🎵 正在播放：${ch.fullName} — ${track.title}`);
}

function quickPlayCharacter(charId) {
  state.selectedCharId = charId;
  state.viewMode = "character";
  if (state.playingCharId === charId) {
    toggleMainPlayPause();
  } else {
    loadTrackIntoAudio(charId, 0, true);
    const ch = getCharacterById(charId);
    showToast(`🎵 已進入並播放《${ch.name}》專屬歌單`);
  }
}

function playPrevTrack() {
  const ch = getCharacterById(state.playingCharId);
  const prevIdx = (state.playingTrackIdx - 1 + ch.tracks.length) % ch.tracks.length;
  loadTrackIntoAudio(ch.id, prevIdx, true);
}

function playNextTrack() {
  const ch = getCharacterById(state.playingCharId);
  const nextIdx = (state.playingTrackIdx + 1) % ch.tracks.length;
  loadTrackIntoAudio(ch.id, nextIdx, true);
}

function toggleLoopMode() {
  const audio = getAudioElement();
  state.loopMode = state.loopMode === "one" ? "all" : "one";
  if (audio) {
    audio.loop = state.loopMode === "one";
  }
  renderAll();
  showToast(
    state.loopMode === "one"
      ? "🔂 已切換為【單曲循環播放】（預設模式）"
      : "🔁 已切換為【角色歌單順序循環】"
  );
}

// =========================================================
// Seek Bar & Volume Control
// =========================================================

function updateSliderFill(sliderEl, fraction) {
  if (!sliderEl) return;
  const pct = Math.max(0, Math.min(100, Math.round(fraction * 100)));
  sliderEl.style.background = `linear-gradient(90deg, #2952ff 0%, #7c9bff ${pct}%, rgba(255, 255, 255, 0.16) ${pct}%)`;
}

function onSeekInput(val) {
  state.isSeeking = true;
  const audio = getAudioElement();
  const curLabel = document.getElementById("time-current");
  const seekSlider = document.getElementById("seek-slider");
  const ch = getCharacterById(state.playingCharId);
  const track = ch.tracks[state.playingTrackIdx];
  const duration = (audio && Number.isFinite(audio.duration) && audio.duration > 0)
    ? audio.duration
    : (track ? track.durationSec : 100);

  const targetSec = (parseFloat(val) / 100) * duration;
  if (curLabel) {
    curLabel.textContent = formatSeconds(targetSec);
  }
  updateSliderFill(seekSlider, parseFloat(val) / 100);
}

function onSeekChange(val) {
  const audio = getAudioElement();
  const ch = getCharacterById(state.playingCharId);
  const track = ch.tracks[state.playingTrackIdx];
  if (audio) {
    const duration = (Number.isFinite(audio.duration) && audio.duration > 0)
      ? audio.duration
      : (track ? track.durationSec : 0);
    if (duration > 0) {
      audio.currentTime = (parseFloat(val) / 100) * duration;
    }
  }
  state.isSeeking = false;
}

function setPlayerVolume(val) {
  const parsed = Math.max(0, Math.min(1, parseFloat(val)));
  state.volume = parsed;
  if (parsed > 0) {
    state.lastVolume = parsed;
  }

  const audio = getAudioElement();
  if (audio) {
    audio.volume = parsed;
    audio.muted = parsed === 0;
  }

  try {
    localStorage.setItem("yps_player_volume", String(parsed));
  } catch (e) {}

  updateVolumeUI();
}

function toggleMuteVolume() {
  if (state.volume > 0) {
    state.lastVolume = state.volume;
    setPlayerVolume(0);
    showToast("🔇 已靜音");
  } else {
    const restore = state.lastVolume > 0 ? state.lastVolume : 0.75;
    setPlayerVolume(restore);
    showToast(`🔊 已恢復音量 (${Math.round(restore * 100)}%)`);
  }
}

function updateVolumeUI() {
  const volSlider = document.getElementById("volume-slider");
  const volPct = document.getElementById("volume-pct");
  const muteBtn = document.getElementById("mute-toggle-btn");

  if (volSlider) {
    volSlider.value = state.volume;
    updateSliderFill(volSlider, state.volume);
  }
  if (volPct) {
    volPct.textContent = `${Math.round(state.volume * 100)}%`;
  }
  if (muteBtn) {
    if (state.volume === 0) {
      muteBtn.textContent = "🔇";
      muteBtn.title = "取消靜音";
    } else if (state.volume < 0.5) {
      muteBtn.textContent = "🔉";
      muteBtn.title = "靜音";
    } else {
      muteBtn.textContent = "🔊";
      muteBtn.title = "靜音";
    }
  }
}

function updateBottomPlayerUI() {
  const ch = getCharacterById(state.playingCharId);
  const track = ch.tracks[state.playingTrackIdx] || ch.tracks[0];

  const coverEl = document.getElementById("np-cover-img");
  const titleEl = document.getElementById("np-track-title");
  const charEl = document.getElementById("np-char-name");
  const playBtn = document.getElementById("ctrl-play-main");
  const loopBtn = document.getElementById("loop-mode-btn");
  const totalTimeEl = document.getElementById("time-total");

  if (coverEl) {
    coverEl.src = ch.coverImg;
    coverEl.alt = ch.fullName;
  }
  if (titleEl) {
    titleEl.textContent = track.title;
  }
  if (charEl) {
    charEl.innerHTML = `<span>${ch.fullName} 專屬歌單</span> <span>・ 第 ${state.playingTrackIdx + 1}/${ch.tracks.length} 首</span>`;
  }
  if (playBtn) {
    playBtn.textContent = state.isPlaying ? "⏸" : "▶";
    playBtn.setAttribute("aria-label", state.isPlaying ? "暫停" : "播放");
  }
  if (loopBtn) {
    loopBtn.innerHTML =
      state.loopMode === "one"
        ? `<span>🔂</span><span>單曲循環</span>`
        : `<span>🔁</span><span>歌單循環</span>`;
  }
  if (totalTimeEl && track) {
    totalTimeEl.textContent = track.duration;
  }

  updateVolumeUI();
}

function updateMediaSession(ch, track) {
  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: `${ch.fullName} 角色歌單`,
        album: "《野菩薩》劇本殺原聲配樂集",
        artwork: [{ src: ch.coverImg, sizes: "512x512", type: "image/jpeg" }]
      });
      navigator.mediaSession.setActionHandler("play", () => playCurrentAudio());
      navigator.mediaSession.setActionHandler("pause", () => pauseCurrentAudio());
      navigator.mediaSession.setActionHandler("previoustrack", () => playPrevTrack());
      navigator.mediaSession.setActionHandler("nexttrack", () => playNextTrack());
    } catch (e) {}
  }
}

// =========================================================
// Lightbox & Toast Helpers
// =========================================================

function openCoverLightbox(imgSrc, title) {
  const modal = document.getElementById("cover-modal");
  const imgEl = document.getElementById("cover-modal-img");
  const titleEl = document.getElementById("cover-modal-title");
  if (!modal || !imgEl) return;

  if (titleEl) titleEl.textContent = `🖼️ ${title}`;
  imgEl.src = imgSrc;
  modal.classList.add("open");
}

function closeCoverLightbox() {
  const modal = document.getElementById("cover-modal");
  if (modal) modal.classList.remove("open");
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// =========================================================
// Initialization & Event Listeners
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  // Restore saved volume
  try {
    const savedVol = localStorage.getItem("yps_player_volume");
    if (savedVol !== null) {
      const v = parseFloat(savedVol);
      if (Number.isFinite(v) && v >= 0 && v <= 1) {
        state.volume = v;
        if (v > 0) state.lastVolume = v;
      }
    }
  } catch (e) {}

  const audio = getAudioElement();
  if (audio) {
    // Load initial default track metadata without auto-playing
    loadTrackIntoAudio(state.playingCharId, state.playingTrackIdx, false);

    audio.addEventListener("timeupdate", () => {
      if (state.isSeeking) return;
      const curLabel = document.getElementById("time-current");
      const totLabel = document.getElementById("time-total");
      const seekSlider = document.getElementById("seek-slider");
      const ch = getCharacterById(state.playingCharId);
      const track = ch.tracks[state.playingTrackIdx];

      const cur = audio.currentTime || 0;
      const dur =
        Number.isFinite(audio.duration) && audio.duration > 0
          ? audio.duration
          : track
          ? track.durationSec
          : 0;

      if (curLabel) curLabel.textContent = formatSeconds(cur);
      if (totLabel && dur > 0) totLabel.textContent = formatSeconds(dur);
      if (seekSlider && dur > 0) {
        const pct = (cur / dur) * 100;
        seekSlider.value = pct;
        updateSliderFill(seekSlider, cur / dur);
      }
    });

    audio.addEventListener("loadedmetadata", () => {
      const totLabel = document.getElementById("time-total");
      if (totLabel && Number.isFinite(audio.duration) && audio.duration > 0) {
        totLabel.textContent = formatSeconds(audio.duration);
      }
    });

    audio.addEventListener("ended", () => {
      if (state.loopMode === "one") {
        // Fallback in case browser didn't loop automatically
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else {
        playNextTrack();
      }
    });

    // Automatic NFC / NFD filename fallback for cross-platform servers
    audio.addEventListener("error", () => {
      if (!state.triedUnicodeFallback) {
        state.triedUnicodeFallback = true;
        const ch = getCharacterById(state.playingCharId);
        const track = ch.tracks[state.playingTrackIdx];
        if (track) {
          audio.src = buildAudioSrc(ch.folder, track.file, "NFC");
          if (state.isPlaying) {
            audio.play().catch(() => {});
          }
        }
      }
    });
  }

  // Keyboard shortcuts (Space: play/pause, Left/Right: seek, Up/Down: volume)
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (e.code === "Space") {
      e.preventDefault();
      toggleMainPlayPause();
    } else if (e.code === "ArrowRight" && audio) {
      e.preventDefault();
      audio.currentTime = Math.min(audio.duration || 9999, (audio.currentTime || 0) + 5);
    } else if (e.code === "ArrowLeft" && audio) {
      e.preventDefault();
      audio.currentTime = Math.max(0, (audio.currentTime || 0) - 5);
    }
  });

  renderAll();
});
