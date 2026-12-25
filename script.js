const STORAGE_KEY = "flora_go_unlocked_v1";
const GARDEN_KEY = "flora_go_garden_v1";
const WATER_PRICE_COINS = 2;

const GROW_DURATION_MS = 60 * 1000;      // Fallback default: 60 detik tumbuh penuh
const WATER_REMIND_AFTER_MS = 20 * 1000; // 20 detik setelah ditanam/disiram mulai butuh air
const DEAD_AFTER_DRY_MS = 25 * 1000;     // 25 detik setelah butuh air -> mati jika tidak disiram

const MAX_PLANT_LEVEL = 30;
const EXP_COST_PER_PLANT_LEVEL = 25;

const SECRET_PLOTS_COUNT = 6;
const SECRET_GROW_MS = 25 * 1000; // 25 detik tumbuh di Kebun Rahasia

const SAFE_EMOJI_MAP = {
  "🪷": "🌸",
  "🪴": "🌱",
  "🪻": "💜",
  "🖤": "🌺",
  "🪵": "🌳",
  "🍈": "🍏",
  "🍒": "🍓",
  "🥭": "🍑",
  "🤍": "🌼"
};

function getSafePlantEmoji(emoji) {
  return SAFE_EMOJI_MAP[emoji] || emoji || "🌿";
}

const LOCKED_PLANT_SVGS = [
  // Variasi 0: Daun & tangkai hitam
  `<svg class="locked-plant-svg" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><path fill="#090d0b" d="M30 56V26h4v30h-4z"/><path fill="#090d0b" d="M32 42C17 42 9 32 9 20c13 0 23 9 23 22z"/><path fill="#090d0b" d="M32 34c0-14 10-25 23-25 0 14-10 25-23 25z"/><rect fill="#090d0b" x="19" y="54" width="26" height="4" rx="2"/></svg>`,
  // Variasi 1: Bunga & daun hitam
  `<svg class="locked-plant-svg" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><rect fill="#090d0b" x="30" y="28" width="4" height="28" rx="2"/><circle fill="#090d0b" cx="32" cy="20" r="5.5"/><circle fill="#090d0b" cx="21" cy="24" r="5.5"/><circle fill="#090d0b" cx="43" cy="24" r="5.5"/><circle fill="#090d0b" cx="24" cy="13" r="5.5"/><circle fill="#090d0b" cx="40" cy="13" r="5.5"/><path fill="#090d0b" d="M32 46c-9 0-15-5-15-12 8 0 15 5 15 12z"/></svg>`,
  // Variasi 2: Pohon rimbun hitam
  `<svg class="locked-plant-svg" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><rect fill="#090d0b" x="29" y="34" width="6" height="22" rx="2"/><circle fill="#090d0b" cx="32" cy="22" r="12.5"/><circle fill="#090d0b" cx="21" cy="28" r="9.5"/><circle fill="#090d0b" cx="43" cy="28" r="9.5"/><rect fill="#090d0b" x="18" y="54" width="28" height="4" rx="2"/></svg>`,
  // Variasi 3: Tanaman dalam pot hitam
  `<svg class="locked-plant-svg" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><path fill="#090d0b" d="M19 38h26l-3.2 17H22.2L19 38z"/><rect fill="#090d0b" x="30" y="14" width="4" height="25" rx="2"/><path fill="#090d0b" d="M32 24c-9 0-15-5-15-12 9 0 15 5 15 12z"/><path fill="#090d0b" d="M32 29c9 0 15-5 15-12-9 0-15 5-15 12z"/></svg>`
];

const SYNTHETIC_SEED_TEMPLATES = [
  {
    id: "synth-lumina-spora",
    name: "Benih Buatan Lumina-Spora",
    emoji: "🧪",
    plantEmoji: "💜",
    plantName: "Flora Buatan Lumina"
  },
  {
    id: "synth-prism-kelopak",
    name: "Benih Buatan Prisma-Kelopak",
    emoji: "🧬",
    plantEmoji: "🌸",
    plantName: "Flora Buatan Prisma"
  },
  {
    id: "synth-aether-daun",
    name: "Benih Buatan Aether-Daun",
    emoji: "🔮",
    plantEmoji: "🌵",
    plantName: "Flora Buatan Aether"
  },
  {
    id: "synth-nova-tunas",
    name: "Benih Buatan Nova-Tunas",
    emoji: "⚗️",
    plantEmoji: "🎍",
    plantName: "Flora Buatan Nova"
  }
];

