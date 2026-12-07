// ========================================
// 5주차: JavaScript 연결 및 알림 설정
// ========================================

console.log("JavaScript가 연결되었습니다.");

const panelTitle = "코디 추천 알림 설정";
let isSaved = false;

const saveMessage = document.querySelector("#saveMessage");
const saveButton = document.querySelector("#saveButton");

function makeSaveMessage(saved) {
  if (saved === true) {
    return "코디 추천 알림 설정이 완료되었습니다.";
  } else {
    return "코디 추천 알림을 설정해 주세요.";
  }
}

function saveSettings() {
  isSaved = true;

  saveMessage.textContent = makeSaveMessage(isSaved);
  saveMessage.classList.add("is-saved");

  saveButton.textContent = "설정 완료";
  saveButton.disabled = true;
}

saveButton.addEventListener("click", saveSettings);

// ========================================
// 6주차: click, input, change 이벤트
// ========================================

const themeButton = document.querySelector("#themeButton");
const userNameInput = document.querySelector("#userName");
const userNameCount = document.querySelector("#userNameCount");
const agreeCheck = document.querySelector("#agreeCheck");
const agreeMessage = document.querySelector("#agreeMessage");
const startButton = document.querySelector("#startButton");

// click: 테마 전환
function handleThemeClick() {
  const isDark = document.body.classList.toggle("dark");

  themeButton.textContent = isDark
    ? "밝은 테마로 바꾸기"
    : "어두운 테마로 바꾸기";
}

themeButton.addEventListener("click", handleThemeClick);

// input: 글자 수 표시
function handleUserNameInput() {
  const currentLength = userNameInput.value.length;
  userNameCount.textContent = currentLength + " / 10";
}

userNameInput.addEventListener("input", handleUserNameInput);

// change: 서비스 이용 안내 확인
function handleAgreeChange() {
  const agreed = agreeCheck.checked;

  startButton.disabled = !agreed;

  agreeMessage.textContent = agreed
    ? "확인이 완료되었습니다. 서비스를 시작할 수 있습니다."
    : "안내 확인 후 서비스를 시작할 수 있습니다.";

  agreeMessage.classList.toggle("is-ready", agreed);
}

agreeCheck.addEventListener("change", handleAgreeChange);

// ========================================
// 6주차: 주요 기능 탭 UI
// ========================================

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

function resetTabsAndPanels() {
  tabs.forEach(function (tab) {
    tab.classList.remove("is-active");
    tab.setAttribute("aria-selected", "false");
    tab.setAttribute("tabindex", "-1");
  });

  panels.forEach(function (panel) {
    panel.classList.remove("is-active");
    panel.hidden = true;
  });
}

function activateTab(clickedTab) {
  const targetSelector = clickedTab.dataset.target;
  const targetPanel = document.querySelector(targetSelector);

  if (!targetPanel) {
    return;
  }

  resetTabsAndPanels();

  clickedTab.classList.add("is-active");
  clickedTab.setAttribute("aria-selected", "true");
  clickedTab.setAttribute("tabindex", "0");

  targetPanel.classList.add("is-active");
  targetPanel.hidden = false;
}

function handleTabClick(event) {
  activateTab(event.currentTarget);
}

tabs.forEach(function (tab, index) {
  tab.addEventListener("click", handleTabClick);

  // 키보드 좌우 방향키로 탭 전환
  tab.addEventListener("keydown", function (event) {
    if (
      event.key !== "ArrowRight" &&
      event.key !== "ArrowLeft" &&
      event.key !== "Home" &&
      event.key !== "End"
    ) {
      return;
    }

    event.preventDefault();

    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    activateTab(tabs[nextIndex]);
    tabs[nextIndex].focus();
  });
});

// ========================================
// 7주차: 코디 추천 사용자 흐름
// ========================================

// 1. DOM 요소 선택
const outfitStart = document.querySelector("#outfitStart");
const outfitFlow = document.querySelector("#outfitFlow");
const outfitSteps = document.querySelectorAll(".outfit-step");
const outfitProgress = document.querySelector("#outfitProgress");

// 13주차: 초안 관리 UI
const draftNotice = document.querySelector("#draftNotice");
const draftStatus = document.querySelector("#draftStatus");
const draftDiscard = document.querySelector("#draftDiscard");

const situationInput = document.querySelector("#situation");
const emailInput = document.querySelector("#email");

const situationError = document.querySelector("#situationError");
const emailError = document.querySelector("#emailError");

const outfitWeather = document.querySelector("#outfitWeather");
const outfitStyle = document.querySelector("#outfitStyle");
const weatherHelp = document.querySelector("#weatherHelp");

const summarySituation = document.querySelector("#summarySituation");
const summaryEmail = document.querySelector("#summaryEmail");
const summaryWeather = document.querySelector("#summaryWeather");
const summaryStyle = document.querySelector("#summaryStyle");

const stepNames = ["정보 입력", "조건 선택", "내용 확인"];

