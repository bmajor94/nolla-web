const questions = {
  today: [
    ["오늘 저녁, 하나 둘 셋!", "우리 지금 뭐 할까?", ["동네 산책", "☾", "mint", "outdoor"], ["침대에서 영화", "◒", "lilac", "home"]],
    ["오늘의 기분은?", "우리 저녁은 어떻게?", ["새 카페 탐험", "☕", "coral", "outdoor"], ["함께 요리", "◌", "cream", "food"]],
    ["조금만 더 같이 있고 싶다면", "어떤 밤이 좋을까?", ["야간 드라이브", "↝", "yellow", "outdoor"], ["음악 들으며 수다", "♫", "lilac", "calm"]],
    ["지금의 에너지로", "더 끌리는 데이트는?", ["몸 쓰며 놀기", "✦", "coral", "active"], ["조용히 쉬기", "⌁", "mint", "calm"]],
    ["오늘의 마지막 한 가지", "작은 행복을 고른다면?", ["맛있는 디저트", "✿", "yellow", "treat"], ["근처에서 피크닉", "☼", "cream", "outdoor"]],
    ["비 오는 날엔", "우리의 실내 데이트는?", ["작은 전시", "◇", "cream", "calm"], ["오락실", "◉", "yellow", "active"]]
  ],
  know: [
    ["가장 달콤한 선택", "더 좋아하는 간식은?", ["케이크", "✦", "coral", "treat"], ["도넛", "◌", "yellow", "treat"]],
    ["우리의 데이트 온도", "더 좋아하는 데이트는?", ["익스트림 데이트", "↟", "coral", "active"], ["조용한 데이트", "☾", "lilac", "calm"]],
    ["지금 당장 생각나는 한 잔", "더 좋아하는 것은?", ["아이스크림", "◒", "mint", "treat"], ["아메리카노", "☕", "cream", "food"]],
    ["기억을 남기는 방식", "더 좋아하는 순간은?", ["사진 찍기", "▣", "lilac", "active"], ["풍경 바라보기", "☼", "mint", "calm"]],
    ["데이트를 준비한다면", "더 좋아하는 방식은?", ["빈틈없이 계획", "⌘", "cream", "calm"], ["계획 없는 외출", "↝", "coral", "outdoor"]],
    ["여행을 떠난다면", "더 가고 싶은 곳은?", ["바다", "≈", "mint", "outdoor"], ["산", "↟", "cream", "outdoor"]]
  ]
};

const recommendations = {
  outdoor: ["오늘은 바깥 공기가 답이에요", "가까운 곳으로 한 바퀴 산책", "좋아하는 음료 하나를 들고 동네를 천천히 걸어보세요."],
  home: ["오늘은 가장 편한 곳에서", "이불 속 영화 데이트", "보고 싶던 영화 한 편과 간단한 간식을 준비해 나란히 쉬어보세요."],
  treat: ["오늘은 달콤함을 나눠요", "디저트 하나, 대화 한 조각", "서로 다른 메뉴를 골라 한 입씩 바꿔 먹어보세요."],
  active: ["오늘은 조금 신나게", "둘만의 즉흥 미션 데이트", "산책보다 빠른 걸음으로 서로가 정한 작은 미션을 해보세요."],
  calm: ["오늘은 천천히 머물러요", "좋아하는 음악과 긴 수다", "플레이리스트를 번갈아 틀고 한 곡이 끝날 때마다 질문 하나를 건네요."],
  food: ["오늘은 함께 만드는 맛", "냉장고 털이 요리 데이트", "있는 재료로 둘이 동시에 고를 수 있는 간단한 메뉴를 만들어보세요."]
};

const storage = {
  settings: () => ({ playerOne: "나", playerTwo: "파트너", language: "ko", ...JSON.parse(localStorage.getItem("nolla.web.settings") || "{}") }),
  saveSettings: (value) => localStorage.setItem("nolla.web.settings", JSON.stringify(value)),
  records: () => JSON.parse(localStorage.getItem("nolla.web.records") || "[]"),
  saveRecords: (value) => localStorage.setItem("nolla.web.records", JSON.stringify(value))
};

const state = { page: "home", game: null, current: 0, seconds: 3, score: 0, chosen: [], timer: null };
const app = document.querySelector("#app");