const PLANTS_DATA = [
  // --- 1-11: PULAU JAWA ---
  {
    id: "melati-putih",
    name: "Melati Putih",
    latin: "Jasminum sambac",
    region: "Jawa & Sumatra",
    rarity: "Common",
    emoji: "🌼",
    growDurationMs: 40 * 1000,
    growthNote: "Perdu berbunga cepat",
    lat: -6.2088,
    lng: 106.8456,
    info: "Bunga nasional Indonesia (Puspa Bangsa) yang dikenal dengan aromanya yang harum."
  },
  {
    id: "pohon-pisang",
    name: "Pohon Pisang",
    latin: "Musa paradisiaca",
    region: "Seluruh Indonesia",
    rarity: "Common",
    emoji: "🍌",
    growDurationMs: 35 * 1000,
    growthNote: "Terna tropis tumbuh pesat",
    lat: -7.7956,
    lng: 110.3695,
    info: "Tumbuhan tropis yang sangat mudah ditemui di berbagai wilayah Indonesia."
  },
  {
    id: "edelweis-jawa",
    name: "Edelweis Jawa",
    latin: "Anaphalis javanica",
    region: "Pegunungan Jawa",
    rarity: "Epic",
    emoji: "🌾",
    growDurationMs: 95 * 1000,
    growthNote: "Tumbuh lambat di dataran tinggi",
    lat: -7.9425,
    lng: 112.953,
    info: "Tumbuhan pegunungan yang sering disebut bunga abadi karena tidak mudah layu."
  },
  {
    id: "bunga-bangkai-jawa",
    name: "Bunga Bangkai Jangkung",
    latin: "Amorphophallus titanum",
    region: "Jawa Barat & Sumatra",
    rarity: "Legend",
    emoji: "🌷",
    growDurationMs: 120 * 1000,
    growthNote: "Siklus umbi raksasa sangat lama",
    lat: -6.5971,
    lng: 106.806,
    info: "Tumbuhan dengan perbungaan majemuk raksasa yang tumbuh di hutan hujan tropis."
  },
  {
    id: "sawo-kecik",
    name: "Sawo Kecik",
    latin: "Manilkara kauki",
    region: "Jawa Tengah & DIY",
    rarity: "Uncommon",
    emoji: "🌳",
    growDurationMs: 75 * 1000,
    growthNote: "Pohon peneduh berfase sedang",
    lat: -7.7956,
    lng: 110.3695,
    info: "Pohon peneduh dan tanaman khas pekarangan/keraton di Jawa yang memiliki buah kecil manis."
  },
  {
    id: "jamuju",
    name: "Jamuju",
    latin: "Podocarpus imbricatus",
    region: "Pegunungan Jawa",
    rarity: "Rare",
    emoji: "🌲",
    growDurationMs: 90 * 1000,
    growthNote: "Konifer pegunungan tumbuh bertahap",
    lat: -7.245,
    lng: 109.923,
    info: "Pohon konifer asli pegunungan tropis yang tumbuh subur di dataran tinggi Jawa."
  },
  {
    id: "kepel",
    name: "Buah Kepel",
    latin: "Stelechocarpus burahol",
    region: "Yogyakarta & Jawa Tengah",
    rarity: "Epic",
    emoji: "🍒",
    growDurationMs: 95 * 1000,
    growthNote: "Pohon buah langka fase sedang-lambat",
    lat: -7.8014,
    lng: 110.3647,
    info: "Pohon buah langka khas Jawa yang dikenal sebagai flora identitas Daerah Istimewa Yogyakarta."
  },
  {
    id: "kantong-semar-jawa",
    name: "Kantong Semar Jawa",
    latin: "Nepenthes gymnamphora",
    region: "Pegunungan Jawa",
    rarity: "Epic",
    emoji: "🪴",
    growDurationMs: 85 * 1000,
    growthNote: "Membentuk kantong bertahap",
    lat: -7.172,
    lng: 107.638,
    info: "Jenis kantong semar yang hidup di hutan pegunungan dan perbukitan basah di Pulau Jawa."
  },
  {
    id: "bakau-hitam",
    name: "Bakau Hitam",
    latin: "Rhizophora mucronata",
    region: "Pesisir Utara Jawa",
    rarity: "Common",
    emoji: "🌿",
    growDurationMs: 55 * 1000,
    growthNote: "Tumbuhan pesisir fase menengah",
    lat: -6.9667,
    lng: 110.4167,
    info: "Tumbuhan pesisir berakar tunjang yang membantu menahan abrasi pantai."
  },
  {
    id: "kantong-semar-kalimantan",
    name: "Kantong Semar",
    latin: "Nepenthes sp.",
    region: "Kalimantan & Sumatra",
    rarity: "Uncommon",
    emoji: "🪴",
    growDurationMs: 65 * 1000,
    growthNote: "Tumbuhan merambat/kantong sedang",
    lat: 0.0263,
    lng: 109.3425,
    info: "Tumbuhan karnivora unik yang menjebak serangga di dalam kantongnya."
  },
  {
    id: "anggrek-bulan",
    name: "Anggrek Bulan",
    latin: "Phalaenopsis amabilis",
    region: "Sulawesi, Kalimantan & Jawa",
    rarity: "Rare",
    emoji: "🌸",
    growDurationMs: 75 * 1000,
    growthNote: "Anggrek epifit mekar bertahap",
    lat: -1.43,
    lng: 114.6,
    info: "Puspa Pesona Indonesia yang sering tumbuh menempel pada batang pohon di hutan tropis."
  },

  // --- 12-16: SUMATRA ---
  {
    id: "rafflesia",
    name: "Padma Raksasa",
    latin: "Rafflesia arnoldii",
    region: "Bengkulu & Sumatra",
    rarity: "Secret",
    emoji: "🌺",
    growDurationMs: 130 * 1000,
    growthNote: "Parasit hutan langka sangat lambat",
    lat: -3.7928,
    lng: 102.2608,
    info: "Puspa Langka dengan ukuran bunga tunggal sangat besar yang hidup di hutan Sumatra."
  },
  {
    id: "andaleh",
    name: "Andaleh",
    latin: "Morus macroura",
    region: "Sumatra Barat",
    rarity: "Rare",
    emoji: "🍃",
    growDurationMs: 80 * 1000,
    growthNote: "Pohon hutan tropis fase sedang",
    lat: -0.9471,
    lng: 100.4172,
    info: "Pohon khas Sumatra Barat yang memiliki nilai budaya dan ekologi di hutan tropis."
  },
  {
    id: "kemenyan-sumatra",
    name: "Kemenyan Sumatra",
    latin: "Styrax benzoin",
    region: "Sumatra Utara",
    rarity: "Uncommon",
    emoji: "🌲",
    growDurationMs: 70 * 1000,
    growthNote: "Pohon resin berfase sedang",
    lat: 2.3333,
    lng: 99.0667,
    info: "Pohon penghasil getah resin aromatik yang telah lama dibudidayakan di Sumatra."
  },
  {
    id: "pinang-merah",
    name: "Pinang Merah",
    latin: "Cyrtostachys renda",
    region: "Jambi & Sumatra",
    rarity: "Rare",
    emoji: "🌴",
    growDurationMs: 85 * 1000,
    growthNote: "Palem rawa tumbuh bertahap",
    lat: -1.6101,
    lng: 103.6131,
    info: "Palem hias berpelepah merah mencolok yang tumbuh di rawa gambut dan hutan Sumatra."
  },
  {
    id: "bakung-putih",
    name: "Bakung Hutan",
    latin: "Crinum asiaticum",
    region: "Sumatra & Pesisir Nusantara",
    rarity: "Common",
    emoji: "🤍",
    growDurationMs: 42 * 1000,
    growthNote: "Herba pesisir relatif cepat tumbuh",
    lat: -5.4292,
    lng: 105.261,
    info: "Tumbuhan herba berdaun lebar dan bunga putih harum yang mudah tumbuh di daerah tropis."
  },

  // --- 17-20: KALIMANTAN ---
  {
    id: "tengkawang",
    name: "Tengkawang",
    latin: "Shorea macrophylla",
    region: "Kalimantan Barat",
    rarity: "Rare",
    emoji: "🌰",
    growDurationMs: 95 * 1000,
    growthNote: "Dipterokarpa hutan tumbuh lambat",
    lat: -0.0263,
    lng: 109.3425,
    info: "Pohon dipterokarpa khas Kalimantan yang menghasilkan biji kaya minyak nabati."
  },
  {
    id: "anggrek-hitam",
    name: "Anggrek Hitam Kalimantan",
    latin: "Coelogyne pandurata",
    region: "Kalimantan Timur",
    rarity: "Legend",
    emoji: "🖤",
    growDurationMs: 110 * 1000,
    growthNote: "Anggrek endemik langka tumbuh lambat",
    lat: -0.5022,
    lng: 117.1536,
    info: "Anggrek langka khas Kalimantan dengan lidah bunga berwarna hitam keunguan."
  },
  {
    id: "kasturi-kalimantan",
    name: "Mangga Kasturi",
    latin: "Mangifera casturi",
    region: "Kalimantan Selatan",
    rarity: "Epic",
    emoji: "🥭",
    growDurationMs: 90 * 1000,
    growthNote: "Pohon buah endemik fase lambat",
    lat: -3.3194,
    lng: 114.5908,
    info: "Jenis mangga endemik Kalimantan Selatan yang berukuran kecil dengan aroma khas."
  },
  {
    id: "pakis-haji-kalimantan",
    name: "Pakis Tropis",
    latin: "Cyathea sp.",
    region: "Hutan Kalimantan",
    rarity: "Common",
    emoji: "🌿",
    growDurationMs: 48 * 1000,
    growthNote: "Tumbuhan paku hutan cukup cepat",
    lat: 1.2379,
    lng: 110.3592,
    info: "Tumbuhan paku berbatang yang tumbuh di area lembap dan teduh hutan tropis."
  },

  // --- 21-24: SULAWESI ---
  {
    id: "eboni-sulawesi",
    name: "Kayu Eboni Sulawesi",
    latin: "Diospyros celebica",
    region: "Sulawesi Tengah & Utara",
    rarity: "Legend",
    emoji: "🪵",
    growDurationMs: 125 * 1000,
    growthNote: "Kayu hitam keras tumbuh sangat lambat",
    lat: -1.4748,
    lng: 124.8421,
    info: "Kayu hitam eksotis endemik Sulawesi yang bertekstur halus dan bernilai tinggi."
  },
  {
    id: "bitti-sulawesi",
    name: "Pohon Bitti",
    latin: "Vitex cofassus",
    region: "Sulawesi Selatan",
    rarity: "Uncommon",
    emoji: "🌳",
    growDurationMs: 70 * 1000,
    growthNote: "Pohon kayu keras fase sedang",
    lat: -5.1477,
    lng: 119.4327,
    info: "Pohon kayu keras asli Sulawesi yang secara tradisional digunakan dalam pembuatan perahu."
  },
  {
    id: "linggua",
    name: "Linggua",
    latin: "Pterocarpus indicus",
    region: "Sulawesi Tenggara",
    rarity: "Rare",
    emoji: "🌻",
    growDurationMs: 80 * 1000,
    growthNote: "Pohon kanopi lebar fase sedang",
    lat: -3.9985,
    lng: 122.5129,
    info: "Pohon berkanopi rindang dengan bunga kuning cerah yang juga dikenal sebagai angsana."
  },
  {
    id: "rotan-sulawesi",
    name: "Rotan Tropis",
    latin: "Calamus sp.",
    region: "Hutan Sulawesi",
    rarity: "Common",
    emoji: "🎋",
    growDurationMs: 45 * 1000,
    growthNote: "Tumbuhan merambat cepat menjalar",
    lat: -0.8987,
    lng: 119.8707,
    info: "Tumbuhan merambat berduri di hutan tropis yang lentur dan kuat."
  },

  // --- 25-27: BALI & NUSA TENGGARA ---
  {
    id: "majegau",
    name: "Majegau",
    latin: "Dysoxylum densiflorum",
    region: "Bali",
    rarity: "Epic",
    emoji: "🌸",
    growDurationMs: 95 * 1000,
    growthNote: "Pohon kayu harum tumbuh lambat",
    lat: -8.3405,
    lng: 115.092,
    info: "Pohon kayu harum yang dikenal sebagai flora identitas Pulau Bali."
  },
  {
    id: "cendana-ntt",
    name: "Kayu Cendana",
    latin: "Santalum album",
    region: "Nusa Tenggara Timur",
    rarity: "Legend",
    emoji: "🪵",
    growDurationMs: 120 * 1000,
    growthNote: "Pohon aromatik tumbuh lambat",
    lat: -10.1772,
    lng: 123.607,
    info: "Pohon bernilai tinggi asal Nusa Tenggara dengan kayu beraroma khas."
  },
  {
    id: "kelicung",
    name: "Kelicung / Kesambi",
    latin: "Schleichera oleosa",
    region: "Nusa Tenggara Barat",
    rarity: "Uncommon",
    emoji: "🍏",
    growDurationMs: 68 * 1000,
    growthNote: "Tahan kering berfase sedang",
    lat: -8.5833,
    lng: 116.1167,
    info: "Pohon tropis tahan kering yang tumbuh di kawasan padang savana dan perbukitan Nusa Tenggara."
  },

  // --- 28-30: MALUKU & PAPUA ---
  {
    id: "cengkeh-maluku",
    name: "Pohon Cengkeh",
    latin: "Syzygium aromaticum",
    region: "Maluku & Maluku Utara",
    rarity: "Rare",
    emoji: "🌿",
    growDurationMs: 85 * 1000,
    growthNote: "Pohon rempah tumbuh bertahap",
    lat: -3.6954,
    lng: 128.1814,
    info: "Rempah legendaris asal Kepulauan Maluku yang kuncup bunganya beraroma kuat."
  },
  {
    id: "matoa-papua",
    name: "Matoa",
    latin: "Pometia pinnata",
    region: "Papua",
    rarity: "Uncommon",
    emoji: "🍈",
    growDurationMs: 72 * 1000,
    growthNote: "Pohon buah tropis fase sedang",
    lat: -2.5337,
    lng: 140.7181,
    info: "Buah khas Papua dengan cita rasa unik yang sering disebut perpaduan rambutan, kelengkeng, dan leci."
  },
  {
    id: "anggrek-hartinah",
    name: "Anggrek Hartinah",
    latin: "Cymbidium hartinahianum",
    region: "Danau Toba & Dataran Tinggi Nusantara",
    rarity: "Secret",
    emoji: "✨",
    growDurationMs: 115 * 1000,
    growthNote: "Anggrek dataran tinggi langka",
    lat: 2.6882,
    lng: 98.8756,
    info: "Anggrek langka berpenampilan anggun yang menjadi salah satu koleksi paling dicari di Nusantara."
  }
];