// 2. 현재 단계 표시
function showOutfitStep(step) {
  outfitSteps.forEach(function (item) {
    item.hidden = Number(item.dataset.step) !== step;
  });

  outfitProgress.textContent =
    step <= 3 ? `${step} / 3 · ${stepNames[step - 1]}` : "코디 추천 신청 완료";

  const currentStep = document.querySelector(
    `.outfit-step[data-step="${step}"]`,
  );

  const heading = currentStep.querySelector("h3");

  if (heading) {
    heading.tabIndex = -1;

    requestAnimationFrame(function () {
      heading.focus({ preventScroll: true });
    });
  }
  // 13주차: 단계 이동 시 임시 저장
  if (step >= 1 && step <= 3 && typeof saveOutfitDraft === "function") {
    saveOutfitDraft();
  }
}

// 3. 시작: 기존 핵심 버튼과 6주차 시작 버튼 연결
function startOutfitFlow() {
  outfitFlow.hidden = false;

  // 완료 후 새 신청을 시작하는 경우 상태 초기화
  const completedStep = document.querySelector('.outfit-step[data-step="4"]');

  if (!completedStep.hidden) {
    resetOutfitFlow();
  }

  showOutfitStep(1);
  outfitStart.hidden = true;

  document.querySelector("#recommend").scrollIntoView({
    behavior: "smooth",
    block: "start",
  });

  situationInput.focus({ preventScroll: true });
}

outfitStart.addEventListener("click", startOutfitFlow);

// 6주차 이용 안내 동의 후 시작
startButton.addEventListener("click", function () {
  if (!agreeCheck.checked) {
    return;
  }

  startOutfitFlow();
});

// ========================================
// 9주차: 입력 검증 및 상태 관리
// ========================================

const situationField = document.querySelector("#situationField");
const situationHelp = document.querySelector("#situationHelp");
const situationCount = document.querySelector("#situationCount");
const emailField = document.querySelector("#emailField");

// 오류 표시
function showInputError(input, field, errorElement, message) {
  input.setAttribute("aria-invalid", "true");
  input.classList.add("has-error");

  field.classList.add("has-error");
  field.classList.remove("is-valid");

  errorElement.textContent = message;
  return false;
}

// 오류 해제
function clearInputError(input, field, errorElement) {
  input.removeAttribute("aria-invalid");
  input.classList.remove("has-error");
  field.classList.remove("has-error");

  errorElement.textContent = "";
}

// 기존 초기화 함수와 호환
function setFieldError(input, errorElement, message) {
  const field = input.closest(".flow-field");

  if (message) {
    showInputError(input, field, errorElement, message);
  } else {
    clearInputError(input, field, errorElement);
  }
}

// 이메일 형식 검사
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// 상황 입력 상태
function updateSituationExperience() {
  const length = situationInput.value.length;
  const enough = situationInput.value.trim().length >= 2;
  const invalid = situationInput.getAttribute("aria-invalid") === "true";

  situationCount.textContent = `${length} / 50자`;

  situationField.classList.toggle("is-valid", enough && !invalid);

  if (!invalid) {
    situationHelp.textContent = enough
      ? "입력 조건을 충족했습니다."
      : "외출 상황을 2자 이상 입력해 주세요.";
  }
}

// 상황 검증
function validateSituation() {
  const value = situationInput.value.trim();

  if (!value) {
    situationHelp.textContent = "외출 상황을 2자 이상 입력해 주세요.";

    return showInputError(
      situationInput,
      situationField,
      situationError,
      "오늘의 상황을 입력해 주세요.",
    );
  }

  if (value.length < 2) {
    situationHelp.textContent = "외출 상황을 2자 이상 입력해 주세요.";

    return showInputError(
      situationInput,
      situationField,
      situationError,
      "오늘의 상황을 2자 이상 입력해 주세요.",
    );
  }

  clearInputError(situationInput, situationField, situationError);
  updateSituationExperience();

  return true;
}

// 이메일 검증
function validateEmail() {
  const value = emailInput.value.trim();

  if (!value) {
    return showInputError(
      emailInput,
      emailField,
      emailError,
      "이메일 주소를 입력해 주세요.",
    );
  }

  if (!isValidEmail(value)) {
    return showInputError(
      emailInput,
      emailField,
      emailError,
      "올바른 이메일 형식으로 입력해 주세요.",
    );
  }

  clearInputError(emailInput, emailField, emailError);
  emailField.classList.add("is-valid");

  return true;
}

// 전체 입력 검증
function validateOutfitInformation() {
  const situationValid = validateSituation();
  const emailValid = validateEmail();

  if (!situationValid) {
    situationInput.focus();
  } else if (!emailValid) {
    emailInput.focus();
  }

  return situationValid && emailValid;
}

// 상황 입력 변경
situationInput.addEventListener("input", function () {
  if (situationInput.getAttribute("aria-invalid") === "true") {
    validateSituation();
  }

  updateSituationExperience();
});

// 이메일 입력 변경
emailInput.addEventListener("input", function () {
  if (emailInput.getAttribute("aria-invalid") === "true") {
    validateEmail();
  } else {
    emailField.classList.toggle(
      "is-valid",
      isValidEmail(emailInput.value.trim()),
    );
  }
});

updateSituationExperience();

// 7. 1단계 → 2단계
document.querySelector("#outfitNext1").addEventListener("click", function () {
  if (!validateOutfitInformation()) {
    return;
  }

  showOutfitStep(2);
  outfitWeather.focus();
});

