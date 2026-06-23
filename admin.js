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

const currentUser = Auth.requireAuth(["admin"]);
if (!currentUser) {
  throw new Error("Authentication required");
}
Auth.attachUserMenu(currentUser);

const adminRoles = [
  {
    id: "super",
    name: "超級管理者",
    description: "可管理所有管理者、宣教士、組織、工場、分類與通知紀錄。",
    permissions: ["管理者", "宣教士", "組織", "工場", "分類", "通知", "稽核"],
  },
  {
    id: "ops",
    name: "平台營運管理者",
    description: "可維護宣教士、組織、工場與通知，不可調整管理者權限。",
    permissions: ["宣教士", "組織", "工場", "通知"],
  },
  {
    id: "reviewer",
    name: "資料審核管理者",
    description: "可審核宣教士與工場上架狀態，適合資料品質控管。",
    permissions: ["宣教士審核", "工場審核"],
  },
  {
    id: "field",
    name: "工場資料管理者",
    description: "只能維護工場基本資料、需求事工與聯絡窗口。",
    permissions: ["工場", "分類檢視"],
  },
];

let activeAdminRole = currentUser.adminRole;
let activeAdminTab = "admins";

let admins = [
  { id: 1, name: "周以勒", email: "admin@example.org", role: "super", status: "active" },
  { id: 2, name: "何佳音", email: "ops@example.org", role: "ops", status: "active" },
  { id: 3, name: "陳若望", email: "review@example.org", role: "reviewer", status: "active" },
  { id: 4, name: "吳安柔", email: "field-admin@example.org", role: "field", status: "paused" },
];

let missionaries = [
  {
    id: 1,
    name: "林恩典",
    church: "台北恩光教會",
    availability: "6 個月內",
    region: "東南亞",
    ministries: ["教育訓練", "門徒陪伴", "兒少事工", "語言教學"],
    status: "approved",
  },
  {
    id: 2,
    name: "王路加",
    church: "高雄活泉教會",
    availability: "3 個月內",
    region: "中東",
    ministries: ["醫療關懷", "社區發展"],
    status: "pending",
  },
  {
    id: 3,
    name: "蔡以琳",
    church: "新竹城市教會",
    availability: "一年內",
    region: "東亞",
    ministries: ["教會植堂", "門徒陪伴", "媒體製作"],
    status: "needs-info",
  },
];

let organizations = [
  { id: 1, name: "亞洲前線差會", owner: "何佳音", fields: 3, status: "approved" },
  { id: 2, name: "跨文化關懷聯盟", owner: "陳若望", fields: 2, status: "approved" },
  { id: 3, name: "城市植堂網絡", owner: "吳安柔", fields: 1, status: "pending" },
];

let fields = [
  {
    id: 1,
    name: "雅加達城市兒少中心",
    organization: "亞洲前線差會",
    location: "印尼 雅加達",
    needs: ["兒少事工", "教育訓練", "語言教學"],
    urgency: 5,
    status: "published",
  },
  {
    id: 2,
    name: "清邁門徒訓練基地",
    organization: "亞洲前線差會",
    location: "泰國 清邁",
    needs: ["門徒陪伴", "教會植堂", "教育訓練"],
    urgency: 4,
    status: "published",
  },
  {
    id: 3,
    name: "北非社區醫療站",
    organization: "跨文化關懷聯盟",
    location: "北非 都市近郊",
    needs: ["醫療關懷", "社區發展", "行政支援"],
    urgency: 5,
    status: "review",
  },
  {
    id: 4,
    name: "柏林移民家庭陪伴計畫",
    organization: "跨文化關懷聯盟",
    location: "德國 柏林",
    needs: ["社區發展", "語言教學", "門徒陪伴"],
    urgency: 3,
    status: "published",
  },
  {
    id: 5,
    name: "馬尼拉媒體宣教工作室",
    organization: "亞洲前線差會",
    location: "菲律賓 馬尼拉",
    needs: ["媒體製作", "教育訓練", "行政支援"],
    urgency: 3,
    status: "draft",
  },
  {
    id: 6,
    name: "沖繩小型教會植堂支援",
    organization: "城市植堂網絡",
    location: "日本 沖繩",
    needs: ["教會植堂", "門徒陪伴", "兒少事工"],
    urgency: 4,
    status: "published",
  },
];

let auditLogs = [
  "周以勒 建立管理者角色：平台營運管理者",
  "何佳音 更新雅加達城市兒少中心需求事工",
  "陳若望 將北非社區醫療站標記為待審核",
];

