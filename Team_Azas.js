const CHAMPION = {
  catId: "bread",
  name: "삼립 모닝빵",
};

const categories = [
  {
    id: "snack",
    label: "과자류",
    emoji: "🍪",
    items: [
      { name: "포카칩", emoji: "🥔", tag: "짭짤한 감자칩" },
      { name: "초코칩 쿠키", emoji: "🍪", tag: "달콤한 초코맛" },
      { name: "구운감자", emoji: "🥔", tag: "고소한 감자 과자" },
      { name: "새우깡", emoji: "🦐", tag: "바삭한 국민 과자" },
    ],
  },
  {
    id: "drink",
    label: "음료류",
    emoji: "🥤",
    items: [
      { name: "포카리스웨트", emoji: "💧", tag: "이온 음료" },
      { name: "파워에이드", emoji: "🧃", tag: "스포츠 음료" },
      { name: "제로 사이다", emoji: "🥫", tag: "상쾌한 탄산음료" },
      { name: "코코팜", emoji: "🥥", tag: "코코넛 음료" },
    ],
  },
  {
    id: "bread",
    label: "빵류",
    emoji: "🥐",
    items: [
      { name: "삼립 모닝빵", emoji: "🍞", tag: "부드러운 인기 빵" },
      { name: "초코 소라빵", emoji: "🥖", tag: "달콤한 초코 크림" },
      { name: "크림빵", emoji: "🍞", tag: "매점 인기 메뉴" },
    ],
  },
  {
    id: "light",
    label: "간식류",
    emoji: "🍬",
    items: [
      { name: "마이쮸", emoji: "🍬", tag: "쫀득한 과일 젤리" },
      { name: "멘토스", emoji: "🍭", tag: "상쾌한 캔디" },
      { name: "찰떡파이", emoji: "🍫", tag: "달콤한 간식" },
      { name: "이클립스", emoji: "🌿", tag: "민트 캔디" },
    ],
  },
  {
    id: "single",
    label: "낱개류",
    emoji: "🍫",
    items: [
      { name: "참붕어빵", emoji: "🐟", tag: "부드러운 간식" },
      { name: "초코파이", emoji: "🍪", tag: "달콤한 초코 간식" },
      { name: "마가렛트", emoji: "🍪", tag: "버터 쿠키" },
    ],
  },
  {
    id: "ice",
    label: "아이스크림",
    emoji: "🍦",
    items: [
      { name: "비비빅", emoji: "🍫", tag: "시원한 아이스크림 바" },
      { name: "붕어싸만코", emoji: "🍦", tag: "달콤한 팥 아이스크림" },
    ],
  },
  {
    id: "frozen",
    label: "냉동류",
    emoji: "🍜",
    items: [
      { name: "치킨너겟", emoji: "🍗", tag: "매점 인기 치킨" },
      { name: "핫도그", emoji: "🌭", tag: "바삭한 간식" },
      { name: "만두", emoji: "🥟", tag: "든든한 한 끼" },
    ],
  },
];

const MEDALS = ["🥇", "🥈", "🥉"];
let activeCat = "snack";

function goMain() {
  document.getElementById("landing").style.display = "none";
  document.getElementById("main-page").style.display = "block";

  const now = new Date();
  document.getElementById("month-label").textContent =
    `${now.getFullYear()}년 ${now.getMonth() + 1}월 기준`;

  renderAll();
}

function goLanding() {
  document.getElementById("main-page").style.display = "none";
  document.getElementById("landing").style.display = "flex";
}

function renderAll() {
  renderChampion();
  renderWinnerRow();
  renderTabs();
  renderRanks();
}

function renderChampion() {
  const championCategory = categories.find(
    (category) => category.id === CHAMPION.catId,
  );

  document.getElementById("champ-name").textContent = CHAMPION.name;
  document.getElementById("champ-cat").textContent =
    championCategory?.label ?? "카테고리 미정";
}

function renderWinnerRow() {
  const winnerRow = document.getElementById("winner-row");

  winnerRow.innerHTML = categories
    .map((category) => {
      const topItem = category.items[0];
      const isChampion = category.id === CHAMPION.catId;

      return `
        <button
          class="cat-winner-card ${isChampion ? "champ" : ""}"
          type="button"
          onclick="setTab('${category.id}')"
        >
          <div class="w-emoji">${topItem.emoji}</div>
          <div class="w-cat">${category.label}</div>
          <div class="w-name">${topItem.name}</div>
          <div class="w-rank">🥇 1위</div>
          ${isChampion ? '<div class="champ-tag">🏆 종합 1위</div>' : ""}
        </button>
      `;
    })
    .join("");
}

function renderTabs() {
  const tabs = document.getElementById("cat-tabs");

  const allButton = `
    <button
      class="cat-tab ${activeCat === "all" ? "active" : ""}"
      type="button"
      onclick="setTab('all')"
    >
      <span class="tab-emoji">📋</span>전체
    </button>
  `;

  const categoryButtons = categories
    .map(
      (category) => `
        <button
          class="cat-tab ${activeCat === category.id ? "active" : ""}"
          type="button"
          onclick="setTab('${category.id}')"
        >
          <span class="tab-emoji">${category.emoji}</span>
          ${category.label}
        </button>
      `,
    )
    .join("");

  tabs.innerHTML = allButton + categoryButtons;
}

function setTab(categoryId) {
  activeCat = categoryId;
  renderTabs();
  renderRanks();

  document
    .getElementById("rank-list")
    .scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function getOverallList() {
  return categories
    .flatMap((category) =>
      category.items.map((item, index) => ({
        ...item,
        category: category.label,
        score: 100 - index * 5,
        isChampion: category.id === CHAMPION.catId && item.name === CHAMPION.name,
      })),
    )
    .sort((a, b) => b.score - a.score || Number(b.isChampion) - Number(a.isChampion));
}

function renderRanks() {
  const rankList = document.getElementById("rank-list");

  if (activeCat === "all") {
    const items = getOverallList();

    rankList.innerHTML = items
      .map((item, index) => createRankCard(item, index, item.category))
      .join("");
    return;
  }

  const category = categories.find((item) => item.id === activeCat);

  if (!category) {
    rankList.innerHTML =
      '<div class="empty-note">선택한 카테고리를 찾을 수 없습니다.</div>';
    return;
  }

  rankList.innerHTML = category.items
    .map((item, index) => createRankCard(item, index, item.tag))
    .join("");
}

function createRankCard(item, index, description) {
  const rank = index + 1;
  const rankDisplay =
    MEDALS[index] !== undefined
      ? `<div class="rank-medal">${MEDALS[index]}</div>`
      : `<div class="rank-num">${rank}</div>`;

  return `
    <article class="rank-card ${index === 0 ? "top1" : ""}">
      ${rankDisplay}
      <div class="rank-icon">${item.emoji}</div>
      <div class="rank-info">
        <div class="rank-name">${item.name}</div>
        <div class="rank-tag">${description}</div>
      </div>
    </article>
  `;
}