// 8. 날씨 선택에 따른 추가 안내
function handleWeatherChange() {
  const weather = outfitWeather.value;

  if (weather === "비") {
    weatherHelp.textContent =
      "비가 오는 날에는 방수 기능이 있는 겉옷과 신발을 고려해 보세요.";
  } else if (weather === "눈") {
    weatherHelp.textContent =
      "눈이 오는 날에는 보온성과 미끄럼 방지 기능을 고려해 보세요.";
  } else {
    weatherHelp.textContent =
      "선택한 날씨와 선호 스타일을 기준으로 신청 내용을 확인합니다.";
  }
}

outfitWeather.addEventListener("change", handleWeatherChange);

// 9. 2단계 → 1단계: 입력값 유지
document.querySelector("#outfitBack2").addEventListener("click", function () {
  showOutfitStep(1);
  situationInput.focus();
});

// 10. 2단계 → 3단계: 입력 및 선택값 반영
document.querySelector("#outfitNext2").addEventListener("click", function () {
  if (!validateRequest()) {
    outfitRequest.focus();
    return;
  }

  summarySituation.textContent = situationInput.value.trim();
  summaryEmail.textContent = emailInput.value.trim();
  summaryWeather.textContent = outfitWeather.value;
  summaryStyle.textContent = outfitStyle.value;

  summaryRequest.textContent = requestOption.checked
    ? outfitRequest.value.trim()
    : "없음";

  showOutfitStep(3);
});

// 11. 3단계 → 2단계: 선택값 유지
document.querySelector("#outfitBack3").addEventListener("click", function () {
  showOutfitStep(2);
  outfitWeather.focus();
});
// ========================================
// 9주차: 제출 상태 및 실패 처리
// ========================================

const outfitForm = document.querySelector("#outfitFlow");
const outfitCompleteButton = document.querySelector("#outfitComplete");
const submitStatus = document.querySelector("#submitStatus");

// 실습용 실패 조건: 주소에 ?save-error=1 추가
const forceSubmitFailure = new URLSearchParams(window.location.search).has(
  "save-error",
);

let isSubmitting = false;

function setSubmitState(loading, message) {
  isSubmitting = loading;

  outfitForm.setAttribute("aria-busy", String(loading));

  outfitCompleteButton.disabled = loading;
  draftDiscard.disabled = loading;

  outfitCompleteButton.textContent = loading
    ? "신청 처리 중..."
    : "코디 추천 신청 완료";

  submitStatus.textContent = message;
}

function wait(milliseconds) {
  return new Promise(function (resolve) {
    window.setTimeout(resolve, milliseconds);
  });
}

// 실습용 비동기 신청 처리
async function submitOutfitApplication() {
  await wait(600);

  if (forceSubmitFailure) {
    throw new Error("실습용 신청 실패");
  }

  // 실제 서버 전송 없이 성공 상태를 반환
  return true;
}

// 최종 제출
outfitForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  if (isSubmitting) {
    return;
  }

  const currentStep = document.querySelector(".outfit-step:not([hidden])");

  if (!currentStep || currentStep.dataset.step !== "3") {
    return;
  }

  // 최종 제출 시 입력값 전체 재검증
  if (!validateOutfitInformation()) {
    showOutfitStep(1);

    requestAnimationFrame(function () {
      outfitForm.querySelector('[aria-invalid="true"]')?.focus();
    });

    return;
  }

  if (!validateRequest()) {
    showOutfitStep(2);

    requestAnimationFrame(function () {
      outfitRequest.focus();
    });

    return;
  }

  setSubmitState(true, "코디 추천 신청을 처리하고 있습니다.");

  try {
    await submitOutfitApplication();

    clearOutfitDraft();
    setSubmitState(false, "코디 추천 신청이 완료되었습니다.");

    showOutfitStep(4);
  } catch (error) {
    setSubmitState(
      false,
      "신청을 완료하지 못했습니다. 입력한 내용은 유지됩니다. 다시 시도해 주세요.",
    );
  }
});

// 13. 다시 시작: 입력·오류·선택·진행 상태 초기화
function resetOutfitFlow() {
  situationInput.value = "";
  emailInput.value = "";

  outfitWeather.value = "맑음";
  outfitStyle.value = "캐주얼";

  weatherHelp.textContent = "오늘의 날씨에 맞는 옷차림을 선택해 보세요.";

  summarySituation.textContent = "";
  summaryEmail.textContent = "";
  summaryWeather.textContent = "";
  summaryStyle.textContent = "";

  showOutfitStep(1);

  // 9주차 추가 요청사항 초기화
  requestOption.checked = false;
  outfitRequest.value = "";

  clearInputError(outfitRequest, requestOptions, requestError);

  requestOptions.classList.remove("is-valid");

  syncRequestFields();
  updateRequestExperience();

  // 상황·이메일 입력 상태 초기화
  clearInputError(situationInput, situationField, situationError);

  clearInputError(emailInput, emailField, emailError);

  situationField.classList.remove("is-valid");
  emailField.classList.remove("is-valid");

  updateSituationExperience();

  summaryRequest.textContent = "없음";

  // 제출 상태 초기화
  setSubmitState(false, "");

  // 중간고사 추천 결과 초기화
  recommendationIndex = 0;
  previousRecommendationKey = "";
  clearRecommendationResult();

  // 13주차: 기존 작성 초안 삭제
  clearOutfitDraft();
}

