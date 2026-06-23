const ministries = [
  "教育訓練",
  "門徒陪伴",
  "醫療關懷",
  "社區發展",
  "兒少事工",
  "媒體製作",
  "語言教學",
  "教會植堂",
  "行政支援",
];

const currentUser = Auth.requireAuth(["missionary", "organization"]);
if (!currentUser) {
  throw new Error("Authentication required");
}
Auth.attachUserMenu(currentUser);

let missionary = {
  id: 1,
  name: "林恩典",
  church: "台北恩光教會",
  availability: "6 個月內",
  region: "東南亞",
  languages: ["華語", "英語", "印尼語"],
  ministries: ["教育訓練", "門徒陪伴", "兒少事工", "語言教學"],
  bio: "曾參與跨文化門訓、兒少教育、短宣隊培訓與社區陪伴。期待進入需要長期栽培的團隊。",
  status: "approved",
};

let fields = [
  {
    id: 1,
    name: "雅加達城市兒少中心",
    region: "東南亞",
    location: "印尼 雅加達",
    needs: ["兒少事工", "教育訓練", "語言教學"],
    urgency: 5,
    description: "城市邊緣社區有大量移工家庭兒童，需要穩定的課後陪讀、英語教學與家庭探訪。",
    contact: "jakarta-kids@example.org",
    organization: "亞洲前線差會",
    status: "published",
  },
  {
    id: 2,
    name: "清邁門徒訓練基地",
    region: "東南亞",
    location: "泰國 清邁",
    needs: ["門徒陪伴", "教會植堂", "教育訓練"],
    urgency: 4,
    description: "團隊正在建立本地同工培訓流程，需要能長期陪伴青年領袖與整理教材的宣教士。",
    contact: "chiangmai-disciples@example.org",
    organization: "亞洲前線差會",
    status: "published",
  },
  {
    id: 3,
    name: "北非社區醫療站",
    region: "中東",
    location: "北非 都市近郊",
    needs: ["醫療關懷", "社區發展", "行政支援"],
    urgency: 5,
    description: "醫療站服務低收入家庭，需要護理、公共衛生教育與個案管理支援。",
    contact: "care-northafrica@example.org",
    organization: "跨文化關懷聯盟",
    status: "review",
  },
  {
    id: 4,
    name: "柏林移民家庭陪伴計畫",
    region: "歐洲",
    location: "德國 柏林",
    needs: ["社區發展", "語言教學", "門徒陪伴"],
    urgency: 3,
    description: "多語移民家庭需要語言課、生活適應陪伴與小組關懷。",
    contact: "berlin-family@example.org",
    organization: "跨文化關懷聯盟",
    status: "published",
  },
  {
    id: 5,
    name: "馬尼拉媒體宣教工作室",
    region: "東南亞",
    location: "菲律賓 馬尼拉",
    needs: ["媒體製作", "教育訓練", "行政支援"],
    urgency: 3,
    description: "本地團隊製作福音短影音與訓練材料，需要內容企劃、剪輯與專案管理。",
    contact: "manila-media@example.org",
    organization: "亞洲前線差會",
    status: "draft",
  },
  {
    id: 6,
    name: "沖繩小型教會植堂支援",
    region: "東亞",
    location: "日本 沖繩",
    needs: ["教會植堂", "門徒陪伴", "兒少事工"],
    urgency: 4,
    description: "新興聚會點正在形成，需要兒童主日學、社區連結與小組陪伴。",
    contact: "okinawa-church@example.org",
    organization: "城市植堂網絡",
    status: "published",
  },
];

let notifications = [];
let activeRole = currentUser.type;

const ministryOptions = document.querySelector("#ministry-options");
const missionaryForm = document.querySelector("#missionary-form");
const fieldForm = document.querySelector("#field-form");
const fieldList = document.querySelector("#field-list");
const topMatches = document.querySelector("#top-matches");
const dashboardNotices = document.querySelector("#dashboard-notices");
const notificationList = document.querySelector("#notification-list");
const regionFilter = document.querySelector("#region-filter");
const ministryFilter = document.querySelector("#ministry-filter");
const keywordFilter = document.querySelector("#keyword-filter");

function scoreField(field) {
  const needMatches = field.needs.filter((need) => missionary.ministries.includes(need)).length;
  const languageBonus = missionary.languages.some((language) => {
    const text = `${field.location} ${field.description}`;
    return text.includes(language.replace("語", ""));
  })
    ? 10
    : 0;
  const regionBonus = missionary.region === field.region || missionary.region === "不限" ? 20 : 0;
  const urgencyBonus = field.urgency * 4;
  const ministryScore = needMatches * 18;
  return Math.min(98, 24 + ministryScore + regionBonus + urgencyBonus + languageBonus);
}

function getMatches() {
  return fields
    .map((field) => ({ ...field, score: scoreField(field) }))
    .sort((a, b) => b.score - a.score);
}