const adminRoleSelect = document.querySelector("#admin-role-select");
const adminStats = document.querySelector("#admin-stats");
const adminHeroStats = document.querySelector("#admin-hero-stats");
const adminTable = document.querySelector("#admin-table");
const permissionText = document.querySelector("#permission-text");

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

function roleName(roleId) {
  return adminRoles.find((role) => role.id === roleId)?.name || roleId;
}

function canManage(area) {
  const current = adminRoles.find((role) => role.id === activeAdminRole);
  if (!current) return false;
  if (activeAdminRole === "super") return true;
  return current.permissions.join(",").includes(area);
}

function renderAdminRoleSelect() {
  adminRoleSelect.innerHTML = "";
  const role = adminRoles.find((item) => item.id === activeAdminRole);
  adminRoleSelect.add(new Option(role.name, role.id));
  permissionText.textContent = adminRoles.find((role) => role.id === activeAdminRole).description;
}

function statsMarkup() {
  const pendingPeople = missionaries.filter((item) => item.status !== "approved").length;
  const pendingFields = fields.filter((item) => item.status !== "published").length;
  return `
    <article class="stat-card"><strong>${admins.length}</strong><span>系統管理者</span></article>
    <article class="stat-card"><strong>${missionaries.length}</strong><span>宣教士資料</span></article>
    <article class="stat-card"><strong>${organizations.length}</strong><span>差傳組織</span></article>
    <article class="stat-card"><strong>${pendingPeople + pendingFields}</strong><span>待處理項目</span></article>
  `;
}

function renderAdminStats() {
  const markup = statsMarkup();
  adminStats.innerHTML = markup;
  adminHeroStats.innerHTML = markup;
}