const plantGallery = document.getElementById("plant-gallery");
const progressBadge = document.getElementById("progress-badge");
const btnResetProgress = document.getElementById("btn-reset-progress");
const btnStartGame = document.getElementById("btn-start-game");

const gallerySearch = document.getElementById("gallery-search");
const galleryRarityFilter = document.getElementById("gallery-rarity-filter");
const gardenSearch = document.getElementById("garden-search");
const gardenRarityFilter = document.getElementById("garden-rarity-filter");

const statLevel = document.getElementById("stat-level");
const statExpInside = document.getElementById("stat-exp-inside");
const statExpText = document.getElementById("stat-exp-text");
const expBarFill = document.getElementById("exp-bar-fill");
const expBarTrack = document.getElementById("exp-bar-track");
const statFound = document.getElementById("stat-found");
const statCoins = document.getElementById("stat-coins");

const selectedPlantBox = document.getElementById("selected-plant-box");
const selectedPlantEmoji = document.getElementById("selected-plant-emoji");
const selectedPlantName = document.getElementById("selected-plant-name");
const selectedPlantMeta = document.getElementById("selected-plant-meta");
const selectedPlantStatus = document.getElementById("selected-plant-status");
const btnGoCamera = document.getElementById("btn-go-camera");
const btnLocateMe = document.getElementById("btn-locate-me");

const bottomNavWrap = document.getElementById("bottom-nav-wrap");
const btnCircleMenu = document.getElementById("btn-circle-menu");
const bottomMenuPopup = document.getElementById("bottom-menu-popup");
const arcOptionButtons = document.querySelectorAll(".arc-option-btn");
const viewPanels = document.querySelectorAll(".view-panel");

// Elemen Kamera & Identifikasi
const cameraVideo = document.getElementById("camera-video");
const cameraCanvas = document.getElementById("camera-canvas");
const cameraPlaceholder = document.getElementById("camera-placeholder");
const cameraScanBadge = document.getElementById("camera-scan-badge");
const btnStartCamera = document.getElementById("btn-start-camera");
const btnStopCamera = document.getElementById("btn-stop-camera");
const scanPlantSelect = document.getElementById("scan-plant-select");
const btnScanIdentify = document.getElementById("btn-scan-identify");
const scanResultBox = document.getElementById("scan-result-box");

// Elemen Kebun 2D, Benih Buatan, Kebun Rahasia & Popup Toko
const gardenField2D = document.getElementById("garden-field-2d");
const gardenDayBadge = document.getElementById("garden-day-badge");
const gardenWaterBadge = document.getElementById("garden-water-badge");
const btnOpenShop = document.getElementById("btn-open-shop");
const btnCloseShop = document.getElementById("btn-close-shop");
const waterShopPopup = document.getElementById("water-shop-popup");
const btnBuyWater1 = document.getElementById("btn-buy-water-1");
const btnBuyWater5 = document.getElementById("btn-buy-water-5");
const shopFeedback = document.getElementById("shop-feedback");

let mapInstance = null;
let markersLayer = null;
let activeTargetPlant = null;
let userCoords = null;
let cameraStream = null;
let isScanning = false;
let isIncubatingSeed = false;

function getPlantGrowDurationMs(plant) {
  if (plant && typeof plant.growDurationMs === "number" && plant.growDurationMs > 0) {
    return plant.growDurationMs;
  }
  return GROW_DURATION_MS;
}

function getUnlockedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveUnlockedIds(ids) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch (e) {
    // Abaikan jika penyimpanan penuh
  }
}

function getDefaultGardenState() {
  return {
    water: 3,
    spentCoins: 0,
    spentPlayerExp: 0,
    waterBonusExp: 0,
    plots: {},
    leaves: {},
    craftedSeeds: [],
    secretPlots: Array.from({ length: SECRET_PLOTS_COUNT }, (_, idx) => ({
      slot: idx,
      seed: null,
      plantedAt: null,
      harvestCount: 0
    }))
  };
}

function getGardenState() {
  try {
    const raw = localStorage.getItem(GARDEN_KEY);
    const base = getDefaultGardenState();
    if (!raw) return base;
    const parsed = JSON.parse(raw);

    const normalizedSecretPlots = Array.from({ length: SECRET_PLOTS_COUNT }, (_, idx) => {
      const existing = Array.isArray(parsed && parsed.secretPlots) ? parsed.secretPlots[idx] : null;
      return existing && typeof existing === "object"
        ? { ...base.secretPlots[idx], ...existing }
        : { ...base.secretPlots[idx] };
    });

    return {
      ...base,
      ...parsed,
      plots: parsed && typeof parsed.plots === "object" ? parsed.plots : {},
      leaves: parsed && typeof parsed.leaves === "object" ? parsed.leaves : {},
      craftedSeeds: Array.isArray(parsed && parsed.craftedSeeds) ? parsed.craftedSeeds : [],
      secretPlots: normalizedSecretPlots
    };
  } catch (e) {
    return getDefaultGardenState();
  }
}

function saveGardenState(state) {
  try {
    localStorage.setItem(GARDEN_KEY, JSON.stringify(state));
  } catch (e) {
    // Abaikan jika penyimpanan penuh
  }
}

function getCurrentCoins(foundCount, gardenState) {
  const earnedCoins = foundCount * 50;
  return Math.max(0, earnedCoins - (gardenState.spentCoins || 0));
}

function getTotalEarnedExp(foundCount, gardenState) {
  return foundCount * 100 + (gardenState.waterBonusExp || 0);
}

function getAvailablePlayerExp(foundCount, gardenState) {
  const totalEarned = getTotalEarnedExp(foundCount, gardenState);
  return Math.max(0, totalEarned - (gardenState.spentPlayerExp || 0));
}

function getLeafYieldByLevel(level) {
  const safeLv = Math.max(1, Math.min(MAX_PLANT_LEVEL, Number(level) || 1));
  const baseYield = 1 + Math.floor((safeLv - 1) / 5);
  return safeLv >= MAX_PLANT_LEVEL ? baseYield + 3 : baseYield;
}

function getFilteredPlants(searchEl, rarityEl) {
  const query = searchEl ? searchEl.value.trim().toLowerCase() : "";
  const selectedRarity = rarityEl ? rarityEl.value : "ALL";

  return PLANTS_DATA.filter((plant) => {
    const matchesRarity =
      selectedRarity === "ALL" || (plant.rarity || "Common") === selectedRarity;
    if (!matchesRarity) return false;

    if (!query) return true;
    const haystack = `${plant.name} ${plant.latin} ${plant.region} ${plant.rarity || ""}`.toLowerCase();
    return haystack.includes(query);
  });
}

function ensurePlotForUnlockedPlant(plantId) {
  const garden = getGardenState();
  if (!garden.plots[plantId]) {
    const now = Date.now();
    garden.plots[plantId] = {
      status: "growing",
      plantedAt: now,
      lastWateredAt: now,
      drySince: null,
      grownAt: null,
      level: 1
    };
    saveGardenState(garden);
  }
}

function unlockPlantById(plantId) {
  const current = getUnlockedIds();
  const isAlreadyUnlocked = current.includes(plantId);
  if (!isAlreadyUnlocked) {
    current.push(plantId);
    saveUnlockedIds(current);
  }
  ensurePlotForUnlockedPlant(plantId);
  renderGallery();
  return !isAlreadyUnlocked;
}

function updateStats(foundCount) {
  const totalCount = PLANTS_DATA.length;
  const garden = getGardenState();
  const expPerLevel = 200;
  const availableExp = getAvailablePlayerExp(foundCount, garden);
  const level = Math.floor(availableExp / expPerLevel) + 1;
  const currentLevelExp = availableExp % expPerLevel;
  const expPercent = Math.min(100, Math.round((currentLevelExp / expPerLevel) * 100));
  const coins = getCurrentCoins(foundCount, garden);

  if (progressBadge) progressBadge.textContent = `${foundCount} / ${totalCount} Ditemukan`;
  if (statLevel) statLevel.textContent = `Lv. ${level}`;
  if (statFound) statFound.textContent = `${foundCount} / ${totalCount}`;
  if (statCoins) statCoins.textContent = String(coins);

  const labelText = `${currentLevelExp} / ${expPerLevel} EXP`;
  if (statExpInside) statExpInside.textContent = labelText;
  if (statExpText) statExpText.textContent = labelText;

  if (expBarFill) {
    expBarFill.style.width = `${expPercent}%`;
  }
  if (expBarTrack) {
    expBarTrack.setAttribute("aria-valuenow", String(expPercent));
  }
}