function shuffled(list) { return [...list].sort(() => Math.random() - .5).slice(0, 5); }
function escape(value) { return String(value).replace(/[&<>"]/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[char])); }
function setPage(page) { clearInterval(state.timer); state.page = page; state.game = null; render(); }
function updateNav() { document.querySelectorAll(".nav-link").forEach((button) => button.classList.toggle("is-active", button.dataset.nav === state.page)); }
function homeView() {
  const settings = storage.settings();
  return `<section class="home"><div class="hero"><p class="eyebrow">TWO-PLAYER MINI GAMES</p><h1>한 기기로,<br>지금 바로 놀자.</h1><p>마주 앉아 3초 안에 고르기만 하면 돼요. 정답보다, 그 다음 이야기가 더 재미있어요.</p><div class="hero-meta"><span>${escape(settings.playerOne)} × ${escape(settings.playerTwo)}</span><span>5 QUESTIONS</span></div><span class="heart-doodle">♡</span></div><div class="section-row"><p class="section-label">PICK A GAME</p><p class="section-copy">한 라운드, 다섯 개의 작은 발견</p></div><div class="game-grid"><button class="game-card yellow" data-start="today"><span class="card-top"><span>01</span><span class="card-arrow">→</span></span><h2>오늘 뭐할까?</h2><p>3초 이심전심으로 오늘의 데이트를 고르자</p><span class="tag">5 QUESTIONS · 3 SEC</span></button><button class="game-card lilac" data-start="know"><span class="card-top"><span>02</span><span class="card-arrow">→</span></span><h2>나 얼마나 알아?</h2><p>취향 질문을 보고 같은 답을 말해보자</p><span class="tag">5 QUESTIONS · 3 SEC</span></button></div><section class="how"><h3>NOLLA를 즐기는 방법</h3><p>하나의 화면을 함께 보고, 3초 안에 마음 가는 선택을 고르세요. 마지막에 맞았던 순간과 새로운 이야깃거리가 남습니다.</p></section></section>`;
}
function archiveView() {
  const records = storage.records();
  const body = records.length ? `<div class="record-list">${records.map((record, index) => `<article class="record"><div class="record-top"><span class="record-num">${String(index + 1).padStart(2, "0")}</span><span class="record-date">${new Date(record.completedAt).toLocaleDateString("ko-KR", { month: "long", day: "numeric" })}</span></div><h2>${escape(record.title)}</h2><div class="record-bottom"><span class="record-caption">${record.score}개 선택이 맞았어요</span><strong class="record-score">${Math.round(record.score / record.total * 100)}%</strong></div></article>`).join("")}</div>` : `<div class="empty"><span class="empty-mark">✦</span><h2>아직 비어 있어요</h2><p>첫 게임을 마치면 둘만의 첫 번째 기록이 여기에 남아요.</p><button class="inline-button" data-nav="home">첫 게임 시작하기</button></div>`;
  return `<section class="archive"><header class="page-heading"><p class="eyebrow">OUR LITTLE ARCHIVE</p><h1>함께 만든<br>작은 순간들.</h1><p>게임의 점수보다, 서로를 다시 발견한 순간을 모아두었어요.</p></header>${body}</section>`;
}
function settingsView() {
  const settings = storage.settings();
  return `<section class="settings"><header class="page-heading"><p class="eyebrow">MAKE IT YOURS</p><h1>우리답게<br>맞춰볼까요?</h1><p>이 브라우저에만 저장됩니다. 두 사람의 이름과 언어를 설정할 수 있어요.</p></header><section class="setting-card"><h2>언어</h2><p>게임에서 사용할 기본 언어를 고르세요.</p><div class="language-options"><button class="${settings.language === "ko" ? "active" : ""}" data-language="ko">한국어</button><button class="${settings.language === "en" ? "active" : ""}" data-language="en">English</button></div></section><section class="setting-card"><h2>플레이어</h2><div class="player-grid"><label class="field"><span>첫 번째 플레이어</span><input id="player-one" value="${escape(settings.playerOne)}" maxlength="18"></label><label class="field"><span>두 번째 플레이어</span><input id="player-two" value="${escape(settings.playerTwo)}" maxlength="18"></label></div></section><div class="settings-actions"><button class="primary" data-save-settings>설정 저장하기</button><button class="secondary" data-clear-records>추억 기록 비우기</button></div></section>`;
}
function choiceCard(choice, ready, side) { return `<button class="choice-card ${choice[2]}" data-choice="${side}" ${ready ? "" : "disabled"}><span class="choice-state">${ready ? "MATCH?" : "READY"}</span><span class="emoji">${choice[1]}</span><h2>${choice[0]}</h2><p>${ready ? "맞았다면 선택" : "3초 동안 함께 골라요"}</p></button>`; }
function gameView() {
  const game = state.game; const question = game.questions[state.current]; const ready = state.seconds === 0;
  return `<section class="game"><div class="game-top"><button class="icon-button" data-exit aria-label="게임 나가기">×</button><span class="game-title">${game.type === "today" ? "오늘 뭐할까?" : "나 얼마나 알아?"}</span><span class="progress">${state.current + 1} / ${game.questions.length}</span></div><div class="question-block"><div class="timer ${ready ? "done" : ""}">${state.seconds}</div><p class="eyebrow">${question[0]}</p><h1>${question[1]}</h1><p>${ready ? "맞았다면 선택하고, 아니면 아래 버튼을 눌러주세요." : "3초 안에 서로 마음 가는 선택을 말해보세요."}</p></div><div class="choice-grid">${choiceCard(question[2], ready, "left")}<span class="vs">VS</span>${choiceCard(question[3], ready, "right")}</div>${ready ? `<div class="wrong-wrap"><p>서로 다른 선택이었나요?</p><button class="wrong" data-wrong>아니에요, 다음 질문</button></div>` : ""}</section>`;
}
function resultView() {
  const game = state.game; const total = game.questions.length; let headline, title, copy;
  if (game.type === "today") { const categories = state.chosen.map((choice) => choice[3]); const category = categories.sort((a,b) => categories.filter(x => x === b).length - categories.filter(x => x === a).length)[0] || "calm"; [headline, title, copy] = recommendations[category]; }
  else if (state.score === total) { headline = "텔레파시 레벨 MAX"; title = "오늘은 파트너가 고른 데이트를 믿고 따라가도 좋겠어요."; copy = "취향 지도가 거의 겹쳐요."; }
  else if (state.score >= 3) { headline = "상당히 잘 알고 있어요"; title = "사소한 취향까지 꽤 정확했어요."; copy = "틀린 답 하나는 지금 바로 이유를 물어보세요."; }
  else { headline = "새로운 취향을 발견했어요"; title = "알고 있다고 생각한 것과 다른 점이 더 재미있죠."; copy = "오늘 나온 질문 중 하나를 다음 데이트에 반영해보세요."; }
  return `<section class="result"><div class="result-top"><p class="eyebrow">${game.type === "today" ? "TODAY'S RESULT" : "HOW WELL RESULT"}</p><span class="score">${state.score}<span> / ${total}</span></span></div><h1>${headline}</h1><p>${game.type === "today" ? copy : title}</p><article class="recommendation"><span class="mark">${game.type === "today" ? "✦" : "♡"}</span><h2>${game.type === "today" ? title : "다음 대화 미션"}</h2><p>${game.type === "today" ? copy : "방금 나온 다섯 가지 중 하나를 골라, 왜 좋아하는지 서로에게 이야기해 보세요."}</p></article><div class="result-actions"><button class="primary" data-retry>한 번 더 하기</button><button class="secondary" data-nav="home">다른 게임 고르기</button></div></section>`;
}
function render() { updateNav(); app.innerHTML = state.game ? (state.game.finished ? resultView() : gameView()) : state.page === "archive" ? archiveView() : state.page === "settings" ? settingsView() : homeView(); app.focus({ preventScroll: true }); bindEvents(); }
function startGame(type) { state.game = { type, questions: shuffled(questions[type]), finished: false }; state.current = 0; state.seconds = 3; state.score = 0; state.chosen = []; beginTimer(); render(); }
function beginTimer() { clearInterval(state.timer); state.timer = setInterval(() => { state.seconds -= 1; if (state.seconds <= 0) { state.seconds = 0; clearInterval(state.timer); } render(); }, 1000); }
function answer(correct, side) { const choice = state.game.questions[state.current][side === "left" ? 2 : 3]; if (correct) { state.score += 1; state.chosen.push(choice); } if (state.current === state.game.questions.length - 1) { finishGame(); return; } state.current += 1; state.seconds = 3; beginTimer(); render(); }
function finishGame() { clearInterval(state.timer); state.game.finished = true; const title = state.game.type === "today" ? "오늘 뭐할까?" : "나 얼마나 알아?"; const records = storage.records(); records.unshift({ id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), title, score: state.score, total: state.game.questions.length, completedAt: new Date().toISOString() }); storage.saveRecords(records.slice(0, 12)); render(); }
function showToast(message) { let toast = document.querySelector(".toast"); if (!toast) { toast = document.createElement("div"); toast.className = "toast"; document.body.appendChild(toast); } toast.textContent = message; toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 2200); }
function bindEvents() {
  document.querySelectorAll("[data-nav]").forEach((button) => button.addEventListener("click", () => setPage(button.dataset.nav)));
  document.querySelectorAll("[data-start]").forEach((button) => button.addEventListener("click", () => startGame(button.dataset.start)));
  document.querySelectorAll("[data-choice]").forEach((button) => button.addEventListener("click", () => answer(true, button.dataset.choice)));
  document.querySelector("[data-wrong]")?.addEventListener("click", () => answer(false));
  document.querySelector("[data-exit]")?.addEventListener("click", () => setPage("home"));
  document.querySelector("[data-retry]")?.addEventListener("click", () => startGame(state.game.type));
  document.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", () => { const settings = storage.settings(); settings.language = button.dataset.language; storage.saveSettings(settings); render(); }));
  document.querySelector("[data-save-settings]")?.addEventListener("click", () => { const settings = storage.settings(); settings.playerOne = document.querySelector("#player-one").value.trim() || "나"; settings.playerTwo = document.querySelector("#player-two").value.trim() || "파트너"; storage.saveSettings(settings); showToast("설정을 이 브라우저에 저장했어요."); });
  document.querySelector("[data-clear-records]")?.addEventListener("click", () => { if (confirm("저장된 추억 기록을 모두 비울까요?")) { storage.saveRecords([]); showToast("추억 기록을 비웠어요."); } });
}
document.querySelectorAll(".topbar [data-nav], .mobile-nav [data-nav]").forEach((button) => button.addEventListener("click", () => setPage(button.dataset.nav)));
render();
