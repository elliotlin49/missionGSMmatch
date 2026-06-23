const AUTH_STORAGE_KEY = "missionMatchSession";

const demoUsers = [
  {
    username: "missionary",
    password: "demo123",
    name: "林恩典",
    type: "missionary",
    label: "宣教士",
    mfaEnabled: false,
    defaultPath: "index.html",
  },
  {
    username: "organization",
    password: "demo123",
    name: "亞洲前線差會",
    type: "organization",
    label: "差傳組織",
    mfaEnabled: false,
    defaultPath: "index.html",
  },
  {
    username: "admin",
    password: "demo123",
    name: "周以勒",
    type: "admin",
    adminRole: "super",
    label: "超級管理者",
    mfaEnabled: true,
    defaultPath: "admin.html",
  },
  {
    username: "ops",
    password: "demo123",
    name: "何佳音",
    type: "admin",
    adminRole: "ops",
    label: "平台營運管理者",
    mfaEnabled: true,
    defaultPath: "admin.html",
  },
  {
    username: "reviewer",
    password: "demo123",
    name: "陳若望",
    type: "admin",
    adminRole: "reviewer",
    label: "資料審核管理者",
    mfaEnabled: true,
    defaultPath: "admin.html",
  },
  {
    username: "fieldadmin",
    password: "demo123",
    name: "吳安柔",
    type: "admin",
    adminRole: "field",
    label: "工場資料管理者",
    mfaEnabled: true,
    defaultPath: "admin.html",
  },
];

function getCurrentPath() {
  return `${window.location.pathname.split("/").pop() || "index.html"}${window.location.search}`;
}

function login(username, password, mfaCode = "") {
  const user = demoUsers.find((item) => item.username === username && item.password === password);
  if (!user) return null;
  if (user.mfaEnabled && !mfaCode) {
    return { mfaRequired: true, username: user.username };
  }
  if (user.mfaEnabled && mfaCode !== "123456") {
    return { mfaRequired: true, username: user.username, error: "MFA_CODE_INVALID" };
  }
  const session = {
    username: user.username,
    name: user.name,
    type: user.type,
    adminRole: user.adminRole || null,
    label: user.label,
    mfaVerified: Boolean(user.mfaEnabled),
    issuedAt: new Date().toISOString(),
  };
  writeSession(session);
  return { ...session, defaultPath: user.defaultPath };
}

function readCookieSession() {
  const item = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${AUTH_STORAGE_KEY}=`));
  if (!item) return null;
  return decodeURIComponent(item.split("=").slice(1).join("="));
}

function writeCookieSession(session) {
  const value = encodeURIComponent(JSON.stringify(session));
  document.cookie = `${AUTH_STORAGE_KEY}=${value}; path=/; max-age=28800; SameSite=Lax`;
}

function clearCookieSession() {
  document.cookie = `${AUTH_STORAGE_KEY}=; path=/; max-age=0; SameSite=Lax`;
}

function storageAvailable() {
  return typeof window.localStorage !== "undefined";
}

function writeSession(session) {
  if (storageAvailable()) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  }
  writeCookieSession(session);
}

function getSession() {
  try {
    const raw = storageAvailable() ? localStorage.getItem(AUTH_STORAGE_KEY) || readCookieSession() : readCookieSession();
    return raw ? JSON.parse(raw) : null;
  } catch {
    if (storageAvailable()) localStorage.removeItem(AUTH_STORAGE_KEY);
    clearCookieSession();
    return null;
  }
}

function logout() {
  if (storageAvailable()) localStorage.removeItem(AUTH_STORAGE_KEY);
  clearCookieSession();
  window.location.href = `login.html?next=${encodeURIComponent(getCurrentPath())}`;
}

function redirectToLogin() {
  window.location.replace(`login.html?next=${encodeURIComponent(getCurrentPath())}`);
}

function redirectByRole(session) {
  window.location.replace(session.type === "admin" ? "admin.html" : "index.html");
}

function requireAuth(allowedTypes) {
  const session = getSession();
  if (!session) {
    redirectToLogin();
    return null;
  }
  if (!allowedTypes.includes(session.type)) {
    redirectByRole(session);
    return null;
  }
  return session;
}

function attachUserMenu(session) {
  const target = document.querySelector("[data-auth-menu]");
  if (!target || !session) return;
  target.innerHTML = `
    <div class="user-chip">
      <span>${session.name}</span>
      <small>${session.label}</small>
    </div>
    <button class="logout-button" type="button">登出</button>
  `;
  target.querySelector(".logout-button").addEventListener("click", logout);
  if (typeof I18n !== "undefined") I18n.apply(target);
}

var Auth = {
  demoUsers,
  login,
  logout,
  getSession,
  requireAuth,
  attachUserMenu,
};