function refreshPlantMarkers() {
  if (!mapInstance || typeof L === "undefined") return;

  if (markersLayer) {
    markersLayer.clearLayers();
  } else {
    markersLayer = L.layerGroup().addTo(mapInstance);
  }

  const unlockedIds = getUnlockedIds();

  PLANTS_DATA.forEach((plant) => {
    const isUnlocked = unlockedIds.includes(plant.id);
    const marker = L.marker([plant.lat, plant.lng]);
    marker.bindPopup(
      `<strong>${isUnlocked ? plant.name : "Tumbuhan Misteri"}</strong><br/>${plant.region}`
    );
    marker.on("click", () => {
      selectPlantTarget(plant);
    });
    markersLayer.addLayer(marker);
  });
}

function getOrCreatePlot(garden, plantId) {
  if (!garden.plots[plantId]) {
    const now = Date.now();
    garden.plots[plantId] = {
      status: "growing",
      plantedAt: now,
      lastWateredAt: now,
      drySince: null,
      grownAt: null,
      level: 1
    };
  } else if (typeof garden.plots[plantId].level !== "number") {
    garden.plots[plantId].level = 1;
  }
  return garden.plots[plantId];
}

function syncGardenPlots() {
  const unlockedIds = getUnlockedIds();
  const garden = getGardenState();
  const now = Date.now();
  let changed = false;

  unlockedIds.forEach((plantId) => {
    const plot = getOrCreatePlot(garden, plantId);
    if (plot.status === "dead") return;

    const plant = PLANTS_DATA.find((p) => p.id === plantId);
    const growMs = getPlantGrowDurationMs(plant);

    const refDryStart = plot.lastWateredAt || plot.plantedAt || now;
    if (!plot.drySince && now - refDryStart >= WATER_REMIND_AFTER_MS) {
      plot.drySince = refDryStart + WATER_REMIND_AFTER_MS;
      changed = true;
    }

    if (plot.drySince && now - plot.drySince >= DEAD_AFTER_DRY_MS) {
      plot.status = "dead";
      plot.grownAt = null;
      changed = true;
      return;
    }

    const elapsed = now - (plot.plantedAt || now);
    if (plot.status === "growing" && elapsed >= growMs) {
      plot.status = "grown";
      plot.grownAt = now;
      changed = true;
    }
  });

  if (changed) {
    saveGardenState(garden);
  }
  return garden;
}

function getPlotStatusInfo(plot, plant) {
  const now = Date.now();
  const growMs = getPlantGrowDurationMs(plant);
  const growSecTotal = Math.round(growMs / 1000);
  const noteText = plant && plant.growthNote ? ` • ${plant.growthNote}` : "";

  if (!plot || plot.status === "dead") {
    return {
      state: "dead",
      progressPct: 0,
      tagText: "💀 Mati",
      tagClass: "dead",
      subText: `Gagal disiram tepat waktu${noteText}. Klik Coba Lagi untuk menanam ulang (${growSecTotal}d).`,
      actionType: "retry",
      actionLabel: "🔄 Coba Lagi"
    };
  }

  const elapsed = Math.max(0, now - (plot.plantedAt || now));
  const progressPct = Math.min(100, Math.round((elapsed / growMs) * 100));
  const isGrown = plot.status === "grown" || elapsed >= growMs;
  const needsWater = Boolean(plot.drySince);
  const secLeftToDie = needsWater
    ? Math.max(0, Math.ceil((DEAD_AFTER_DRY_MS - (now - plot.drySince)) / 1000))
    : null;
  const secLeftGrow = Math.max(0, Math.ceil((growMs - elapsed) / 1000));

  if (needsWater) {
    return {
      state: isGrown ? "grown-dry" : "growing-dry",
      progressPct,
      tagText: `🚨 Butuh Air (${secLeftToDie}d)`,
      tagClass: "danger",
      subText: isGrown
        ? `Siap panen & naik level! Siram sebelum mati (${secLeftToDie}d)`
        : `Tumbuh ${progressPct}% (${secLeftGrow}d/${growSecTotal}d)${noteText} • Siram (${secLeftToDie}d)`,
      actionType: "water",
      actionLabel: "💧 Siram Sekarang (1 Air)"
    };
  }

  return {
    state: isGrown ? "grown" : "growing",
    progressPct,
    tagText: isGrown ? "🌿 Siap Panen" : "💧 Lembap",
    tagClass: "",
    subText: isGrown
      ? `Sudah tumbuh (${growSecTotal}d)! Klik tanaman untuk panen daun atau naikkan level.`
      : `Tumbuh ${progressPct}% (sisa ${secLeftGrow}d/${growSecTotal}d)${noteText}`,
    actionType: isGrown ? "none" : "water",
    actionLabel: isGrown ? "✅ Sudah Tumbuh" : "💧 Siram Tambahan (1 Air)"
  };
}

function updateDayNightCycleUI() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const isNight = hours >= 18 || hours < 5;
  const phaseLabel = isNight ? "🌙 Malam" : hours < 11 ? "🌅 Pagi" : "☀️ Siang";

  if (gardenDayBadge) {
    gardenDayBadge.textContent = `${phaseLabel} • ${hours}:${minutes}`;
  }
  if (gardenField2D) {
    gardenField2D.classList.toggle("is-night", isNight);
  }
}

function syncIncubatorPreview(garden) {
  const leafAEl = document.getElementById("craft-leaf-a");
  const leafBEl = document.getElementById("craft-leaf-b");
  const orbA = document.getElementById("specimen-emoji-a");
  const orbB = document.getElementById("specimen-emoji-b");

  const plantA = leafAEl ? PLANTS_DATA.find((p) => p.id === leafAEl.value) : null;
  const plantB = leafBEl ? PLANTS_DATA.find((p) => p.id === leafBEl.value) : null;

  if (orbA) {
    orbA.textContent =
      plantA && (garden.leaves[plantA.id] || 0) > 0
        ? getSafePlantEmoji(plantA.emoji)
        : "🍃";
  }
  if (orbB) {
    orbB.textContent =
      plantB && (garden.leaves[plantB.id] || 0) > 0
        ? getSafePlantEmoji(plantB.emoji)
        : "🍃";
  }
}

function renderLeavesAndSecretGarden(garden) {
  const leafTotalEl = document.getElementById("garden-leaf-total");
  const leafListEl = document.getElementById("leaf-inventory-list");
  const leafAEl = document.getElementById("craft-leaf-a");
  const leafBEl = document.getElementById("craft-leaf-b");
  const seedsListEl = document.getElementById("crafted-seeds-list");
  const latestSeedBadgeEl = document.getElementById("latest-seed-badge");
  const secretGridEl = document.getElementById("secret-garden-grid");
  const secretBadgeEl = document.getElementById("secret-plots-badge");

  const leafEntries = PLANTS_DATA.map((p) => ({
    plant: p,
    count: garden.leaves[p.id] || 0
  })).filter((item) => item.count > 0);

  const totalLeaves = leafEntries.reduce((sum, item) => sum + item.count, 0);
  if (leafTotalEl) leafTotalEl.textContent = `${totalLeaves} Daun`;

  if (leafListEl) {
    leafListEl.innerHTML = leafEntries.length
      ? leafEntries
          .map(
            (item) =>
              `<span class="leaf-chip">🍃 Daun ${item.plant.name} ×${item.count}</span>`
          )
          .join("")
      : `<span class="helper-text lab-sub">Belum ada daun. Klik tanaman yang sudah tumbuh di kebun.</span>`;
  }

  if (leafAEl && leafBEl) {
    const prevA = leafAEl.value;
    const prevB = leafBEl.value;
    const optionsHtml = leafEntries.length
      ? leafEntries
          .map(
            (item) =>
              `<option value="${item.plant.id}">Daun ${item.plant.name} (${item.count})</option>`
          )
          .join("")
      : `<option value="">-- Belum ada daun --</option>`;

    leafAEl.innerHTML = optionsHtml;
    leafBEl.innerHTML = optionsHtml;
    if (prevA && garden.leaves[prevA]) leafAEl.value = prevA;
    if (prevB && garden.leaves[prevB]) leafBEl.value = prevB;
  }

  syncIncubatorPreview(garden);

  if (latestSeedBadgeEl && !isIncubatingSeed) {
    latestSeedBadgeEl.textContent = garden.craftedSeeds.length
      ? `${garden.craftedSeeds.length} Benih Siap`
      : "Menunggu Inkubasi";
  }

  if (seedsListEl) {
    seedsListEl.innerHTML = garden.craftedSeeds.length
      ? garden.craftedSeeds
          .map(
            (s) =>
              `<span class="synthetic-seed-chip">${getSafePlantEmoji(s.emoji)} ${s.name}</span>`
          )
          .join("")
      : `<span class="helper-text lab-sub">Belum ada benih buatan. Inkubasikan 2 daun di ruang kaca.</span>`;
  }

  const activeSecretCount = garden.secretPlots.filter((sp) => Boolean(sp.seed)).length;
  if (secretBadgeEl) {
    secretBadgeEl.textContent = `${activeSecretCount} / ${SECRET_PLOTS_COUNT} Terisi`;
  }

  if (secretGridEl) {
    const now = Date.now();
    secretGridEl.innerHTML = garden.secretPlots
      .map((sp, idx) => {
        if (!sp.seed) {
          const canPlant = garden.craftedSeeds.length > 0;
          return `
            <div class="secret-plot-card">
              <div class="secret-plot-visual">🕳️</div>
              <div>
                <div class="secret-plot-title">Petak Rahasia #${idx + 1}</div>
                <div class="secret-plot-sub">Dipanen: ${sp.harvestCount || 0}x</div>
              </div>
              <button
                type="button"
                class="btn-secondary btn-full"
                data-plant-secret="${idx}"
                ${!canPlant ? "disabled" : ""}
              >
                ${canPlant ? "🌱 Tanam Benih Buatan" : "Butuh Benih Buatan"}
              </button>
            </div>
          `;
        }

        const elapsed = now - (sp.plantedAt || now);
        const pct = Math.min(100, Math.round((elapsed / SECRET_GROW_MS) * 100));
        const ready = elapsed >= SECRET_GROW_MS;
        const secLeft = Math.max(0, Math.ceil((SECRET_GROW_MS - elapsed) / 1000));
        const safeSeedEmoji = getSafePlantEmoji(sp.seed.emoji);
        const safePlantEmoji = getSafePlantEmoji(sp.seed.plantEmoji);

        return `
          <div class="secret-plot-card ${ready ? "is-ready" : ""}">
            <div class="secret-plot-visual">${ready ? safePlantEmoji : safeSeedEmoji}</div>
            <div>
              <div class="secret-plot-title">${sp.seed.plantName}</div>
              <div class="secret-plot-sub">${ready ? "✨ Siap panen (+30 EXP)!" : `Tumbuh ${pct}% (${secLeft}d)`}</div>
            </div>
            <button
              type="button"
              class="btn-primary btn-full"
              data-harvest-secret="${idx}"
              ${!ready ? "disabled" : ""}
            >
              ${ready ? "🧺 Panen Rahasia" : `⏳ ${secLeft}d`}
            </button>
          </div>
        `;
      })
      .join("");
  }
}