// ========================================
// 중간고사: 개인 맞춤 코디 추천 기능
// ========================================

// DOM 요소 선택
const generateOutfitButton = document.querySelector("#generateOutfit");

const regenerateOutfitButton = document.querySelector("#regenerateOutfit");

const outfitResult = document.querySelector("#outfitResult");

const outfitNoResult = document.querySelector("#outfitNoResult");

const outfitResultTitle = document.querySelector("#outfitResultTitle");

const resultTop = document.querySelector("#resultTop");

const resultBottom = document.querySelector("#resultBottom");

const resultOuter = document.querySelector("#resultOuter");

const resultReason = document.querySelector("#resultReason");

const noResultMessage = document.querySelector("#noResultMessage");

const editOutfitConditions = document.querySelector("#editOutfitConditions");

// 지원하는 상황별 코디 데이터
const outfitRecommendations = {
  출근: {
    캐주얼: [
      { top: "니트", bottom: "슬랙스" },
      { top: "셔츠", bottom: "면바지" },
    ],
    포멀: [
      { top: "블라우스 또는 셔츠", bottom: "정장 슬랙스" },
      { top: "단정한 셔츠", bottom: "테일러드 팬츠" },
    ],
    스포티: [
      { top: "깔끔한 맨투맨", bottom: "조거 팬츠" },
      { top: "베이직 티셔츠", bottom: "활동성 좋은 팬츠" },
    ],
  },

  데이트: {
    캐주얼: [
      { top: "가디건", bottom: "데님 팬츠" },
      { top: "니트", bottom: "와이드 팬츠" },
    ],
    포멀: [
      { top: "셔츠", bottom: "슬랙스" },
      { top: "블라우스", bottom: "테일러드 팬츠" },
    ],
    스포티: [
      { top: "스웨트셔츠", bottom: "조거 팬츠" },
      { top: "후드 티셔츠", bottom: "데님 팬츠" },
    ],
  },

  여행: {
    캐주얼: [
      { top: "편안한 티셔츠", bottom: "데님 팬츠" },
      { top: "맨투맨", bottom: "면바지" },
    ],
    포멀: [
      { top: "린넨 셔츠", bottom: "슬랙스" },
      { top: "단정한 니트", bottom: "와이드 팬츠" },
    ],
    스포티: [
      { top: "기능성 티셔츠", bottom: "조거 팬츠" },
      { top: "스포츠 맨투맨", bottom: "트레이닝 팬츠" },
    ],
  },

  학교: {
    캐주얼: [
      { top: "맨투맨", bottom: "데님 팬츠" },
      { top: "후드 티셔츠", bottom: "면바지" },
    ],
    포멀: [
      { top: "셔츠", bottom: "슬랙스" },
      { top: "가디건", bottom: "테일러드 팬츠" },
    ],
    스포티: [
      { top: "후드 티셔츠", bottom: "조거 팬츠" },
      { top: "스포츠 티셔츠", bottom: "트레이닝 팬츠" },
    ],
  },
};

// 날씨별 겉옷 및 추천 이유
const weatherRecommendations = {
  맑음: {
    outer: "가벼운 가디건 또는 필요에 따라 생략",
    reason: "맑은 날에는 활동하기 편한 옷차림을 추천합니다.",
  },
  흐림: {
    outer: "가벼운 재킷",
    reason: "흐린 날에는 겉옷을 준비하면 좋습니다.",
  },
  비: {
    outer: "방수 재킷",
    reason: "비가 오는 날에는 방수 겉옷과 미끄럽지 않은 신발을 추천합니다.",
  },
  눈: {
    outer: "방한 패딩",
    reason: "눈이 오는 날에는 보온성과 미끄럼 방지를 고려하세요.",
  },
};

// 동일 조건에서 다른 코디를 순서대로 추천하기 위한 상태
let recommendationIndex = 0;
let previousRecommendationKey = "";

// 입력한 상황을 지원하는 상황으로 분류
function findOutfitSituation(value) {
  const normalized = value.trim().replace(/\s+/g, "");

  const supportedSituations = ["출근", "데이트", "여행", "학교"];

  return (
    supportedSituations.find(function (situation) {
      return normalized.includes(situation);
    }) || null
  );
}

// 추천 결과와 오류 상태 숨기기
function clearRecommendationResult() {
  outfitResult.hidden = true;
  outfitNoResult.hidden = true;

  outfitResultTitle.textContent = "";
  resultTop.textContent = "";
  resultBottom.textContent = "";
  resultOuter.textContent = "";
  resultReason.textContent = "";
  noResultMessage.textContent = "";

  generateOutfitButton.hidden = false;
}

