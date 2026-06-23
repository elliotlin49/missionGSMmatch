const LANGUAGE_KEY = "missionMatchLanguage";

const translations = {
  en: {
    "事工配對平台": "Ministry Matching Platform",
    "平台管理後台": "Platform Admin",
    "登入驗證": "Sign-in Verification",
    "主要導覽": "Primary navigation",
    "後台導覽": "Admin navigation",
    "總覽": "Overview",
    "宣教士資料": "Missionary Profile",
    "工場查詢": "Field Search",
    "組織維護": "Organization",
    "匹配通知": "Match Alerts",
    "全站管理": "Site Management",
    "配對依據": "Matching Basis",
    "事工能力、語言、地區偏好、可出發時間與工場迫切度。":
      "Ministry skills, language, region preference, availability, and field urgency.",
    "平台原型": "Prototype",
    "宣教士與差傳組織的事工配對中心": "Ministry Matching Center for Missionaries and Sending Organizations",
    "宣教士": "Missionary",
    "差傳組織": "Sending Organization",
    "下一步建議": "Next Step",
    "更新你的事工能力，取得更精準的工場推薦。":
      "Update your ministry skills to receive more accurate field recommendations.",
    "系統目前已找到 3 個高匹配工場，其中 2 個需要教育訓練與門徒陪伴。":
      "The system has found 3 strong field matches, including 2 that need training and discipleship support.",
    "宣教工場視覺摘要": "Mission field visual summary",
    "工場分布示意圖": "Field distribution illustration",
    "工場": "Fields",
    "高匹配": "Strong Matches",
    "我的匹配摘要": "My Match Summary",
    "目前最適合聯絡的工場": "Best Fields to Contact Now",
    "通知中心": "Notification Center",
    "系統自動提醒": "Automated Alerts",
    "宣教士上傳資料": "Missionary Profile Upload",
    "更新主要可負擔的事工與差派條件": "Update Primary Ministries and Sending Conditions",
    "姓名": "Name",
    "所屬教會": "Home Church",
    "可出發時間": "Availability",
    "地區偏好": "Region Preference",
    "語言能力": "Language Skills",
    "主要可以負擔的事工": "Primary Ministry Capabilities",
    "服事經驗摘要": "Ministry Experience Summary",
    "儲存並重新配對": "Save and Rematch",
    "宣教工場資訊": "Mission Field Information",
    "查詢需求、匹配度與聯絡方式": "Search Needs, Match Scores, and Contacts",
    "地區": "Region",
    "需求事工": "Needed Ministry",
    "關鍵字": "Keyword",
    "全部": "All",
    "差傳組織維護": "Sending Organization Maintenance",
    "新增宣教工場與需求事工": "Add Mission Field and Ministry Needs",
    "工場名稱": "Field Name",
    "國家 / 城市": "Country / City",
    "迫切度": "Urgency",
    "非常迫切": "Very Urgent",
    "高": "High",
    "中": "Medium",
    "低": "Low",
    "基本資訊": "Basic Information",
    "聯絡方式": "Contact",
    "新增工場並通知合適宣教士": "Add Field and Notify Matching Missionaries",
    "自動配對通知": "Automated Match Alerts",
    "宣教士可查看後自行聯絡工場": "Missionaries Can Review and Contact Fields Directly",
    "自行聯絡": "Contact Directly",
    "聯絡工場": "Contact Field",
    "登入": "Sign In",
    "登出": "Sign Out",
    "權限入口": "Access Portal",
    "請先登入": "Please Sign In",
    "系統會依帳號角色導向公開平台或獨立管理後台。":
      "The system routes you to the public platform or admin portal based on your account role.",
    "帳號": "Username",
    "密碼": "Password",
    "MFA 驗證碼": "MFA Code",
    "測試帳號": "Demo Accounts",
    "宣教士 missionary": "Missionary missionary",
    "差傳組織 organization": "Organization organization",
    "超級管理者 admin": "Super Admin admin",
    "營運管理者 ops": "Operations Admin ops",
    "審核管理者 reviewer": "Review Admin reviewer",
    "工場管理者 fieldadmin": "Field Admin fieldadmin",
    "管理者帳號 MFA 測試碼：123456": "Admin MFA test code: 123456",
    "帳號或密碼不正確。": "Incorrect username or password.",
    "MFA 驗證碼不正確。": "Incorrect MFA code.",
    "此帳號已啟用 MFA，請輸入驗證碼。": "MFA is enabled for this account. Enter the verification code.",
    "獨立管理入口": "Separate Admin Entry",
    "返回公開網站": "Back to Public Site",
    "管理範圍": "Management Scope",
    "管理全站資料、系統角色、審核狀態與操作紀錄。":
      "Manage site data, system roles, approval status, and audit logs.",
    "此頁為獨立後台路徑，公開網站不顯示管理入口。正式部署時應加上登入、權限驗證與後端 API。":
      "This is a separate admin route. The public site does not show an admin entry. Production should add sign-in, authorization, and backend APIs.",
    "後台管理摘要": "Admin Summary",
    "平台管理後台": "Platform Admin",
    "多管理者角色與全站資料維護": "Multi-admin Roles and Sitewide Data Management",
    "目前權限": "Current Permission",
    "管理資料類型": "Management Data Type",
    "管理者": "Admins",
    "組織": "Organizations",
    "事工分類": "Ministry Categories",
    "操作紀錄": "Audit Log",
    "系統管理者": "System Admins",
    "差傳組織": "Sending Organizations",
    "待處理項目": "Pending Items",
    "角色": "Role",
    "狀態": "Status",
    "權限範圍": "Permission Scope",
    "操作": "Actions",
    "差派條件": "Sending Conditions",
    "主要事工": "Primary Ministries",
    "工場數": "Fields",
    "使用狀況": "Usage",
    "啟用": "Activate",
    "停用": "Deactivate",
    "通過": "Approve",
    "補件": "Request Info",
    "通過組織": "Approve Organization",
    "上架": "Publish",
    "草稿": "Draft",
    "鎖定名稱": "Lock Name",
    "標準分類": "Standard Category",
    "已通過": "Approved",
    "待審核": "Pending Review",
    "需補件": "Needs Info",
    "已上架": "Published",
    "已鎖定": "Locked",
    "超級管理者": "Super Admin",
    "平台營運管理者": "Platform Operations Admin",
    "資料審核管理者": "Data Review Admin",
    "工場資料管理者": "Field Data Admin",
    "可管理所有管理者、宣教士、組織、工場、分類與通知紀錄。":
      "Can manage all admins, missionaries, organizations, fields, categories, notifications, and audit logs.",
    "可維護宣教士、組織、工場與通知，不可調整管理者權限。":
      "Can maintain missionaries, organizations, fields, and notifications, but cannot change admin permissions.",
    "可審核宣教士與工場上架狀態，適合資料品質控管。":
      "Can review missionary and field publishing status; suited for data quality control.",
    "只能維護工場基本資料、需求事工與聯絡窗口。":
      "Can only maintain basic field data, needed ministries, and contact points.",
    "教育訓練": "Training",
    "門徒陪伴": "Discipleship",
    "醫療關懷": "Medical Care",
    "社區發展": "Community Development",
    "兒少事工": "Children and Youth",
    "媒體製作": "Media Production",
    "語言教學": "Language Teaching",
    "教會植堂": "Church Planting",
    "行政支援": "Administrative Support",
    "東南亞": "Southeast Asia",
    "東亞": "East Asia",
    "中東": "Middle East",
    "歐洲": "Europe",
    "不限": "No Preference",
    "3 個月內": "Within 3 months",
    "6 個月內": "Within 6 months",
    "一年內": "Within 1 year",
    "尚未確定": "Not Sure Yet",
    "華語, 英語, 印尼語": "Mandarin, English, Indonesian",
    "例：河口城市青年中心": "Example: River City Youth Center",
    "例：越南 胡志明市": "Example: Ho Chi Minh City, Vietnam",
    "例：教育訓練, 門徒陪伴, 社區關懷": "Example: Training, Discipleship, Community Care",
    "描述工場現況、團隊配置、期待宣教士承擔的角色。":
      "Describe field context, team structure, and expected missionary role.",
    "例：field-team@example.org": "Example: field-team@example.org",
    "輸入國家、城市或工場名稱": "Enter country, city, or field name",
    "測試碼：123456": "Test code: 123456",
  },
  ko: {
    "事工配對平台": "사역 매칭 플랫폼",
    "平台管理後台": "플랫폼 관리자",
    "登入驗證": "로그인 인증",
    "主要導覽": "주요 내비게이션",
    "後台導覽": "관리자 내비게이션",
    "總覽": "개요",
    "宣教士資料": "선교사 프로필",
    "工場查詢": "사역지 검색",
    "組織維護": "단체 관리",
    "匹配通知": "매칭 알림",
    "全站管理": "전체 관리",
    "配對依據": "매칭 기준",
    "事工能力、語言、地區偏好、可出發時間與工場迫切度。":
      "사역 역량, 언어, 지역 선호, 출발 가능 시기, 사역지 긴급도를 기준으로 합니다.",
    "平台原型": "프로토타입",
    "宣教士與差傳組織的事工配對中心": "선교사와 파송 단체를 위한 사역 매칭 센터",
    "宣教士": "선교사",
    "差傳組織": "파송 단체",
    "下一步建議": "다음 단계",
    "更新你的事工能力，取得更精準的工場推薦。": "사역 역량을 업데이트하여 더 정확한 사역지 추천을 받으세요.",
    "系統目前已找到 3 個高匹配工場，其中 2 個需要教育訓練與門徒陪伴。":
      "시스템이 높은 매칭 사역지 3곳을 찾았으며, 그중 2곳은 교육 훈련과 제자 양육이 필요합니다.",
    "宣教工場視覺摘要": "선교 사역지 시각 요약",
    "工場分布示意圖": "사역지 분포 예시",
    "工場": "사역지",
    "高匹配": "높은 매칭",
    "我的匹配摘要": "내 매칭 요약",
    "目前最適合聯絡的工場": "지금 연락하기 가장 적합한 사역지",
    "通知中心": "알림 센터",
    "系統自動提醒": "자동 알림",
    "宣教士上傳資料": "선교사 자료 등록",
    "更新主要可負擔的事工與差派條件": "주요 사역 역량과 파송 조건 업데이트",
    "姓名": "이름",
    "所屬教會": "소속 교회",
    "可出發時間": "출발 가능 시기",
    "地區偏好": "지역 선호",
    "語言能力": "언어 역량",
    "主要可以負擔的事工": "주요 감당 가능 사역",
    "服事經驗摘要": "사역 경험 요약",
    "儲存並重新配對": "저장 후 다시 매칭",
    "宣教工場資訊": "선교 사역지 정보",
    "查詢需求、匹配度與聯絡方式": "필요 사역, 매칭도, 연락처 검색",
    "地區": "지역",
    "需求事工": "필요 사역",
    "關鍵字": "키워드",
    "全部": "전체",
    "差傳組織維護": "파송 단체 관리",
    "新增宣教工場與需求事工": "선교 사역지와 필요 사역 추가",
    "工場名稱": "사역지 이름",
    "國家 / 城市": "국가 / 도시",
    "迫切度": "긴급도",
    "非常迫切": "매우 긴급",
    "高": "높음",
    "中": "보통",
    "低": "낮음",
    "基本資訊": "기본 정보",
    "聯絡方式": "연락처",
    "新增工場並通知合適宣教士": "사역지 추가 및 적합한 선교사에게 알림",
    "自動配對通知": "자동 매칭 알림",
    "宣教士可查看後自行聯絡工場": "선교사는 확인 후 사역지에 직접 연락할 수 있습니다",
    "自行聯絡": "직접 연락",
    "聯絡工場": "사역지 연락",
    "登入": "로그인",
    "登出": "로그아웃",
    "權限入口": "접근 포털",
    "請先登入": "먼저 로그인하세요",
    "系統會依帳號角色導向公開平台或獨立管理後台。":
      "계정 역할에 따라 공개 플랫폼 또는 별도 관리자 페이지로 이동합니다.",
    "帳號": "계정",
    "密碼": "비밀번호",
    "MFA 驗證碼": "MFA 인증 코드",
    "測試帳號": "테스트 계정",
    "宣教士 missionary": "선교사 missionary",
    "差傳組織 organization": "파송 단체 organization",
    "超級管理者 admin": "슈퍼 관리자 admin",
    "營運管理者 ops": "운영 관리자 ops",
    "審核管理者 reviewer": "심사 관리자 reviewer",
    "工場管理者 fieldadmin": "사역지 관리자 fieldadmin",
    "管理者帳號 MFA 測試碼：123456": "관리자 계정 MFA 테스트 코드: 123456",
    "帳號或密碼不正確。": "계정 또는 비밀번호가 올바르지 않습니다.",
    "MFA 驗證碼不正確。": "MFA 인증 코드가 올바르지 않습니다.",
    "此帳號已啟用 MFA，請輸入驗證碼。": "이 계정은 MFA가 활성화되어 있습니다. 인증 코드를 입력하세요.",
    "獨立管理入口": "별도 관리자 입구",
    "返回公開網站": "공개 사이트로 돌아가기",
    "管理範圍": "관리 범위",
    "管理全站資料、系統角色、審核狀態與操作紀錄。": "전체 데이터, 시스템 역할, 심사 상태, 작업 기록을 관리합니다.",
    "此頁為獨立後台路徑，公開網站不顯示管理入口。正式部署時應加上登入、權限驗證與後端 API。":
      "이 페이지는 별도 관리자 경로입니다. 공개 사이트에는 관리자 입구가 표시되지 않습니다. 실제 배포 시 로그인, 권한 검증, 백엔드 API가 필요합니다.",
    "後台管理摘要": "관리자 요약",
    "多管理者角色與全站資料維護": "다중 관리자 역할 및 전체 데이터 관리",
    "目前權限": "현재 권한",
    "管理資料類型": "관리 데이터 유형",
    "管理者": "관리자",
    "組織": "단체",
    "事工分類": "사역 분류",
    "操作紀錄": "작업 기록",
    "系統管理者": "시스템 관리자",
    "差傳組織": "파송 단체",
    "待處理項目": "대기 항목",
    "角色": "역할",
    "狀態": "상태",
    "權限範圍": "권한 범위",
    "操作": "작업",
    "差派條件": "파송 조건",
    "主要事工": "주요 사역",
    "工場數": "사역지 수",
    "使用狀況": "사용 현황",
    "啟用": "활성화",
    "停用": "비활성화",
    "通過": "승인",
    "補件": "자료 요청",
    "通過組織": "단체 승인",
    "上架": "게시",
    "草稿": "초안",
    "鎖定名稱": "이름 잠금",
    "標準分類": "표준 분류",
    "已通過": "승인됨",
    "待審核": "심사 대기",
    "需補件": "자료 필요",
    "已上架": "게시됨",
    "已鎖定": "잠김",
    "超級管理者": "슈퍼 관리자",
    "平台營運管理者": "플랫폼 운영 관리자",
    "資料審核管理者": "자료 심사 관리자",
    "工場資料管理者": "사역지 자료 관리자",
    "可管理所有管理者、宣教士、組織、工場、分類與通知紀錄。":
      "모든 관리자, 선교사, 단체, 사역지, 분류, 알림 및 감사 기록을 관리할 수 있습니다.",
    "可維護宣教士、組織、工場與通知，不可調整管理者權限。":
      "선교사, 단체, 사역지 및 알림을 관리할 수 있지만 관리자 권한은 변경할 수 없습니다.",
    "可審核宣教士與工場上架狀態，適合資料品質控管。":
      "선교사와 사역지 게시 상태를 심사할 수 있어 자료 품질 관리에 적합합니다.",
    "只能維護工場基本資料、需求事工與聯絡窗口。": "사역지 기본 정보, 필요 사역, 연락 창구만 관리할 수 있습니다.",
    "教育訓練": "교육 훈련",
    "門徒陪伴": "제자 양육",
    "醫療關懷": "의료 돌봄",
    "社區發展": "지역사회 개발",
    "兒少事工": "아동·청소년 사역",
    "媒體製作": "미디어 제작",
    "語言教學": "언어 교육",
    "教會植堂": "교회 개척",
    "行政支援": "행정 지원",
    "東南亞": "동남아시아",
    "東亞": "동아시아",
    "中東": "중동",
    "歐洲": "유럽",
    "不限": "제한 없음",
    "3 個月內": "3개월 이내",
    "6 個月內": "6개월 이내",
    "一年內": "1년 이내",
    "尚未確定": "아직 미정",
    "華語, 英語, 印尼語": "중국어, 영어, 인도네시아어",
    "例：河口城市青年中心": "예: 리버시티 청소년 센터",
    "例：越南 胡志明市": "예: 베트남 호치민시",
    "例：教育訓練, 門徒陪伴, 社區關懷": "예: 교육 훈련, 제자 양육, 지역 돌봄",
    "描述工場現況、團隊配置、期待宣教士承擔的角色。":
      "사역지 현황, 팀 구성, 선교사에게 기대하는 역할을 설명하세요.",
    "例：field-team@example.org": "예: field-team@example.org",
    "輸入國家、城市或工場名稱": "국가, 도시 또는 사역지 이름 입력",
    "測試碼：123456": "테스트 코드: 123456",
  },
};