function renderGarden2D() {
  const unlockedIds = getUnlockedIds();
  const garden = syncGardenPlots();
  const availableExp = getAvailablePlayerExp(unlockedIds.length, garden);

  updateDayNightCycleUI();
  if (gardenWaterBadge) {
    gardenWaterBadge.textContent = `💧 Air: ${garden.water}`;
  }

  if (gardenField2D) {
    const filteredPlants = getFilteredPlants(gardenSearch, gardenRarityFilter);
    if (!filteredPlants.length) {
      gardenField2D.innerHTML = `<p class="helper-text">Tidak ada tanaman yang cocok dengan filter kebun.</p>`;
    } else {
      gardenField2D.innerHTML = filteredPlants.map((plant) => {
        const isUnlocked = unlockedIds.includes(plant.id);
        const growSecTotal = Math.round(getPlantGrowDurationMs(plant) / 1000);
        const safeEmoji = getSafePlantEmoji(plant.emoji);

        if (!isUnlocked) {
          return `
            <div class="garden-plot-2d" data-plant-id="${plant.id}">
              <div class="plot-2d-canvas">
                <span class="plot-moisture-tag">🔒 Terkunci</span>
                <span class="plot-2d-plant locked-slot" aria-hidden="true">🌱</span>
              </div>
              <div>
                <div class="plot-title-2d">Petak Kosong (???)</div>
                <div class="plot-sub-2d">Durasi tumbuh: ${growSecTotal}d • Temukan lewat Kamera</div>
              </div>
              <button type="button" class="btn-secondary btn-water-plot" disabled>Terkunci</button>
            </div>
          `;
        }

        const plot = getOrCreatePlot(garden, plant.id);
        const info = getPlotStatusInfo(plot, plant);
        const isDead = info.state === "dead";
        const isGrown = info.state === "grown" || info.state === "grown-dry";
        const isHarvestable = isGrown && !isDead;
        const plantLevel = Math.max(1, Math.min(MAX_PLANT_LEVEL, plot.level || 1));
        const isMaxLevel = plantLevel >= MAX_PLANT_LEVEL;
        const canLevelUp = isGrown && !isDead && !isMaxLevel && availableExp >= EXP_COST_PER_PLANT_LEVEL;
        const canWater = info.actionType === "water" && garden.water > 0;
        const leafYield = getLeafYieldByLevel(plantLevel);

        return `
          <div class="garden-plot-2d ${isHarvestable ? "is-harvestable" : ""}" data-plant-id="${plant.id}">
            <div class="plot-2d-canvas">
              <span class="plot-moisture-tag ${info.tagClass}">${info.tagText}</span>
              ${isHarvestable ? `<span class="harvest-ready-tag">🍃 Klik Panen Daun</span>` : ""}
              <span class="plot-2d-plant ${isDead ? "dead-plant" : ""}" aria-hidden="true">
                ${isDead ? "🥀" : safeEmoji}
              </span>
            </div>
            <div>
              <div class="plot-title-2d">${plant.name}</div>
              <div class="plot-sub-2d">${info.subText}</div>
              <div class="plot-growth-bar" aria-hidden="true">
                <div class="plot-growth-fill" style="width: ${info.progressPct}%;"></div>
              </div>
              <div class="plot-level-row">
                <span class="plot-level-badge ${isMaxLevel ? "max-lv" : ""}">
                  Lv. ${plantLevel} / ${MAX_PLANT_LEVEL}
                </span>
                <span class="plot-sub-2d">🍃 Hasil: ${leafYield} daun</span>
              </div>
            </div>
            ${
              info.actionType === "retry"
                ? `<button type="button" class="btn-primary btn-water-plot" data-retry-plant="${plant.id}">${info.actionLabel}</button>`
                : `<button
                    type="button"
                    class="btn-secondary btn-water-plot"
                    data-water-plant="${plant.id}"
                    ${!canWater ? "disabled" : ""}
                  >
                    ${
                      info.actionType === "none"
                        ? info.actionLabel
                        : garden.water <= 0
                        ? "Air Habis (Beli di Toko)"
                        : info.actionLabel
                    }
                  </button>`
            }
            <button
              type="button"
              class="btn-secondary btn-level-up"
              data-levelup-plant="${plant.id}"
              ${!canLevelUp ? "disabled" : ""}
            >
              ${
                isDead
                  ? "Tanaman Mati"
                  : !isGrown
                  ? "🔒 Naik Level (Tunggu Tumbuh)"
                  : isMaxLevel
                  ? "👑 Level Maksimal (Lv. 30)"
                  : availableExp < EXP_COST_PER_PLANT_LEVEL
                  ? `EXP Kurang (${availableExp}/${EXP_COST_PER_PLANT_LEVEL} EXP)`
                  : `⬆️ Naik Level (-${EXP_COST_PER_PLANT_LEVEL} EXP)`
              }
            </button>
          </div>
        `;
      }).join("");
    }
  }

  renderLeavesAndSecretGarden(garden);
}

function buyWater(amount) {
  const unlockedIds = getUnlockedIds();
  const garden = getGardenState();
  const currentCoins = getCurrentCoins(unlockedIds.length, garden);
  const totalCost = amount * WATER_PRICE_COINS;

  if (currentCoins < totalCost) {
    if (shopFeedback) {
      shopFeedback.textContent = `Koin tidak cukup! Butuh ${totalCost} koin, koinmu saat ini ${currentCoins}.`;
    }
    return;
  }

  garden.water += amount;
  garden.spentCoins += totalCost;
  saveGardenState(garden);

  if (shopFeedback) {
    shopFeedback.textContent = `Berhasil membeli ${amount} Air (-${totalCost} Koin Flora)!`;
  }
  renderGallery();
}

function waterPlantPlot(plantId) {
  const unlockedIds = getUnlockedIds();
  if (!unlockedIds.includes(plantId)) return;

  const garden = syncGardenPlots();
  const plot = getOrCreatePlot(garden, plantId);
  if (plot.status === "dead" || garden.water <= 0) return;

  garden.water -= 1;
  garden.waterBonusExp = (garden.waterBonusExp || 0) + 15;
  plot.lastWateredAt = Date.now();
  plot.drySince = null;
  saveGardenState(garden);

  renderGallery();
}

function retryPlantPlot(plantId) {
  const unlockedIds = getUnlockedIds();
  if (!unlockedIds.includes(plantId)) return;

  const garden = getGardenState();
  const now = Date.now();
  const prevLevel =
    garden.plots[plantId] && typeof garden.plots[plantId].level === "number"
      ? garden.plots[plantId].level
      : 1;

  garden.plots[plantId] = {
    status: "growing",
    plantedAt: now,
    lastWateredAt: now,
    drySince: null,
    grownAt: null,
    level: prevLevel
  };
  saveGardenState(garden);

  renderGallery();
}