// 추천 코디 생성
function generateOutfitRecommendation() {
  const situation = findOutfitSituation(situationInput.value);
  const weather = outfitWeather.value;
  const style = outfitStyle.value;

  clearRecommendationResult();

  // 지원하지 않는 상황: 결과 없음 처리
  if (!situation) {
    outfitNoResult.hidden = false;

    noResultMessage.textContent =
      "현재는 출근, 데이트, 여행, 학교 상황을 지원합니다. " +
      "상황을 수정한 후 다시 추천받아 주세요.";

    generateOutfitButton.hidden = true;
    editOutfitConditions.focus();
    return;
  }

  const candidates = outfitRecommendations[situation][style];
  const weatherInfo = weatherRecommendations[weather];

  // 추천 데이터가 없는 경우
  if (!candidates || !weatherInfo || candidates.length === 0) {
    outfitNoResult.hidden = false;

    noResultMessage.textContent =
      "선택한 조건에 맞는 추천 정보가 없습니다. " +
      "조건을 수정한 후 다시 시도해 주세요.";

    generateOutfitButton.hidden = true;
    editOutfitConditions.focus();
    return;
  }

  const recommendationKey = situation + "|" + weather + "|" + style;

  // 조건이 달라지면 첫 번째 추천부터 시작
  if (previousRecommendationKey !== recommendationKey) {
    recommendationIndex = 0;
    previousRecommendationKey = recommendationKey;
  }

  const selected = candidates[recommendationIndex % candidates.length];

  recommendationIndex += 1;

  outfitResultTitle.textContent = situation + "을(를) 위한 " + style + " 코디";

  resultTop.textContent = selected.top;
  resultBottom.textContent = selected.bottom;
  resultOuter.textContent = weatherInfo.outer;

  resultReason.textContent =
    weatherInfo.reason +
    " " +
    situation +
    " 상황에 맞는 " +
    style +
    " 스타일을 기준으로 추천했습니다.";

  outfitResult.hidden = false;
  generateOutfitButton.hidden = true;

  regenerateOutfitButton.focus();
}

// 최초 추천 생성
generateOutfitButton.addEventListener("click", generateOutfitRecommendation);

// 다른 코디 추천
regenerateOutfitButton.addEventListener("click", generateOutfitRecommendation);

// 결과 없음 → 상황 입력 단계로 이동
editOutfitConditions.addEventListener("click", function () {
  clearRecommendationResult();
  showOutfitStep(1);
  situationInput.focus();
});

// 다시 시작: 모든 입력값 및 추천 상태 초기화
document.querySelector("#outfitRestart").addEventListener("click", function () {
  resetOutfitFlow();
  situationInput.focus();
});

// ========================================
// 9주차: 추가 요청사항 조건부 입력
// ========================================

const requestOption = document.querySelector("#requestOption");
const requestOptions = document.querySelector("#requestOptions");
const outfitRequest = document.querySelector("#outfitRequest");

const requestHelp = document.querySelector("#requestHelp");
const requestCount = document.querySelector("#requestCount");
const requestError = document.querySelector("#requestError");

const summaryRequest = document.querySelector("#summaryRequest");

// 체크박스 상태와 입력 활성화 상태를 함께 변경
function syncRequestFields() {
  const open = requestOption.checked;

  // 체크 여부에 따라 추가 요청사항 영역 표시/숨김
  requestOptions.hidden = !open;

  // 숨겨진 입력 요소 비활성화, 표시 시 활성화
  outfitRequest.disabled = !open;

  requestOption.setAttribute("aria-expanded", String(open));

  if (!open) {
    clearInputError(outfitRequest, requestOptions, requestError);
    requestOptions.classList.remove("is-valid");
  }

  updateRequestExperience();

  // 브라우저 콘솔에서 상태 확인
  console.log("체크 여부:", requestOption.checked);
  console.log("영역 숨김:", requestOptions.hidden);
  console.log("입력 비활성화:", outfitRequest.disabled);
}

requestOption.addEventListener("change", syncRequestFields);

// 요청사항 글자 수 및 상태
function updateRequestExperience() {
  const length = outfitRequest.value.length;
  const enough = outfitRequest.value.trim().length >= 2;

  requestCount.textContent = `${length} / 100자`;

  const invalid = outfitRequest.getAttribute("aria-invalid") === "true";

  requestOptions.classList.toggle(
    "is-valid",
    requestOption.checked && enough && !invalid,
  );

  if (!invalid) {
    requestHelp.textContent = enough
      ? "입력 조건을 충족했습니다."
      : "2~100자로 입력해 주세요.";
  }
}

// 요청사항 검증
function validateRequest() {
  if (!requestOption.checked) {
    return true;
  }

  const value = outfitRequest.value.trim();

  if (value === "") {
    return showInputError(
      outfitRequest,
      requestOptions,
      requestError,
      "추가 요청사항을 입력하거나 체크를 해제해 주세요.",
    );
  }

  if (value.length < 2) {
    return showInputError(
      outfitRequest,
      requestOptions,
      requestError,
      "추가 요청사항을 2자 이상 입력해 주세요.",
    );
  }

  clearInputError(outfitRequest, requestOptions, requestError);

  updateRequestExperience();
  return true;
}

outfitRequest.addEventListener("input", function () {
  if (outfitRequest.getAttribute("aria-invalid") === "true") {
    validateRequest();
  }

  updateRequestExperience();
});