function table(headers, rows) {
  return `
    <table class="admin-table">
      <thead><tr>${headers.map((header) => `<th>${header}</th>`).join("")}</tr></thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function renderAdminsTable() {
  const rows = admins
    .map(
      (admin) => `
        <tr>
          <td><strong>${admin.name}</strong><br><span class="muted">${admin.email}</span></td>
          <td>${roleName(admin.role)}</td>
          <td><span class="status-badge ${statusClass(admin.status)}">${statusText(admin.status)}</span></td>
          <td>${adminRoles.find((role) => role.id === admin.role)?.permissions.join("、")}</td>
          <td><button class="table-action" data-action="toggle-admin" data-id="${admin.id}" type="button" ${canManage("管理者") ? "" : "disabled"}>${admin.status === "active" ? "停用" : "啟用"}</button></td>
        </tr>
      `,
    )
    .join("");
  adminTable.innerHTML = table(["管理者", "角色", "狀態", "權限範圍", "操作"], rows);
}

function renderMissionariesTable() {
  const rows = missionaries
    .map(
      (person) => `
        <tr>
          <td><strong>${person.name}</strong><br><span class="muted">${person.church}</span></td>
          <td>${person.region}<br><span class="muted">${person.availability}</span></td>
          <td>${person.ministries.join("、")}</td>
          <td><span class="status-badge ${statusClass(person.status)}">${statusText(person.status)}</span></td>
          <td>
            <div class="action-row">
              <button class="table-action primary" data-action="approve-missionary" data-id="${person.id}" type="button" ${canManage("宣教士") || canManage("宣教士審核") ? "" : "disabled"}>通過</button>
              <button class="table-action" data-action="request-info" data-id="${person.id}" type="button" ${canManage("宣教士") || canManage("宣教士審核") ? "" : "disabled"}>補件</button>
            </div>
          </td>
        </tr>
      `,
    )
    .join("");
  adminTable.innerHTML = table(["宣教士", "差派條件", "主要事工", "狀態", "操作"], rows);
}

function renderOrganizationsTable() {
  const rows = organizations
    .map(
      (org) => `
        <tr>
          <td><strong>${org.name}</strong><br><span class="muted">窗口：${org.owner}</span></td>
          <td>${org.fields}</td>
          <td><span class="status-badge ${statusClass(org.status)}">${statusText(org.status)}</span></td>
          <td><button class="table-action primary" data-action="approve-org" data-id="${org.id}" type="button" ${canManage("組織") ? "" : "disabled"}>通過組織</button></td>
        </tr>
      `,
    )
    .join("");
  adminTable.innerHTML = table(["差傳組織", "工場數", "狀態", "操作"], rows);
}

function renderFieldsTable() {
  const rows = fields
    .map(
      (field) => `
        <tr>
          <td><strong>${field.name}</strong><br><span class="muted">${field.organization} · ${field.location}</span></td>
          <td>${field.needs.join("、")}</td>
          <td>${I18n.t("迫切度")} ${field.urgency}/5</td>
          <td><span class="status-badge ${statusClass(field.status)}">${statusText(field.status)}</span></td>
          <td>
            <div class="action-row">
              <button class="table-action primary" data-action="publish-field" data-id="${field.id}" type="button" ${canManage("工場") || canManage("工場審核") ? "" : "disabled"}>上架</button>
              <button class="table-action" data-action="draft-field" data-id="${field.id}" type="button" ${canManage("工場") ? "" : "disabled"}>草稿</button>
            </div>
          </td>
        </tr>
      `,
    )
    .join("");
  adminTable.innerHTML = table(["工場", "需求事工", "迫切度", "狀態", "操作"], rows);
}

function renderMinistriesTable() {
  const rows = ministries
    .map((ministry, index) => {
      const usage = fields.filter((field) => field.needs.includes(ministry)).length;
      return `
        <tr>
          <td><strong>${ministry}</strong></td>
          <td>${usage} 個工場使用</td>
          <td><span class="status-badge">標準分類</span></td>
          <td><button class="table-action danger" data-action="lock-ministry" data-id="${index}" type="button" ${canManage("分類") ? "" : "disabled"}>鎖定名稱</button></td>
        </tr>
      `;
    })
    .join("");
  adminTable.innerHTML = table(["事工分類", "使用狀況", "狀態", "操作"], rows);
}

function renderAuditLog() {
  adminTable.innerHTML = `
    <div class="audit-list">
      ${auditLogs
        .map(
          (log, index) => `
            <article class="audit-item">
              <strong>${index + 1}. ${log}</strong>
              <span class="muted">2026-05-26 · 系統後台</span>
            </article>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderAdmin() {
  renderAdminRoleSelect();
  renderAdminStats();
  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.adminTab === activeAdminTab);
  });
  if (activeAdminTab === "admins") renderAdminsTable();
  if (activeAdminTab === "missionaries") renderMissionariesTable();
  if (activeAdminTab === "organizations") renderOrganizationsTable();
  if (activeAdminTab === "fields") renderFieldsTable();
  if (activeAdminTab === "ministries") renderMinistriesTable();
  if (activeAdminTab === "audit") renderAuditLog();
  I18n.apply();
}

function addAudit(message) {
  auditLogs.unshift(`${roleName(activeAdminRole)} ${message}`);
}

adminRoleSelect.addEventListener("change", (event) => {
  activeAdminRole = currentUser.adminRole;
  event.target.value = activeAdminRole;
  renderAdmin();
});

document.querySelectorAll(".admin-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    activeAdminTab = tab.dataset.adminTab;
    renderAdmin();
  });
});

adminTable.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button || button.disabled) return;
  const id = Number(button.dataset.id);
  if (button.dataset.action === "toggle-admin") {
    const admin = admins.find((item) => item.id === id);
    admin.status = admin.status === "active" ? "paused" : "active";
    addAudit(`${admin.status === "active" ? "啟用" : "停用"}管理者 ${admin.name}`);
  }
  if (button.dataset.action === "approve-missionary") {
    const person = missionaries.find((item) => item.id === id);
    person.status = "approved";
    addAudit(`通過宣教士 ${person.name}`);
  }
  if (button.dataset.action === "request-info") {
    const person = missionaries.find((item) => item.id === id);
    person.status = "needs-info";
    addAudit(`要求宣教士 ${person.name} 補件`);
  }
  if (button.dataset.action === "approve-org") {
    const org = organizations.find((item) => item.id === id);
    org.status = "approved";
    addAudit(`通過差傳組織 ${org.name}`);
  }
  if (button.dataset.action === "publish-field") {
    const field = fields.find((item) => item.id === id);
    field.status = "published";
    addAudit(`上架工場 ${field.name}`);
  }
  if (button.dataset.action === "draft-field") {
    const field = fields.find((item) => item.id === id);
    field.status = "draft";
    addAudit(`將工場 ${field.name} 設為草稿`);
  }
  if (button.dataset.action === "lock-ministry") {
    addAudit(`鎖定事工分類 ${ministries[id]}`);
  }
  renderAdmin();
});

renderAdmin();

document.addEventListener("languagechange", renderAdmin);