function levelUpPlantPlot(plantId) {
  const unlockedIds = getUnlockedIds();
  if (!unlockedIds.includes(plantId)) return;

  const garden = syncGardenPlots();
  const plot = getOrCreatePlot(garden, plantId);
  const plant = PLANTS_DATA.find((p) => p.id === plantId);
  const info = getPlotStatusInfo(plot, plant);
  const isGrown = info.state === "grown" || info.state === "grown-dry";
  const currentLevel = Math.max(1, Math.min(MAX_PLANT_LEVEL, plot.level || 1));

  if (!isGrown || info.state === "dead" || currentLevel >= MAX_PLANT_LEVEL) {
    return;
  }

  const availableExp = getAvailablePlayerExp(unlockedIds.length, garden);
  if (availableExp < EXP_COST_PER_PLANT_LEVEL) return;

  garden.spentPlayerExp = (garden.spentPlayerExp || 0) + EXP_COST_PER_PLANT_LEVEL;
  plot.level = currentLevel + 1;
  saveGardenState(garden);

  renderGallery();
}

function harvestLeafFromPlot(plantId) {
  const unlockedIds = getUnlockedIds();
  if (!unlockedIds.includes(plantId)) return;

  const plant = PLANTS_DATA.find((p) => p.id === plantId);
  if (!plant) return;

  const garden = syncGardenPlots();
  const plot = getOrCreatePlot(garden, plantId);
  const info = getPlotStatusInfo(plot, plant);
  const isGrown = info.state === "grown" || info.state === "grown-dry";

  const feedbackEl = document.getElementById("harvest-feedback");
  if (!isGrown || info.state === "dead") {
    if (feedbackEl) {
      feedbackEl.textContent = `${plant.name} belum siap dipanen daunnya (pastikan sudah tumbuh & tidak mati).`;
    }
    return;
  }

  const level = Math.max(1, Math.min(MAX_PLANT_LEVEL, plot.level || 1));
  const yieldAmount = getLeafYieldByLevel(level);
  garden.leaves[plantId] = (garden.leaves[plantId] || 0) + yieldAmount;

  const now = Date.now();
  garden.plots[plantId] = {
    ...plot,
    status: "growing",
    plantedAt: now,
    lastWateredAt: now,
    drySince: null,
    grownAt: null,
    level
  };
  saveGardenState(garden);

  renderGallery();
  const updatedFeedback = document.getElementById("harvest-feedback");
  if (updatedFeedback) {
    updatedFeedback.textContent = `🍃 Berhasil memanen +${yieldAmount} Daun ${plant.name} (Lv. ${level})! Siklus tumbuh dimulai lagi.`;
  }
}