syncRequestFields();
updateRequestExperience();

// ========================================
// 9주차: Enter 키 입력 처리
// ========================================

// 1단계에서 Enter 입력 시 다음 단계 버튼과 동일하게 처리
[situationInput, emailInput].forEach(function (input) {
  input.addEventListener("keydown", function (event) {
    if (event.key !== "Enter" || event.isComposing) {
      return;
    }

    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    document.querySelector("#outfitNext1").click();
  });
});
const navLinks = document.querySelectorAll(".site-nav a");

function updateCurrentNav() {
  const currentHash = window.location.hash;

  navLinks.forEach((link) => {
    const isCurrent = currentHash
      ? link.getAttribute("href") === currentHash
      : link === navLinks[0];

    link.classList.toggle("is-current", isCurrent);

    if (isCurrent) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
    const currentLink = document.querySelector(
      '.site-nav a[aria-current="location"]',
    );

    const pageName = currentLink ? currentLink.textContent.trim() : "홈";

    document.title = `${pageName} | 오늘 뭐 입지?`;
  });
}

window.addEventListener("hashchange", updateCurrentNav);
updateCurrentNav();

// ========================================
// 10주차: 모바일 메뉴 열기·닫기
// ========================================

const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");

    menuToggle.textContent = isOpen ? "메뉴 닫기" : "메뉴 열기";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // 11주차: Esc 키로 모바일 메뉴 닫기
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !mainNav.classList.contains("is-open")) {
      return;
    }

    menuToggle.textContent = "메뉴 열기";
    menuToggle.setAttribute("aria-expanded", "false");

    // 메뉴를 열었던 버튼으로 초점 복귀
    menuToggle.focus();
  });

  // 메뉴 선택 시 자동 닫기
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.textContent = "메뉴 열기";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ========================================
// 10주차: 코디 저장 목록 및 필터
// ========================================

// DOM 요소
const archiveList = document.querySelector("#archiveList");
const archiveEmpty = document.querySelector("#archiveEmpty");
const archiveEmptyTitle = document.querySelector("#archiveEmptyTitle");
const archiveEmptyDescription = document.querySelector(
  "#archiveEmptyDescription",
);
const archiveEmptyAction = document.querySelector("#archiveEmptyAction");
const archiveCount = document.querySelector("#archiveCount");
const archiveStatus = document.querySelector("#archiveStatus");

const filterButtons = document.querySelectorAll(".filter-button");
const saveOutfitButton = document.querySelector("#saveOutfit");
const saveOutfitStatus = document.querySelector("#saveOutfitStatus");

// 저장 데이터
const OUTFIT_ARCHIVE_KEY = "today-outfit-archive-v1";
let outfitArchive = [];
let currentFilter = "all";

// 기존 저장 기록 불러오기
try {
  const stored = JSON.parse(localStorage.getItem(OUTFIT_ARCHIVE_KEY) || "[]");

  if (Array.isArray(stored)) {
    outfitArchive = stored.filter(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.title === "string" &&
        typeof item.cancelled === "boolean",
    );
  }
} catch (error) {
  archiveStatus.textContent = "저장 기록을 불러오지 못했습니다.";
}

// 저장 기록 유지
function persistOutfitArchive() {
  try {
    localStorage.setItem(OUTFIT_ARCHIVE_KEY, JSON.stringify(outfitArchive));
    return true;
  } catch (error) {
    archiveStatus.textContent = "저장 공간 오류가 발생했습니다.";
    return false;
  }
}

// 선택된 필터에 맞는 목록 조회
function getVisibleOutfits() {
  return outfitArchive.filter((item) => {
    if (currentFilter === "all") return true;
    if (currentFilter === "cancelled") return item.cancelled;
    return !item.cancelled;
  });
}

// DOM 생성 유틸리티
function createArchiveText(tag, value, className = "") {
  const element = document.createElement(tag);

  element.textContent = value;

  if (className) {
    element.className = className;
  }

  return element;
}

// ========================================
// 12주차: 코디 카드 컴포넌트 생성
// ========================================

function createOutfitCard(item) {
  const card = document.createElement("li");

  // 코디 저장 상태에 따른 스타일
  card.className = item.cancelled
    ? "archive-card is-cancelled"
    : "archive-card";

  // 카드 상단: 상태 및 저장 시각
  const top = document.createElement("div");
  top.className = "archive-card-top";

  const state = createArchiveText(
    "span",
    item.cancelled ? "취소됨" : "저장됨",
    "archive-state",
  );

  const savedAt = createArchiveText("span", item.savedAt, "archive-date");

  top.append(state, savedAt);

  // 코디 정보
  const title = createArchiveText("h3", item.title);

  const topClothes = createArchiveText("p", `상의: ${item.top}`);

  const bottomClothes = createArchiveText("p", `하의: ${item.bottom}`);

  const outer = createArchiveText("p", `겉옷: ${item.outer}`);

  const reason = createArchiveText("p", item.reason, "archive-reason");

  // 저장 취소 및 복구 버튼
  const action = document.createElement("button");
  action.type = "button";
  action.className = "secondary-button";
  action.dataset.id = item.id;

  action.textContent = item.cancelled ? "저장 복구하기" : "저장 취소하기";

  // 카드 조립
  card.append(top, title, topClothes, bottomClothes, outer, reason, action);

  return card;
}

