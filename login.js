const loginForm = document.querySelector("#login-form");
const loginError = document.querySelector("#login-error");
const mfaField = document.querySelector("#mfa-field");
const params = new URLSearchParams(window.location.search);
const nextPath = params.get("next");
let pendingMfaUser = "";

function safeDestination(session) {
  if (!nextPath) return session.defaultPath;
  if (nextPath.includes("admin") && session.type !== "admin") return session.defaultPath;
  if (!nextPath.includes("admin") && session.type === "admin") return session.defaultPath;
  return nextPath;
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(loginForm);
  const session = Auth.login(
    data.get("username").trim(),
    data.get("password"),
    data.get("mfaCode").trim(),
  );
  if (!session) {
    loginError.textContent = I18n.t("帳號或密碼不正確。");
    return;
  }
  if (session.mfaRequired) {
    pendingMfaUser = session.username;
    mfaField.classList.remove("hidden-for-role");
    loginError.textContent =
      session.error === "MFA_CODE_INVALID"
        ? I18n.t("MFA 驗證碼不正確。")
        : I18n.t("此帳號已啟用 MFA，請輸入驗證碼。");
    loginForm.elements.username.value = pendingMfaUser;
    loginForm.elements.mfaCode.focus();
    return;
  }
  window.location.href = safeDestination(session);
});

document.querySelectorAll("[data-demo-user]").forEach((button) => {
  button.addEventListener("click", () => {
    loginForm.elements.username.value = button.dataset.demoUser;
    loginForm.elements.password.value = "demo123";
    loginForm.elements.mfaCode.value = "";
    mfaField.classList.add("hidden-for-role");
    loginError.textContent = "";
  });
});

document.addEventListener("languagechange", () => {
  const currentMessage = loginError.textContent.trim();
  if (!currentMessage) return;
  if (currentMessage === "帳號或密碼不正確。" || currentMessage === "Incorrect username or password.") {
    loginError.textContent = I18n.t("帳號或密碼不正確。");
  }
  if (
    currentMessage === "MFA 驗證碼不正確。" ||
    currentMessage === "Incorrect MFA code." ||
    currentMessage === "MFA 인증 코드가 올바르지 않습니다."
  ) {
    loginError.textContent = I18n.t("MFA 驗證碼不正確。");
  }
  if (
    currentMessage === "此帳號已啟用 MFA，請輸入驗證碼。" ||
    currentMessage === "MFA is enabled for this account. Enter the verification code." ||
    currentMessage === "이 계정은 MFA가 활성화되어 있습니다. 인증 코드를 입력하세요."
  ) {
    loginError.textContent = I18n.t("此帳號已啟用 MFA，請輸入驗證碼。");
  }
});