function buildSyntheticSeed(plantA, plantB) {
  const comboKey = `${plantA.id}|${plantB.id}`;
  let hash = 0;
  for (let i = 0; i < comboKey.length; i++) {
    hash = (hash * 31 + comboKey.charCodeAt(i)) >>> 0;
  }
  const tpl = SYNTHETIC_SEED_TEMPLATES[hash % SYNTHETIC_SEED_TEMPLATES.length];
  const shortA = plantA.name.split(" ")[0];
  const shortB = plantB.name.split(" ")[0];

  return {
    uid: `seed-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    templateId: tpl.id,
    name: `${tpl.name} [${shortA}×${shortB}]`,
    emoji: tpl.emoji,
    plantEmoji: tpl.plantEmoji,
    plantName: `${tpl.plantName} (${shortA}×${shortB})`
  };
}

function craftSyntheticSeed() {
  if (isIncubatingSeed) return;

  const leafAEl = document.getElementById("craft-leaf-a");
  const leafBEl = document.getElementById("craft-leaf-b");
  const craftFeedbackEl = document.getElementById("craft-feedback");
  const btnCraft = document.getElementById("btn-craft-seed");
  const vesselEl = document.getElementById("incubator-vessel");
  const coreIconEl = document.getElementById("incubator-core-icon");
  const statusBadgeEl = document.getElementById("incubator-status-badge");
  const progressFillEl = document.getElementById("incubator-progress-fill");
  const labShellEl = document.querySelector(".lab-shell");
  const latestSeedBadgeEl = document.getElementById("latest-seed-badge");

  if (!leafAEl || !leafBEl) return;

  const idA = leafAEl.value;
  const idB = leafBEl.value;
  if (!idA || !idB) {
    if (craftFeedbackEl) craftFeedbackEl.textContent = "Pilih dua daun terlebih dahulu untuk diinkubasi.";
    return;
  }

  const garden = getGardenState();
  const countA = garden.leaves[idA] || 0;
  const countB = garden.leaves[idB] || 0;

  if (idA === idB) {
    if (countA < 2) {
      if (craftFeedbackEl) craftFeedbackEl.textContent = "Butuh minimal 2 daun yang sama untuk inkubasi.";
      return;
    }
    garden.leaves[idA] = countA - 2;
  } else {
    if (countA < 1 || countB < 1) {
      if (craftFeedbackEl) craftFeedbackEl.textContent = "Stok salah satu daun yang dipilih masih kosong.";
      return;
    }
    garden.leaves[idA] = countA - 1;
    garden.leaves[idB] = countB - 1;
  }

  const plantA = PLANTS_DATA.find((p) => p.id === idA);
  const plantB = PLANTS_DATA.find((p) => p.id === idB);
  const newSeed = buildSyntheticSeed(plantA, plantB);

  saveGardenState(garden);
  renderLeavesAndSecretGarden(garden);

  isIncubatingSeed = true;
  if (btnCraft) btnCraft.disabled = true;
  if (labShellEl) labShellEl.classList.add("is-incubating-active");
  if (vesselEl) vesselEl.classList.add("is-incubating");
  if (coreIconEl) coreIconEl.textContent = "🧬";
  if (statusBadgeEl) {
    statusBadgeEl.textContent = "SEDANG INKUBASI...";
    statusBadgeEl.classList.add("is-running");
  }
  if (latestSeedBadgeEl) {
    latestSeedBadgeEl.textContent = "Menyalurkan...";
  }
  if (craftFeedbackEl) {
    craftFeedbackEl.textContent = `🔬 Menginkubasi ${plantA.name} & ${plantB.name} di ruang kaca fusi...`;
  }

  const durationMs = 2000;
  const startTime = Date.now();

  const timerId = setInterval(() => {
    const elapsed = Date.now() - startTime;
    const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
    if (progressFillEl) {
      progressFillEl.style.width = `${pct}%`;
    }

    if (elapsed >= durationMs) {
      clearInterval(timerId);

      const latestGarden = getGardenState();
      latestGarden.craftedSeeds.push(newSeed);
      saveGardenState(latestGarden);

      isIncubatingSeed = false;
      if (btnCraft) btnCraft.disabled = false;
      if (labShellEl) labShellEl.classList.remove("is-incubating-active");
      if (vesselEl) vesselEl.classList.remove("is-incubating");
      if (coreIconEl) coreIconEl.textContent = "⚗️";
      if (statusBadgeEl) {
        statusBadgeEl.textContent = "SIAP INKUBASI";
        statusBadgeEl.classList.remove("is-running");
      }
      if (progressFillEl) {
        progressFillEl.style.width = "0%";
      }

      renderLeavesAndSecretGarden(latestGarden);
      const updatedCraftFeedback = document.getElementById("craft-feedback");
      if (updatedCraftFeedback) {
        updatedCraftFeedback.textContent = `🧪 Inkubasi selesai! ${newSeed.name} masuk ke kotak hasil.`;
      }
    }
  }, 100);
}

function plantSecretSeed(slotIdx) {
  const garden = getGardenState();
  const slot = garden.secretPlots[slotIdx];
  if (!slot || slot.seed || !garden.craftedSeeds.length) return;

  const chosenSeed = garden.craftedSeeds.shift();
  garden.secretPlots[slotIdx] = {
    ...slot,
    seed: chosenSeed,
    plantedAt: Date.now()
  };
  saveGardenState(garden);
  renderLeavesAndSecretGarden(getGardenState());
}

function harvestSecretPlot(slotIdx) {
  const garden = getGardenState();
  const slot = garden.secretPlots[slotIdx];
  if (!slot || !slot.seed || !slot.plantedAt) return;
  if (Date.now() - slot.plantedAt < SECRET_GROW_MS) return;

  const seedName = slot.seed.name;
  garden.waterBonusExp = (garden.waterBonusExp || 0) + 30;
  garden.secretPlots[slotIdx] = {
    ...slot,
    seed: null,
    plantedAt: null,
    harvestCount: (slot.harvestCount || 0) + 1
  };
  saveGardenState(garden);
  renderGallery();

  const feedbackEl = document.getElementById("harvest-feedback");
  if (feedbackEl) {
    feedbackEl.textContent = `✨ Hasil Kebun Rahasia (${seedName}) dipanen! +30 EXP pemain.`;
  }
}

function renderGallery() {
  const unlockedIds = getUnlockedIds();
  updateStats(unlockedIds.length);
  renderGarden2D();

  if (plantGallery) {
    const filteredPlants = getFilteredPlants(gallerySearch, galleryRarityFilter);
    if (!filteredPlants.length) {
      plantGallery.innerHTML = `<p class="helper-text">Tidak ada spesies yang cocok dengan pencarian/filter.</p>`;
    } else {
      plantGallery.innerHTML = filteredPlants.map((plant, index) => {
        const isUnlocked = unlockedIds.includes(plant.id);
        const visualContent = isUnlocked
          ? getSafePlantEmoji(plant.emoji)
          : LOCKED_PLANT_SVGS[index % LOCKED_PLANT_SVGS.length];

        return `
          <article class="plant-card ${isUnlocked ? "unlocked" : "locked"}" data-id="${plant.id}">
            <div class="plant-visual" aria-hidden="true">${visualContent}</div>
            <div class="plant-name">${isUnlocked ? plant.name : "???"}</div>
            <div class="plant-latin">${isUnlocked ? plant.latin : "Belum teridentifikasi"}</div>
            <div class="plant-region">${isUnlocked ? plant.region : "Misteri Nusantara"}</div>
          </article>
        `;
      }).join("");
    }
  }

  if (activeTargetPlant) {
    selectPlantTarget(activeTargetPlant);
  }
  refreshPlantMarkers();
}

function populateScanSelect() {
  if (!scanPlantSelect) return;
  scanPlantSelect.innerHTML = PLANTS_DATA.map(
    (plant) => `<option value="${plant.id}">${plant.name} (${plant.rarity})</option>`
  ).join("");
}

function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function selectPlantTarget(plant) {
  activeTargetPlant = plant;
  const unlockedIds = getUnlockedIds();
  const isUnlocked = unlockedIds.includes(plant.id);

  if (scanPlantSelect) {
    scanPlantSelect.value = plant.id;
  }

  if (!selectedPlantBox) return;
  selectedPlantBox.classList.remove("hidden");

  if (selectedPlantEmoji) {
    selectedPlantEmoji.textContent = getSafePlantEmoji(plant.emoji);
    selectedPlantEmoji.style.filter = isUnlocked ? "none" : "brightness(0)";
  }
  if (selectedPlantName) {
    selectedPlantName.textContent = isUnlocked
      ? plant.name
      : "Tumbuhan Misteri (Klik Buka Kamera)";
  }

  let distanceText = "Lokasi terdeteksi di peta";
  if (userCoords) {
    const km = calculateDistanceKm(
      userCoords.lat,
      userCoords.lng,
      plant.lat,
      plant.lng
    );
    distanceText = `± ${Math.round(km)} km dari posisimu`;
  }

  if (selectedPlantMeta) {
    selectedPlantMeta.textContent = `${plant.region} • ${distanceText}`;
  }
  if (selectedPlantStatus) {
    selectedPlantStatus.textContent = isUnlocked
      ? "Sudah terbuka di Galeri"
      : "Belum terbuka — siap dipindai lewat kamera";
  }
}

function initIndonesiaMap() {
  const mapEl = document.getElementById("indonesia-map");
  if (!mapEl || typeof L === "undefined" || mapInstance) return;

  const indonesiaBounds = L.latLngBounds(
    L.latLng(-11.5, 94.5),
    L.latLng(6.5, 141.5)
  );

  mapInstance = L.map("indonesia-map", {
    center: [-2.5, 118.0],
    zoom: 5,
    minZoom: 4,
    maxZoom: 14,
    maxBounds: indonesiaBounds,
    maxBoundsViscosity: 0.8
  });

  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
    attribution: "Tiles &copy; Esri"
  }).addTo(mapInstance);

  refreshPlantMarkers();
}

// --- Kontrol Kamera & Identifikasi Otomatis ---
function showCameraPlaceholder() {
  if (cameraVideo) cameraVideo.classList.add("hidden");
  if (cameraCanvas) cameraCanvas.classList.add("hidden");
  if (cameraScanBadge) cameraScanBadge.classList.add("hidden");
  if (cameraPlaceholder) {
    cameraPlaceholder.innerHTML = `
      <span class="camera-placeholder-emoji" aria-hidden="true">📷🌿</span>
      <p>Kamera belum aktif. Klik Nyalakan Kamera lalu arahkan ke tumbuhan.</p>
    `;
    cameraPlaceholder.classList.remove("hidden");
  }
}

function stopCameraStream() {
  if (cameraStream) {
    cameraStream.getTracks().forEach((track) => track.stop());
    cameraStream = null;
  }
  if (cameraVideo) {
    cameraVideo.srcObject = null;
  }
  if (btnStopCamera) {
    btnStopCamera.disabled = true;
  }
  showCameraPlaceholder();
}

async function startCameraStream() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert("Browser ini tidak mendukung akses kamera langsung.");
    return;
  }

  try {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      cameraStream = null;
    }

    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
      audio: false
    });

    if (cameraCanvas) cameraCanvas.classList.add("hidden");
    if (cameraPlaceholder) cameraPlaceholder.classList.add("hidden");
    if (cameraVideo) {
      cameraVideo.srcObject = cameraStream;
      cameraVideo.classList.remove("hidden");
    }
    if (btnStopCamera) btnStopCamera.disabled = false;
  } catch (err) {
    showCameraPlaceholder();
    alert("Kamera tidak dapat diakses. Pastikan izin kamera diizinkan di browser.");
  }
}

function analyzeCameraFrameForPlant() {
  if (
    !cameraVideo ||
    !cameraCanvas ||
    !cameraStream ||
    cameraVideo.readyState < 2
  ) {
    return {
      ok: false,
      plantMatchPercent: 0,
      reason: "Kamera belum aktif. Nyalakan kamera terlebih dahulu sebelum memotret."
    };
  }

  const w = 160;
  const h = 120;
  cameraCanvas.width = w;
  cameraCanvas.height = h;

  const ctx = cameraCanvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) {
    return {
      ok: false,
      plantMatchPercent: 0,
      reason: "Analisis AI/visual tidak dapat membaca frame kamera."
    };
  }

  ctx.drawImage(cameraVideo, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);

  let greenFoliagePixels = 0;
  let totalValidPixels = 0;
  let prevLuma = null;
  let edgeDiffSum = 0;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    if (luma < 20 || luma > 245) continue;

    totalValidPixels++;

    const saturationLike = Math.max(r, g, b) - Math.min(r, g, b);
    const isPlantGreen =
      g > r + 18 &&
      g > b + 12 &&
      g >= 55 &&
      saturationLike >= 22;

    if (isPlantGreen) {
      greenFoliagePixels++;
    }

    if (prevLuma !== null) {
      edgeDiffSum += Math.abs(luma - prevLuma);
    }
    prevLuma = luma;
  }

  if (totalValidPixels < 400) {
    return {
      ok: false,
      plantMatchPercent: 5,
      reason: "Berdasarkan identifikasi AI visual, pencahayaan terlalu redup/tertutup sehingga objek belum terbaca sebagai tumbuhan."
    };
  }

  const greenRatio = greenFoliagePixels / totalValidPixels;
  const avgTextureDetail = edgeDiffSum / totalValidPixels;
  const rawMatchPercent = Math.min(
    97,
    Math.max(4, Math.round(greenRatio * 145 + Math.min(20, avgTextureDetail)))
  );

  if (greenRatio < 0.18 || avgTextureDetail < 10) {
    const isFlatOrScreen = avgTextureDetail < 9;
    const sourceNote = isFlatOrScreen
      ? "Hasil identifikasi menunjukkan permukaan datar/ruangan/layar (bukan tumbuhan asli; berpotensi bukan foto tanaman langsung)."
      : "Berdasarkan hasil identifikasi AI visual, objek yang dipotret terdeteksi bukan tumbuhan/dedaunan yang valid.";

    return {
      ok: false,
      plantMatchPercent: rawMatchPercent,
      reason: `${sourceNote} Indikasi kecocokan flora hanya ${rawMatchPercent}%.`
    };
  }

  return {
    ok: true,
    plantMatchPercent: rawMatchPercent
  };
}

function renderScanRejected(reason, matchPercent) {
  if (!scanResultBox) return;
  const clampedPct = Math.max(0, Math.min(100, Number(matchPercent) || 0));
  scanResultBox.classList.remove("hidden");
  scanResultBox.classList.add("is-not-plant");
  scanResultBox.innerHTML = `
    <div class="non-plant-circle-wrap">
      <div class="percent-ring" style="--pct: ${clampedPct};" aria-label="Persentase kecocokan tumbuhan ${clampedPct}%">
        <span class="percent-ring-text">${clampedPct}%</span>
      </div>
      <div>
        <strong>Bukan Tumbuhan Terdeteksi</strong><br/>
        <span>Persentase kecocokan tanaman: <strong>${clampedPct}%</strong></span>
      </div>
    </div>
    <p style="margin-top: 8px;">${reason}</p>
  `;
}

function renderScanResult(plant, isNewlyUnlocked, confidence) {
  if (!scanResultBox) return;
  const rarityLabel = plant.rarity || "Common";
  const safeEmoji = getSafePlantEmoji(plant.emoji);
  scanResultBox.classList.remove("hidden");
  scanResultBox.classList.remove("is-not-plant");
  scanResultBox.innerHTML = `
    <div class="scan-result-header">
      <span class="scan-result-emoji" aria-hidden="true">${safeEmoji}</span>
      <div>
        <strong>${plant.name}</strong> <em>(${plant.latin})</em> — Kecocokan ${confidence}%<br/>
        <span class="rarity-pill">Kelangkaan: ${rarityLabel}</span>
      </div>
    </div>
    <p>
      ${
        isNewlyUnlocked
          ? "🎉 Tanaman berhasil diidentifikasi & ditanam di Kebun 2D! (+100 EXP & +50 Koin Flora)"
          : "✅ Spesies ini sudah terbuka di Galeri & Kebun 2D."
      }
    </p>
    <p style="margin-top: 6px;">${plant.info}</p>
  `;
}

function runAutoIdentification() {
  if (isScanning || !scanPlantSelect) return;
  const chosenId = scanPlantSelect.value;
  const plant = PLANTS_DATA.find((item) => item.id === chosenId);
  if (!plant) return;

  isScanning = true;
  if (btnScanIdentify) btnScanIdentify.disabled = true;
  if (cameraScanBadge) cameraScanBadge.classList.remove("hidden");

  setTimeout(() => {
    const check = analyzeCameraFrameForPlant();

    if (cameraScanBadge) cameraScanBadge.classList.add("hidden");
    if (btnScanIdentify) btnScanIdentify.disabled = false;
    isScanning = false;

    if (cameraVideo) cameraVideo.classList.add("hidden");
    if (cameraCanvas) cameraCanvas.classList.remove("hidden");

    if (!check.ok) {
      renderScanRejected(check.reason, check.plantMatchPercent);
      return;
    }

    const isNewlyUnlocked = unlockPlantById(plant.id);
    renderScanResult(plant, isNewlyUnlocked, check.plantMatchPercent);
  }, 550);
}

if (btnStartCamera) {
  btnStartCamera.addEventListener("click", startCameraStream);
}

if (btnStopCamera) {
  btnStopCamera.addEventListener("click", stopCameraStream);
}

if (btnScanIdentify) {
  btnScanIdentify.addEventListener("click", runAutoIdentification);
}

if (btnOpenShop && waterShopPopup) {
  btnOpenShop.addEventListener("click", () => {
    waterShopPopup.classList.remove("hidden");
    if (shopFeedback) shopFeedback.textContent = "";
  });
}

if (btnCloseShop && waterShopPopup) {
  btnCloseShop.addEventListener("click", () => {
    waterShopPopup.classList.add("hidden");
    if (shopFeedback) shopFeedback.textContent = "";
  });
}

if (waterShopPopup) {
  waterShopPopup.addEventListener("click", (e) => {
    if (e.target === waterShopPopup) {
      waterShopPopup.classList.add("hidden");
      if (shopFeedback) shopFeedback.textContent = "";
    }
  });
}

if (btnBuyWater1) {
  btnBuyWater1.addEventListener("click", () => buyWater(1));
}

if (btnBuyWater5) {
  btnBuyWater5.addEventListener("click", () => buyWater(5));
}

document.addEventListener("click", (e) => {
  if (e.target && e.target.closest("#btn-craft-seed")) {
    craftSyntheticSeed();
    return;
  }

  const retryBtn = e.target.closest("[data-retry-plant]");
  if (retryBtn) {
    retryPlantPlot(retryBtn.dataset.retryPlant);
    return;
  }

  const levelUpBtn = e.target.closest("[data-levelup-plant]");
  if (levelUpBtn && !levelUpBtn.disabled) {
    levelUpPlantPlot(levelUpBtn.dataset.levelupPlant);
    return;
  }

  const waterBtn = e.target.closest("[data-water-plant]");
  if (waterBtn && !waterBtn.disabled) {
    waterPlantPlot(waterBtn.dataset.waterPlant);
    return;
  }

  const plantSecretBtn = e.target.closest("[data-plant-secret]");
  if (plantSecretBtn && !plantSecretBtn.disabled) {
    plantSecretSeed(Number(plantSecretBtn.dataset.plantSecret));
    return;
  }

  const harvestSecretBtn = e.target.closest("[data-harvest-secret]");
  if (harvestSecretBtn && !harvestSecretBtn.disabled) {
    harvestSecretPlot(Number(harvestSecretBtn.dataset.harvestSecret));
    return;
  }

  const clickedPlotCard = e.target.closest(".garden-plot-2d.is-harvestable");
  if (clickedPlotCard && !e.target.closest("button")) {
    harvestLeafFromPlot(clickedPlotCard.dataset.plantId);
    return;
  }

  if (
    bottomNavWrap &&
    bottomNavWrap.classList.contains("is-open") &&
    !e.target.closest(".bottom-nav-wrap")
  ) {
    setMenuOpen(false);
  }
});

document.addEventListener("change", (e) => {
  if (e.target && (e.target.id === "craft-leaf-a" || e.target.id === "craft-leaf-b")) {
    syncIncubatorPreview(getGardenState());
  }
});

if (gallerySearch) gallerySearch.addEventListener("input", renderGallery);
if (galleryRarityFilter) galleryRarityFilter.addEventListener("change", renderGallery);
if (gardenSearch) gardenSearch.addEventListener("input", renderGarden2D);
if (gardenRarityFilter) gardenRarityFilter.addEventListener("change", renderGarden2D);

// --- Navigasi Menu Setengah Lingkaran & View ---
function positionSemiCircleOptions() {
  const radius = 106;
  arcOptionButtons.forEach((btn) => {
    const angleDeg = Number(btn.dataset.angle || -90);
    const angleRad = (angleDeg * Math.PI) / 180;
    const tx = Math.round(Math.cos(angleRad) * radius);
    const ty = Math.round(Math.sin(angleRad) * radius);
    btn.style.setProperty("--tx", `${tx}px`);
    btn.style.setProperty("--ty", `${ty}px`);
  });
}

function setMenuOpen(isOpen) {
  if (!bottomNavWrap || !bottomMenuPopup || !btnCircleMenu) return;
  if (isOpen) {
    positionSemiCircleOptions();
  }
  bottomNavWrap.classList.toggle("is-open", isOpen);
  bottomMenuPopup.setAttribute("aria-hidden", String(!isOpen));
  btnCircleMenu.setAttribute("aria-expanded", String(isOpen));
}

function syncBottomNavVisibility(viewId) {
  if (!bottomNavWrap) return;
  bottomNavWrap.classList.toggle("hidden", viewId === "view-start");
}

function openView(viewId) {
  viewPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === viewId);
  });
  setMenuOpen(false);
  syncBottomNavVisibility(viewId);

  if (viewId !== "view-camera") {
    stopCameraStream();
  }

  if (viewId !== "view-garden" && waterShopPopup) {
    waterShopPopup.classList.add("hidden");
  }

  if (viewId === "view-garden" || viewId === "view-craft" || viewId === "view-secret") {
    renderGarden2D();
  }

  if (viewId === "view-map") {
  initIndonesiaMap();
  setTimeout(() => {
    if (mapInstance) {
      mapInstance.invalidateSize();
      refreshPlantMarkers();
    }
  }, 150);
  setTimeout(() => {
    if (mapInstance) {
      mapInstance.invalidateSize();
    }
  }, 450);
}
}

if (btnStartGame) {
  btnStartGame.addEventListener("click", () => {
    openView("view-map");
  });
}

if (btnCircleMenu) {
  btnCircleMenu.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = bottomNavWrap ? bottomNavWrap.classList.contains("is-open") : false;
    setMenuOpen(!isOpen);
  });
}

document.querySelectorAll("[data-open-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetView = btn.dataset.openView;
    if (targetView) openView(targetView);
  });
});

if (btnGoCamera) {
  btnGoCamera.addEventListener("click", () => {
    openView("view-camera");
  });
}

if (btnLocateMe) {
  btnLocateMe.addEventListener("click", () => {
    if (!navigator.geolocation) {
      alert("Browser kamu tidak mendukung fitur GPS.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userCoords = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        };
        if (mapInstance) {
          mapInstance.setView([userCoords.lat, userCoords.lng], 8);
          L.circleMarker([userCoords.lat, userCoords.lng], {
            radius: 8,
            color: "#1d4ed8",
            fillColor: "#3b82f6",
            fillOpacity: 0.85
          })
            .addTo(mapInstance)
            .bindPopup("Posisi kamu saat ini")
            .openPopup();
        }
        if (activeTargetPlant) {
          selectPlantTarget(activeTargetPlant);
        }
      },
      () => {
        alert("Izin lokasi ditolak atau tidak tersedia. Kamu tetap bisa klik pin tanaman langsung di peta.");
      }
    );
  });
}

if (btnResetProgress) {
  btnResetProgress.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(GARDEN_KEY);
    if (scanResultBox) {
      scanResultBox.classList.add("hidden");
      scanResultBox.innerHTML = "";
    }
    if (shopFeedback) {
      shopFeedback.textContent = "";
    }
    if (waterShopPopup) {
      waterShopPopup.classList.add("hidden");
    }
    setMenuOpen(false);
    renderGallery();
  });
}

// Render awal, update waktu real-time, & mulai di layar Start
populateScanSelect();
renderGallery();
syncBottomNavVisibility("view-start");
setInterval(updateDayNightCycleUI, 30000);
setInterval(() => {
  const activePanel = document.querySelector(".view-panel.active");
  if (!activePanel) return;
  if (activePanel.id === "view-garden") {
    renderGarden2D();
  } else if (activePanel.id === "view-secret") {
    renderLeavesAndSecretGarden(getGardenState());
  }
}, 1000);
