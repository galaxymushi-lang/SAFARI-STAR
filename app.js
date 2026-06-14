const lessons = window.LESSONS || LESSONS;
const APP_STATE_KEY = "safari-stars-state-v2";

function createDefaultProgress(name = "Asha", role = "child") {
  return {
    name,
    role,
    completed: [],
    xp: 0,
    stars: 30,
    energy: 8,
    streak: 1,
    correct: 0,
    mistakes: [],
    wordMastery: {},
    badges: [],
    assignments: ["Complete Greetings", "Practice Listening"]
  };
}

function createDefaultState() {
  return {
    activeUserId: "",
    users: {}
  };
}

let appState = loadState();
let progress = null;
let activeLesson = null;
let activeExercises = [];
let activeMode = "lesson";
let exerciseIndex = 0;
let selectedAnswer = "";
let selectedWords = [];
let matchedPairs = [];
let checkedCurrent = false;

const $ = (selector) => document.querySelector(selector);
const lessonDialog = $("#lessonDialog");
const guideDialog = $("#guideDialog");

function loadState() {
  const saved = localStorage.getItem(APP_STATE_KEY);
  if (!saved) return createDefaultState();
  return { ...createDefaultState(), ...JSON.parse(saved) };
}

function saveState() {
  if (progress && appState.activeUserId) {
    appState.users[appState.activeUserId] = progress;
  }
  localStorage.setItem(APP_STATE_KEY, JSON.stringify(appState));
}

function userIdFor(name, role) {
  return `${role}:${name.trim().toLowerCase().replace(/\s+/g, "-")}`;
}

function roleName(role) {
  const labels = {
    child: "Child",
    parent: "Parent",
    teacher: "Teacher"
  };
  return labels[role] || "Child";
}

function loadActiveUser() {
  if (!appState.activeUserId || !appState.users[appState.activeUserId]) {
    progress = null;
    $("#authScreen").classList.remove("is-hidden");
    return;
  }
  progress = appState.users[appState.activeUserId];
  $("#authScreen").classList.add("is-hidden");
  setMascot(`Karibu ${progress.name}! Twende.`);
  renderAll();
}

function login(name, role) {
  const cleanName = name.trim();
  const id = userIdFor(cleanName, role);
  appState.activeUserId = id;
  appState.users[id] = appState.users[id] || createDefaultProgress(cleanName, role);
  progress = appState.users[id];
  saveState();
  loadActiveUser();
  renderSavedUsers();
}

function logout() {
  saveState();
  appState.activeUserId = "";
  progress = null;
  saveState();
  $("#authScreen").classList.remove("is-hidden");
  renderSavedUsers();
}

function isUnlocked(index) {
  return index === 0 || progress.completed.includes(lessons[index - 1].id) || progress.role !== "child";
}

function currentLessonIndex() {
  const index = lessons.findIndex((lesson) => !progress.completed.includes(lesson.id));
  return index === -1 ? lessons.length - 1 : index;
}

function renderStats() {
  $("#learnerName").textContent = progress.name;
  $(".avatar").textContent = progress.name[0].toUpperCase();
  $("#roleLabel").textContent = roleName(progress.role);
  $("#streakValue").textContent = progress.streak;
  $("#starsValue").textContent = progress.stars;
  $("#energyValue").textContent = progress.energy;
  $("#profileLevel").textContent = Math.max(1, Math.floor(progress.xp / 80) + 1);
  $("#reportLessons").textContent = progress.completed.length;
  $("#reportWords").textContent = Object.keys(progress.wordMastery).length;
  $("#reportCorrect").textContent = progress.correct;
  $("#reportWeak").textContent = progress.mistakes.length;
  $("#recommendedLesson").textContent = lessons[currentLessonIndex()].title;
  renderLeague();
  renderBadges();
  renderStudents();
}

function renderLeague() {
  const users = Object.values(appState.users)
    .filter((user) => user.role === "child")
    .sort((a, b) => b.xp - a.xp);
  const league = users.length ? users : [progress];
  $("#leagueList").innerHTML = league
    .map((user) => `<li><span>${user.name}</span><b>${user.xp} XP</b></li>`)
    .join("");
}