// 코디 기록 렌더링
function renderOutfitArchive() {
  const visible = getVisibleOutfits();

  archiveList.replaceChildren();

  archiveList.hidden = visible.length === 0;
  archiveEmpty.hidden = visible.length !== 0;
  archiveCount.textContent = `표시 중인 코디 ${visible.length}개`;

  if (visible.length === 0) {
    const filtered = currentFilter !== "all";

    archiveEmptyTitle.textContent = filtered
      ? "선택한 상태의 코디가 없습니다."
      : "아직 저장한 코디가 없습니다.";

    archiveEmptyDescription.textContent = filtered
      ? "다른 상태를 선택해 보세요."
      : "코디 추천을 받은 뒤 저장해 보세요.";

    archiveEmptyAction.hidden = false;

    archiveEmptyAction.textContent = filtered
      ? "전체 보기"
      : "코디 추천받으러 가기";

    archiveEmptyAction.href = filtered ? "#archive" : "#recommend";
    return;
  }

  visible.forEach((item) => {
    archiveList.append(createOutfitCard(item));
  });
}

// 필터 버튼 클릭
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const active = item === button;

      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    renderOutfitArchive();

    const count = getVisibleOutfits().length;
    const filterName = button.textContent.trim();

    archiveStatus.textContent =
      count > 0
        ? `${filterName} 코디 ${count}개가 표시됩니다.`
        : `${filterName} 코디가 없습니다. 다른 조건을 선택해 보세요.`;
  });
});

// 11주차: 빈 필터 결과에서 전체 목록으로 복귀
archiveEmptyAction.addEventListener("click", (event) => {
  if (currentFilter === "all") {
    return;
  }

  event.preventDefault();

  const allButton = document.querySelector('.filter-button[data-filter="all"]');

  if (!allButton) return;

  allButton.click();
  allButton.focus();
});

// 추천 결과 저장
saveOutfitButton.addEventListener("click", () => {
  if (outfitResult.hidden) return;

  const item = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    title: outfitResultTitle.textContent,
    top: resultTop.textContent,
    bottom: resultBottom.textContent,
    outer: resultOuter.textContent,
    reason: resultReason.textContent,
    savedAt: new Date().toLocaleString("ko-KR"),
    cancelled: false,
  };

  outfitArchive.unshift(item);

  if (!persistOutfitArchive()) {
    outfitArchive.shift();
    saveOutfitStatus.textContent = "코디를 저장하지 못했습니다.";
    return;
  }

  saveOutfitStatus.textContent = "코디가 저장되었습니다.";
  archiveStatus.textContent = "코디가 저장되었습니다.";

  // 저장 성공 후 '저장됨' 필터 자동 선택
  currentFilter = "active";

  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === "active";

    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  renderOutfitArchive();

  // =============기말 개선: 저장 완료 후 코디 기록 확인 여부==============
  // 저장 완료 확인창
  const goToSavedOutfit = window.confirm(
    "코디가 저장되었습니다.\n방금 저장한 코디를 지금 확인하시겠습니까?",
  );

  // 저장 목록 갱신
  renderOutfitArchive();

  if (goToSavedOutfit) {
    const savedButton = Array.from(
      archiveList.querySelectorAll("button[data-id]"),
    ).find((button) => button.dataset.id === item.id);

    const savedCard = savedButton?.closest(".archive-card");

    if (savedCard) {
      savedCard.tabIndex = -1;

      savedCard.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      savedCard.focus({ preventScroll: true });
    }
  }
});

// 저장 취소 및 복구
archiveList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");

  if (!button || !archiveList.contains(button)) return;

  const item = outfitArchive.find((entry) => entry.id === button.dataset.id);

  if (!item) return;

  item.cancelled = !item.cancelled;

  if (!persistOutfitArchive()) {
    item.cancelled = !item.cancelled;
    return;
  }

  archiveStatus.textContent = item.cancelled
    ? "코디 저장을 취소했습니다."
    : "코디 저장을 복구했습니다.";

  renderOutfitArchive();

  // 목록이 갱신된 후 같은 카드의 버튼으로 초점 복귀
  const nextButton = Array.from(
    archiveList.querySelectorAll("button[data-id]"),
  ).find((element) => element.dataset.id === item.id);

  // 현재 필터에서 카드가 사라졌다면 필터 버튼으로 초점 이동
  const selectedFilter = document.querySelector(
    '.filter-button[aria-pressed="true"]',
  );

  (nextButton || selectedFilter)?.focus();
});

// 최초 렌더링
renderOutfitArchive();

// ========================================
// 13주차: 코디 신청 초안 임시 저장 및 복구
// ========================================

const OUTFIT_DRAFT_KEY = "today-outfit-draft-v1";

// 현재 작성 중인 단계
function getCurrentDraftStep() {
  const step = outfitFlow.querySelector(".outfit-step:not([hidden])");

  const number = Number(step?.dataset.step);

  return Number.isInteger(number) && number >= 1 && number <= 3 ? number : 1;
}