function readLanguageCookie() {
  const item = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${LANGUAGE_KEY}=`));
  return item ? decodeURIComponent(item.split("=").slice(1).join("=")) : null;
}

function storageWorks() {
  return typeof window.localStorage !== "undefined";
}

function getLanguage() {
  return (storageWorks() && localStorage.getItem(LANGUAGE_KEY)) || readLanguageCookie() || "zh";
}

function setLanguage(language) {
  if (storageWorks()) localStorage.setItem(LANGUAGE_KEY, language);
  document.cookie = `${LANGUAGE_KEY}=${encodeURIComponent(language)}; path=/; max-age=31536000; SameSite=Lax`;
}

function translateText(text, language) {
  if (language === "zh") return text;
  return translations[language]?.[text] || text;
}

function translateNodeText(root, language) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const trimmed = node.nodeValue.trim();
    if (!trimmed) return;
    if (!node.parentElement.dataset.i18nSource) {
      node.parentElement.dataset.i18nSource = trimmed;
    }
    const source = node.parentElement.dataset.i18nSource;
    node.nodeValue = node.nodeValue.replace(trimmed, translateText(source, language));
  });
}

function translateAttributes(root, language) {
  root.querySelectorAll("[placeholder], [aria-label], title").forEach((element) => {
    ["placeholder", "aria-label", "title"].forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return;
      const sourceKey = `i18n${attribute.replace("-", "")}Source`;
      if (!element.dataset[sourceKey]) {
        element.dataset[sourceKey] = element.getAttribute(attribute);
      }
      element.setAttribute(attribute, translateText(element.dataset[sourceKey], language));
    });
  });
}

function renderLanguageSwitches(language) {
  document.querySelectorAll("[data-language-switch]").forEach((target) => {
    target.innerHTML = `
      <label class="language-switch">
        <span>${language === "zh" ? "語言" : language === "ko" ? "언어" : "Language"}</span>
        <select aria-label="${language === "zh" ? "語言切換" : language === "ko" ? "언어 전환" : "Language switch"}">
          <option value="zh"${language === "zh" ? " selected" : ""}>中文</option>
          <option value="en"${language === "en" ? " selected" : ""}>English</option>
          <option value="ko"${language === "ko" ? " selected" : ""}>한국어</option>
        </select>
      </label>
    `;
    target.querySelector("select").addEventListener("change", (event) => {
      setLanguage(event.target.value);
      applyTranslations();
      document.dispatchEvent(new CustomEvent("languagechange", { detail: { language: event.target.value } }));
    });
  });
}

function applyTranslations(root = document.body) {
  const language = getLanguage();
  document.documentElement.lang = language === "en" ? "en" : language === "ko" ? "ko" : "zh-Hant";
  translateNodeText(root, language);
  translateAttributes(root, language);
  renderLanguageSwitches(language);
}

function t(text) {
  return translateText(text, getLanguage());
}

var I18n = {
  apply: applyTranslations,
  t,
  getLanguage,
};

document.addEventListener("DOMContentLoaded", () => applyTranslations());