function makeTag(text, warning = false) {
  const tag = document.createElement("span");
  tag.className = warning ? "tag warning" : "tag";
  tag.textContent = text;
  return tag;
}

function renderMinistryOptions() {
  ministryOptions.innerHTML = "";
  ministries.forEach((ministry) => {
    const label = document.createElement("label");
    label.className = "chip-option";
    label.innerHTML = `
      <input type="checkbox" name="ministries" value="${ministry}" ${
        missionary.ministries.includes(ministry) ? "checked" : ""
      } />
      <span>${ministry}</span>
    `;
    ministryOptions.append(label);
  });
}

function renderFilters() {
  const regions = [...new Set(fields.map((field) => field.region))];
  const needs = [...new Set(fields.flatMap((field) => field.needs))];
  regionFilter.innerHTML = '<option value="all">全部</option>';
  ministryFilter.innerHTML = '<option value="all">全部</option>';
  regions.forEach((region) => regionFilter.add(new Option(region, region)));
  needs.forEach((need) => ministryFilter.add(new Option(need, need)));
}

function renderTopMatches() {
  topMatches.innerHTML = "";
  getMatches()
    .slice(0, 3)
    .forEach((field) => {
      const card = document.createElement("article");
      card.className = "match-card";
      card.innerHTML = `
        <div>
          <p class="eyebrow">${field.region} · ${field.location}</p>
          <h3>${field.name}</h3>
          <p class="muted">${field.description}</p>
          <div class="tag-row" aria-label="需求事工"></div>
        </div>
        <div class="score-pill">${field.score}%</div>
      `;
      const tagRow = card.querySelector(".tag-row");
      field.needs.forEach((need) => tagRow.append(makeTag(need, !missionary.ministries.includes(need))));
      topMatches.append(card);
    });
}

function renderFields() {
  const selectedRegion = regionFilter.value;
  const selectedMinistry = ministryFilter.value;
  const keyword = keywordFilter.value.trim().toLowerCase();
  const matches = getMatches().filter((field) => {
    const publishedOk = activeRole !== "missionary" || field.status === "published";
    const regionOk = selectedRegion === "all" || field.region === selectedRegion;
    const ministryOk = selectedMinistry === "all" || field.needs.includes(selectedMinistry);
    const haystack = `${field.name} ${field.region} ${field.location} ${field.description}`.toLowerCase();
    return publishedOk && regionOk && ministryOk && haystack.includes(keyword);
  });

  fieldList.innerHTML = "";
  matches.forEach((field) => {
    const card = document.createElement("article");
    card.className = "field-card";
    card.innerHTML = `
      <div>
        <p class="eyebrow">${field.region} · ${field.location}</p>
        <h3>${field.name}</h3>
        <p class="muted">${field.description}</p>
        <div class="tag-row"></div>
      </div>
      <div class="field-meta">
        <div class="score-pill">${field.score}%</div>
        <span class="tag warning">${I18n.t("迫切度")} ${field.urgency}/5</span>
        <span class="status-badge ${statusClass(field.status)}">${statusText(field.status)}</span>
        <a class="contact-link" href="mailto:${field.contact}">自行聯絡</a>
      </div>
    `;
    const tagRow = card.querySelector(".tag-row");
    field.needs.forEach((need) => tagRow.append(makeTag(need, !missionary.ministries.includes(need))));
    fieldList.append(card);
  });
}

function createNotifications() {
  notifications = getMatches()
    .filter((field) => field.score >= 72 && field.status === "published")
    .map((field, index) => ({
      id: field.id,
      unread: index < 2,
      title: `${field.name} 與你的事工能力高度相符`,
      field,
      message: `匹配度 ${field.score}%。符合需求：${field.needs
        .filter((need) => missionary.ministries.includes(need))
        .join("、")}。你可以查看資訊後自行聯絡 ${field.contact}。`,
    }));
}

function renderNotifications() {
  dashboardNotices.innerHTML = "";
  notificationList.innerHTML = "";

  notifications.slice(0, 3).forEach((notice) => {
    const card = document.createElement("article");
    card.className = "notice-card";
    card.innerHTML = `<strong>${notice.title}</strong><p class="muted">${notice.message}</p>`;
    dashboardNotices.append(card);
  });

  notifications.forEach((notice) => {
    const card = document.createElement("article");
    card.className = notice.unread ? "notification-card unread" : "notification-card";
    card.innerHTML = `
      <div>
        <p class="eyebrow">${notice.field.region} · ${notice.field.location}</p>
        <h3>${notice.title}</h3>
        <p class="muted">${notice.message}</p>
      </div>
      <a class="contact-link" href="mailto:${notice.field.contact}">聯絡工場</a>
    `;
    notificationList.append(card);
  });
}