// 현재 입력값 수집
function getOutfitDraft() {
  return {
    situation: situationInput.value,
    email: emailInput.value,
    weather: outfitWeather.value,
    style: outfitStyle.value,
    requestEnabled: requestOption.checked,
    request: outfitRequest.value,
    step: getCurrentDraftStep(),
  };
}

// 기본값에서 변경된 항목이 있는지 확인
function hasOutfitDraft(draft) {
  return Boolean(
    draft.situation.trim() ||
    draft.email.trim() ||
    draft.weather !== "맑음" ||
    draft.style !== "캐주얼" ||
    draft.requestEnabled ||
    draft.request.trim(),
  );
}

// 초안 삭제
function clearOutfitDraft() {
  try {
    sessionStorage.removeItem(OUTFIT_DRAFT_KEY);
  } catch (error) {
    // 저장소를 사용할 수 없는 경우에도 화면 초기화는 유지
  }

  draftNotice.hidden = true;
  draftDiscard.hidden = true;
  draftStatus.textContent = "";
}

// 초안 저장
function saveOutfitDraft() {
  const visibleStep = outfitFlow.querySelector(".outfit-step:not([hidden])");
  if (isSubmitting || visibleStep?.dataset.step === "4") {
    return;
  }

  const draft = getOutfitDraft();

  if (!hasOutfitDraft(draft)) {
    clearOutfitDraft();
    return;
  }

  try {
    sessionStorage.setItem(OUTFIT_DRAFT_KEY, JSON.stringify(draft));

    draftNotice.hidden = false;

    const message = "작성 내용을 임시 보관했습니다.";

    if (draftStatus.textContent !== message) {
      draftStatus.textContent = message;
    }
  } catch (error) {
    draftNotice.hidden = false;
    draftStatus.textContent =
      "임시 보관에 실패했습니다. 새로고침 시 입력 내용이 사라질 수 있습니다.";
  }
}

// 저장된 초안 읽기
function readOutfitDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(OUTFIT_DRAFT_KEY));

    if (
      !draft ||
      typeof draft.situation !== "string" ||
      typeof draft.email !== "string"
    ) {
      return null;
    }

    return draft;
  } catch (error) {
    return null;
  }
}

// 임시 데이터 복구
function restoreOutfitDraft() {
  const draft = readOutfitDraft();

  if (!draft) {
    return;
  }

  // 1단계 입력값
  situationInput.value = draft.situation.slice(0, 50);
  emailInput.value = draft.email.slice(0, 254);

  // 2단계 선택값
  outfitWeather.value = ["맑음", "흐림", "비", "눈"].includes(draft.weather)
    ? draft.weather
    : "맑음";

  outfitStyle.value = ["캐주얼", "포멀", "스포티"].includes(draft.style)
    ? draft.style
    : "캐주얼";

  requestOption.checked = draft.requestEnabled === true;
  outfitRequest.value = String(draft.request || "").slice(0, 100);

  // 입력 상태 및 조건부 영역 동기화
  clearInputError(situationInput, situationField, situationError);
  clearInputError(emailInput, emailField, emailError);
  clearInputError(outfitRequest, requestOptions, requestError);

  updateSituationExperience();

  emailField.classList.toggle(
    "is-valid",
    isValidEmail(emailInput.value.trim()),
  );

  syncRequestFields();
  handleWeatherChange();

  // 3단계 요약 정보 복구
  summarySituation.textContent = situationInput.value.trim();
  summaryEmail.textContent = emailInput.value.trim();
  summaryWeather.textContent = outfitWeather.value;
  summaryStyle.textContent = outfitStyle.value;
  summaryRequest.textContent = requestOption.checked
    ? outfitRequest.value.trim()
    : "없음";

  // 복구할 단계 확인
  const validStep =
    Number.isInteger(draft.step) && draft.step >= 1 && draft.step <= 3;

  const situationValid = situationInput.value.trim().length >= 2;
  const emailValid = isValidEmail(emailInput.value.trim());

  const requestValid =
    !requestOption.checked || outfitRequest.value.trim().length >= 2;

  let step = validStep ? draft.step : 1;

  if (!situationValid || !emailValid) {
    step = 1;
  } else if (step === 3 && !requestValid) {
    step = 2;
  }

  // 신청 화면 복구
  outfitFlow.hidden = false;
  outfitStart.hidden = true;

  showOutfitStep(step);

  draftNotice.hidden = false;
  draftDiscard.hidden = false;

  draftStatus.textContent = `작성 내용을 불러왔습니다. ${step}단계부터 이어서 작성하세요.`;
}

// 입력·선택값 변경 시 초안 저장
outfitForm.addEventListener("input", saveOutfitDraft);
outfitForm.addEventListener("change", saveOutfitDraft);

// 처음부터 입력하기
draftDiscard.addEventListener("click", () => {
  if (isSubmitting) return;

  resetOutfitFlow();

  draftNotice.hidden = false;
  draftStatus.textContent = "처음부터 입력할 수 있습니다.";
  draftDiscard.hidden = true;

  situationInput.focus();
});

// 페이지 로드 시 초안 복구
restoreOutfitDraft();