function renderStudents() {
  const children = Object.values(appState.users).filter((user) => user.role === "child");
  $("#studentList").innerHTML = children.length
    ? children.map((user) => `
      <button class="student-row" data-switch-child="${user.name}">
        <span>${user.name}</span>
        <b>${user.completed.length}/${lessons.length} lessons</b>
      </button>
    `).join("")
    : `<p>No child accounts yet. Login as a child first.</p>`;
}

function renderBadges() {
  const earned = new Set(progress.badges);
  if (progress.completed.includes("greetings")) earned.add("Mtaalam wa Salamu");
  if (progress.correct >= 10) earned.add("Answer Hero");
  if (progress.completed.length >= 3) earned.add("Safari Starter");
  progress.badges = [...earned];
  $("#badgeRow").innerHTML = progress.badges.length
    ? progress.badges.map((badge) => `<span class="badge">${badge}</span>`).join("")
    : `<span class="badge">New Explorer</span>`;
}

function renderMap() {
  const current = currentLessonIndex();
  $("#lessonPath").innerHTML = lessons.map((lesson, index) => {
    const complete = progress.completed.includes(lesson.id);
    const unlocked = isUnlocked(index);
    const stateClass = complete ? "is-complete" : index === current ? "is-current" : unlocked ? "" : "is-locked";
    const actionText = complete ? "Review" : unlocked ? "Start" : "Locked";
    return `
      <article class="lesson-node ${stateClass}">
        <div class="node-orb">${complete ? "OK" : lesson.icon}</div>
        <div class="lesson-meta">
          <strong>${lesson.title}</strong>
          <span>${lesson.unit} - ${lesson.place}</span>
        </div>
        <div class="node-actions">
          <button data-start="${lesson.id}" ${unlocked ? "" : "disabled"}>${actionText}</button>
          <button data-guide="${lesson.id}">Notes</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderQuests() {
  const quests = [
    ["Complete 1 lesson", progress.completed.length >= 1],
    ["Get 5 answers correct", progress.correct >= 5],
    ["Learn 8 words", Object.keys(progress.wordMastery).length >= 8]
  ];
  $("#questList").innerHTML = quests
    .map(([text, done]) => `<li>${done ? "Done" : "Todo"} - ${text}</li>`)
    .join("");
}

function renderWords() {
  const allWords = lessons.flatMap((lesson) => lesson.words);
  $("#wordList").innerHTML = allWords.map(([english, swahili, sentence]) => {
    const mastery = progress.wordMastery[english] || 0;
    return `
      <article class="word-card">
        <div class="word-icon">${english[0].toUpperCase()}</div>
        <div>
          <strong>${english}</strong>
          <span>${swahili} - ${sentence}</span>
        </div>
        <div class="mastery">${mastery}/3</div>
      </article>
    `;
  }).join("");
}

function renderSavedUsers() {
  const users = Object.entries(appState.users);
  $("#savedUsers").innerHTML = users.length
    ? `<p class="eyebrow">Saved accounts</p>${users.map(([id, user]) => `
      <button class="saved-user" data-login-id="${id}">
        <span>${user.name}</span>
        <b>${roleName(user.role)}</b>
      </button>
    `).join("")}`
    : "";
}

function setMascot(message, mood = "happy") {
  $("#mascotMessage").textContent = message;
  $("#mascotFace").classList.toggle("is-sad", mood === "sad");
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.82;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function startLesson(id, mode = "lesson") {
  const lesson = lessons.find((item) => item.id === id) || lessons[0];
  if (progress.energy <= 0 && progress.role === "child") {
    setMascot("Energy imeisha. Try Practice to recharge!", "sad");
    return;
  }
  activeLesson = lesson;
  activeMode = mode;
  activeExercises = mode === "practice" ? buildPracticeExercises() : lesson.exercises;
  exerciseIndex = 0;
  $("#lessonUnit").textContent = mode === "practice" ? "Practice Zone" : lesson.unit;
  $("#lessonTitle").textContent = mode === "practice" ? "Quick Revision" : lesson.title;
  lessonDialog.showModal();
  renderExercise();
}

function buildPracticeExercises() {
  const mistaken = progress.mistakes.slice(-4).map((item) => ({
    type: "choice",
    prompt: item.prompt,
    answer: item.answer,
    options: shuffle([item.answer, "hello", "book", "water"]).slice(0, 3),
    speak: item.answer,
    explain: item.explain
  }));
  if (mistaken.length) return mistaken;
  return lessons.flatMap((lesson) => lesson.exercises).slice(0, 5);
}

function renderExercise() {
  checkedCurrent = false;
  selectedAnswer = "";
  selectedWords = [];
  matchedPairs = [];
  const exercise = activeExercises[exerciseIndex];
  $("#lessonProgress").style.width = `${(exerciseIndex / activeExercises.length) * 100}%`;
  $("#feedbackBox").className = "feedback";
  $("#feedbackBox").textContent = "Choose an answer.";
  $("#checkButton").textContent = "Check";
  $("#exerciseArea").innerHTML = renderExerciseMarkup(exercise);
}

function renderExerciseMarkup(exercise) {
  const audioButton = `<button class="audio-button" data-speak="${exercise.speak || exercise.answer || exercise.prompt}">Listen</button>`;

  if (exercise.type === "choice") {
    return `
      <div class="prompt-card">
        <p class="eyebrow">Choose / Chagua</p>
        <h3>${exercise.prompt}</h3>
        ${audioButton}
        <div class="options-grid">
          ${exercise.options.map((option) => `<button class="answer-option" data-answer="${option}">${option}</button>`).join("")}
        </div>
      </div>
    `;
  }

  if (exercise.type === "type") {
    return `
      <div class="prompt-card">
        <p class="eyebrow">Type / Andika</p>
        <h3>${exercise.prompt}</h3>
        ${audioButton}
        <input class="text-answer" id="typedAnswer" autocomplete="off" placeholder="Type here..." />
      </div>
    `;
  }

  if (exercise.type === "blocks") {
    return `
      <div class="prompt-card">
        <p class="eyebrow">Build / Panga</p>
        <h3>${exercise.prompt}</h3>
        ${audioButton}
        <div class="sentence-tray" id="sentenceTray"></div>
        <div class="word-bank">
          ${shuffle(exercise.words).map((word) => `<button class="word-block" data-word="${word}">${word}</button>`).join("")}
        </div>
      </div>
    `;
  }

  if (exercise.type === "image") {
    return `
      <div class="prompt-card">
        <p class="eyebrow">Picture / Picha</p>
        <h3>${exercise.prompt}</h3>
        ${audioButton}
        <div class="options-grid">
          ${exercise.options.map(([label, icon]) => `
            <button class="answer-option image-choice" data-answer="${label}">
              <span>${icon}</span>
              <b>${label}</b>
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }

  if (exercise.type === "match") {
    return `
      <div class="prompt-card">
        <p class="eyebrow">Match / Oanisha</p>
        <h3>${exercise.prompt}</h3>
        ${audioButton}
        <div class="options-grid">
          ${exercise.pairs.map(([english, swahili]) => `
            <button class="answer-option" data-match="${english}:${swahili}">${english} = ${swahili}</button>
          `).join("")}
        </div>
      </div>
    `;
  }

  return "";
}

function checkAnswer() {
  const exercise = activeExercises[exerciseIndex];
  if (checkedCurrent) {
    nextExercise();
    return;
  }

  if (exercise.type === "type") selectedAnswer = $("#typedAnswer").value.trim();
  if (exercise.type === "blocks") selectedAnswer = selectedWords.join(" ");
  if (exercise.type === "match") selectedAnswer = matchedPairs.length === exercise.pairs.length ? "matched" : "";

  const correct = exercise.type === "match"
    ? matchedPairs.length === exercise.pairs.length
    : normalize(selectedAnswer) === normalize(exercise.answer);

  checkedCurrent = true;
  $("#checkButton").textContent = exerciseIndex === activeExercises.length - 1 ? "Finish" : "Next";

  if (correct) {
    progress.correct += 1;
    progress.xp += 10;
    progress.stars += 2;
    activeLesson.words.forEach(([word]) => {
      progress.wordMastery[word] = Math.min(3, (progress.wordMastery[word] || 0) + 1);
    });
    $("#feedbackBox").className = "feedback is-correct";
    $("#feedbackBox").textContent = `Safi! ${exercise.explain}`;
    setMascot("Safi sana! You got it.");
    speak(exercise.speak || exercise.answer || "Great job");
  } else {
    progress.energy = Math.max(0, progress.energy - 1);
    progress.mistakes.push({ prompt: exercise.prompt, answer: exercise.answer || "matched", explain: exercise.explain });
    $("#feedbackBox").className = "feedback is-wrong";
    $("#feedbackBox").textContent = `Almost! Correct: ${exercise.answer || "all matches"}. ${exercise.explain}`;
    setMascot("Jaribu tena. Mistakes help learning.", "sad");
  }

  saveState();
  renderAll();
}

function nextExercise() {
  if (exerciseIndex < activeExercises.length - 1) {
    exerciseIndex += 1;
    renderExercise();
    return;
  }

  if (activeMode === "lesson" && !progress.completed.includes(activeLesson.id)) {
    progress.completed.push(activeLesson.id);
    progress.xp += 20;
    progress.stars += 8;
  }
  $("#lessonProgress").style.width = "100%";
  saveState();
  renderAll();
  setMascot("Lesson complete! Stars unlocked.");
  lessonDialog.close();
}

function showGuide(id) {
  const lesson = lessons.find((item) => item.id === id);
  $("#guideTitle").textContent = `${lesson.title} Notes`;
  $("#guideContent").innerHTML = lesson.notes
    .map((note) => `<div>${note}</div>`)
    .join("") + lesson.words.map(([english, swahili, sentence]) => `<div><b>${english}</b> = ${swahili}<br>${sentence}</div>`).join("");
  guideDialog.showModal();
}

function renderAll() {
  if (!progress) return;
  renderStats();
  renderMap();
  renderQuests();
  renderWords();
  saveState();
}

function normalize(value) {
  return String(value || "").toLowerCase().replace(/[.!?]/g, "").replace(/\s+/g, " ").trim();
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

document.addEventListener("click", (event) => {
  const savedUser = event.target.closest("[data-login-id]");
  if (savedUser) {
    appState.activeUserId = savedUser.dataset.loginId;
    saveState();
    loadActiveUser();
  }

  const nav = event.target.closest("[data-view]");
  if (nav) {
    document.querySelectorAll(".nav-button").forEach((button) => button.classList.remove("is-active"));
    nav.classList.add("is-active");
    document.querySelectorAll(".view").forEach((view) => view.classList.remove("is-visible"));
    $(`#${nav.dataset.view}View`).classList.add("is-visible");
  }

  const start = event.target.closest("[data-start]");
  if (start) startLesson(start.dataset.start);

  const guide = event.target.closest("[data-guide]");
  if (guide) showGuide(guide.dataset.guide);

  const speakButton = event.target.closest("[data-speak]");
  if (speakButton) speak(speakButton.dataset.speak);

  const option = event.target.closest("[data-answer]");
  if (option && !checkedCurrent) {
    document.querySelectorAll(".answer-option").forEach((button) => button.classList.remove("is-selected"));
    option.classList.add("is-selected");
    selectedAnswer = option.dataset.answer;
  }

  const word = event.target.closest("[data-word]");
  if (word && !checkedCurrent) {
    word.classList.add("is-selected");
    word.disabled = true;
    selectedWords.push(word.dataset.word);
    $("#sentenceTray").innerHTML = selectedWords.map((item) => `<span class="word-block">${item}</span>`).join("");
  }

  const match = event.target.closest("[data-match]");
  if (match && !checkedCurrent) {
    match.classList.add("is-selected");
    match.disabled = true;
    matchedPairs.push(match.dataset.match);
  }

  const practice = event.target.closest("[data-practice]");
  if (practice) {
    const lesson = lessons[currentLessonIndex()] || lessons[0];
    startLesson(lesson.id, "practice");
  }

  const childSwitch = event.target.closest("[data-switch-child]");
  if (childSwitch && progress.role !== "child") {
    const id = userIdFor(childSwitch.dataset.switchChild, "child");
    if (appState.users[id]) {
      appState.activeUserId = id;
      saveState();
      loadActiveUser();
    }
  }
});

$("#loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  login($("#loginName").value, $("#loginRole").value);
});

$("#checkButton").addEventListener("click", checkAnswer);
$("#closeLesson").addEventListener("click", () => lessonDialog.close());
$("#closeGuide").addEventListener("click", () => guideDialog.close());
$("#logoutButton").addEventListener("click", logout);
$("#topLogoutButton").addEventListener("click", logout);
$("#resetProgress").addEventListener("click", () => {
  progress = createDefaultProgress(progress.name, progress.role);
  saveState();
  renderAll();
  setMascot("Fresh start! Twende tena.");
});

renderSavedUsers();
loadActiveUser();