function updateHero() {
  const highMatches = getMatches().filter((field) => field.score >= 72 && field.status === "published");
  document.querySelector("#field-count").textContent = fields.length;
  document.querySelector("#high-match-count").textContent = highMatches.length;
  const english = I18n.getLanguage() === "en";
  const korean = I18n.getLanguage() === "ko";
  document.querySelector("#next-action-title").textContent =
    activeRole === "missionary"
      ? english
        ? "Review recommended fields and contact the right teams directly."
        : korean
          ? "추천 사역지를 확인하고 적합한 팀에 직접 연락하세요."
        : "查看系統推薦工場，並直接聯絡合適的團隊。"
      : english
        ? "Maintain field needs so matching missionaries receive alerts."
        : korean
          ? "사역지 필요를 관리하여 적합한 선교사에게 알림을 보내세요."
        : "維護工場需求，讓合適的宣教士自動收到提醒。";
  document.querySelector("#next-action-text").textContent =
    activeRole === "missionary"
      ? english
        ? `There are ${highMatches.length} strong matches. The top match score is ${highMatches[0]?.score ?? 0}%.`
        : korean
          ? `현재 높은 매칭 사역지가 ${highMatches.length}곳 있습니다. 최고 매칭도는 ${highMatches[0]?.score ?? 0}%입니다.`
        : `目前有 ${highMatches.length} 個高匹配工場，最高匹配度為 ${highMatches[0]?.score ?? 0}%。`
      : english
        ? `The platform has ${fields.length} fields and can notify missionaries by ministry need.`
        : korean
          ? `플랫폼에는 ${fields.length}개의 사역지가 있으며 필요 사역에 따라 선교사에게 알릴 수 있습니다.`
        : `平台已收錄 ${fields.length} 個工場，可依需求事工通知合適宣教士。`;
}

function renderRoleView() {
  document.querySelectorAll(".role-button").forEach((button) => {
    const isAllowed = button.dataset.role === currentUser.type;
    button.classList.toggle("hidden-for-role", !isAllowed);
    button.classList.toggle("active", button.dataset.role === activeRole);
  });
  document.querySelector('[data-section="profile"]').classList.toggle("hidden-for-role", activeRole !== "missionary");
  document.querySelector('[data-section="notifications"]').classList.toggle("hidden-for-role", activeRole !== "missionary");
  document.querySelector('[data-section="org"]').classList.toggle("hidden-for-role", activeRole !== "organization");
  updateHero();
}

function rerender() {
  renderFilters();
  createNotifications();
  renderTopMatches();
  renderFields();
  renderNotifications();
  updateHero();
  I18n.apply();
}

function statusText(status) {
  const labels = {
    active: "啟用",
    paused: "停用",
    approved: "已通過",
    pending: "待審核",
    "needs-info": "需補件",
    published: "已上架",
    review: "待審核",
    draft: "草稿",
    locked: "已鎖定",
  };
  return labels[status] || status;
}

function statusClass(status) {
  if (["pending", "review", "needs-info"].includes(status)) return "pending";
  if (["paused", "locked"].includes(status)) return "paused";
  if (status === "draft") return "draft";
  return "";
}

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.section;
    if (button.classList.contains("hidden-for-role")) return;
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".section-panel").forEach((panel) => panel.classList.remove("active"));
    button.classList.add("active");
    document.querySelector(`#${target}`).classList.add("active");
  });
});

document.querySelectorAll(".role-button").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.role !== currentUser.type) return;
    activeRole = button.dataset.role;
    document.querySelectorAll(".role-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderRoleView();
    const activeNav = document.querySelector(".nav-item.active");
    if (activeNav.classList.contains("hidden-for-role")) {
      document.querySelector('[data-section="dashboard"]').click();
    }
  });
});

missionaryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(missionaryForm);
  missionary = {
    id: 1,
    name: data.get("name"),
    church: data.get("church"),
    availability: data.get("availability"),
    region: data.get("region"),
    languages: data
      .get("languages")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    ministries: data.getAll("ministries"),
    bio: data.get("bio"),
    status: "pending",
  };
  rerender();
  document.querySelector('[data-section="notifications"]').click();
});

fieldForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(fieldForm);
  fields.unshift({
    id: Date.now(),
    name: data.get("name"),
    region: data.get("region"),
    location: data.get("location"),
    needs: data
      .get("needs")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    urgency: Number(data.get("urgency")),
    description: data.get("description"),
    contact: data.get("contact"),
    organization: "亞洲前線差會",
    status: "review",
  });
  fieldForm.reset();
  rerender();
  document.querySelector('[data-section="fields"]').click();
});

[regionFilter, ministryFilter, keywordFilter].forEach((element) => {
  element.addEventListener("input", renderFields);
});

renderMinistryOptions();
rerender();
renderRoleView();
document.querySelector(`[data-section="${activeRole === "organization" ? "org" : "dashboard"}"]`).click();

document.addEventListener("languagechange", () => {
  rerender();
  renderRoleView();
});
