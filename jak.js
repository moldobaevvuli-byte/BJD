// ── 1. ИНИЦИАЛИЗАЦИЯ И ОПТИМИЗИРОВАННЫЕ ОБРАБОТЧИКИ СТРАНИЦ ──
document.addEventListener("DOMContentLoaded", () => {
  updateNavbarProfile();

  if (document.getElementById("ratingListContainer")) {
    loadLeaderboard();
  }

  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealEls.forEach((el) => io.observe(el));
  }

  const heroBar = document.getElementById("heroBar");
  if (heroBar) {
    setTimeout(() => {
      heroBar.style.width = "72%";
    }, 1200);
  }

  const testBars = document.querySelectorAll(".tc-fill");
  if (testBars.length) {
    testBars.forEach((el) => {
      const w = el.style.width;
      el.style.width = "0";
      setTimeout(() => {
        el.style.width = w;
      }, 300);
    });
  }
});

function trackMouse(e, el) {
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
  el.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
}

// ── 2. ДАННЫЕ ДЛЯ ТЕСТИРОВАНИЯ ──
const TESTS = {
  fire1: {
    title: "🔥 Пожарная безопасность",
    time: 600,
    questions: [
      {
        q: "При обнаружении пожара в первую очередь необходимо:",
        opts: [
          "Попытаться потушить самостоятельно",
          "Сообщить в пожарную охрану (101) и эвакуироваться",
          "Открыть все окна для проветривания",
          "Продолжить работу",
        ],
        ans: 1,
        hint: "Вызов пожарных — первый приоритет. Самостоятельное тушение без подготовки опасно.",
      },
      {
        q: "Чем нельзя тушить горящую электропроводку под напряжением?",
        opts: [
          "Углекислотным огнетушителем",
          "Порошковым огнетушителем",
          "Водой",
          "Песком",
        ],
        ans: 2,
        hint: "Вода — проводник тока. При тушении электроустановок под напряжением вода запрещена.",
      },
      {
        q: "К какому классу пожаров относится горение газов (метан, пропан)?",
        opts: ["Класс A", "Класс B", "Класс C", "Класс D"],
        ans: 2,
        hint: "Класс C — горение газообразных веществ: природный газ, пропан, водород.",
      },
      {
        q: "Первичное средство пожаротушения для горящего масла на сковородке:",
        opts: [
          "Вода",
          "Огнетушитель ОУ-3",
          "Крышка или влажная ткань",
          "Песок",
        ],
        ans: 2,
        hint: "Накрыть крышкой — перекрыть доступ кислорода. Вода вызовет вспышку!",
      },
      {
        q: "Огнетушитель ОП-4 расшифровывается как:",
        opts: [
          "Огнетушитель пенный 4 литра",
          "Огнетушитель порошковый 4 кг",
          "Огнетушитель паровой 4 бара",
          "Огнетушитель пиротехнический 4",
        ],
        ans: 1,
        hint: "ОП — огнетушитель порошковый, цифра — масса огнетушащего вещества в кг.",
      },
    ],
  },
  med1: {
    title: "💊 Первая помощь",
    time: 720,
    questions: [
      {
        q: "При артериальном кровотечении жгут накладывают:",
        opts: [
          "Ниже места ранения",
          "Выше места ранения",
          "На место ранения",
          "Не используют жгут",
        ],
        ans: 1,
        hint: "Жгут накладывают ВЫШЕ раны, чтобы перекрыть приток артериальной крови.",
      },
      {
        q: "Максимальное время наложения кровоостанавливающего жгута летом:",
        opts: ["30 минут", "1 час", "2 часа", "4 часа"],
        ans: 1,
        hint: "Летом — 1 час, зимой — 30 минут. После этого ткани могут погибнуть.",
      },
      {
        q: "Признак артериального кровотечения:",
        opts: [
          "Тёмная кровь, вытекает медленно",
          "Ярко-алая кровь бьёт пульсирующей струёй",
          "Кровь выделяется пузырьками",
          "Кровотечение самостоятельно остановилось",
        ],
        ans: 1,
        hint: "Артериальная кровь — ярко-алая, выходит под высоким давлением пульсирующей струёй.",
      },
      {
        q: "Соотношение вдохов и нажатий при СЛР для взрослого (1 спасатель):",
        opts: ["15:2", "30:2", "10:1", "5:1"],
        ans: 1,
        hint: "30 компрессий грудной клетки — 2 вдоха. Это современный стандарт СЛР.",
      },
      {
        q: "При подозрении на перелом позвоночника пострадавшего следует:",
        opts: [
          "Усадить",
          "Перенести на руках",
          "Не перемещать без необходимости, зафиксировать",
          "Уложить на бок",
        ],
        ans: 2,
        hint: "Любое движение может повредить спинной мозг. Только жёсткие носилки и шейный воротник.",
      },
    ],
  },
  elec1: {
    title: "⚡ Электробезопасность",
    time: 480,
    questions: [
      {
        q: "Наиболее опасным для жизни человека считается переменный ток частотой:",
        opts: ["1-10 Гц", "20-100 Гц", "200-500 Гц", "свыше 1000 Гц"],
        ans: 1,
        hint: "Промышленная частота 50 Гц попадает в диапазон 20-100 Гц — наиболее опасный для сердца.",
      },
      {
        q: "Безопасное для жизни напряжение в помещениях с повышенной опасностью:",
        opts: ["220 В", "127 В", "42 В", "12 В"],
        ans: 2,
        hint: "42 В — безопасное напряжение в условиях повышенной опасности (сырые помещения).",
      },
      {
        q: "При освобождении пострадавшего от тока первое действие:",
        opts: [
          "Схватить пострадавшего за руки",
          "Отключить источник тока",
          "Облить водой",
          "Позвонить в скорую",
        ],
        ans: 1,
        hint: "Сначала отключить ток! Иначе спасатель тоже получит поражение.",
      },
      {
        q: "I группа электробезопасности присваивается:",
        opts: [
          "Электрикам высшей квалификации",
          "Неэлектротехническому персоналу",
          "Инженерам-энергетикам",
          "Руководителям предприятия",
        ],
        ans: 1,
        hint: "I группа — для персонала, работающего с электроустановками без специального обучения.",
      },
      {
        q: "Диэлектрические перчатки перед использованием необходимо:",
        opts: [
          "Смочить водой",
          "Проверить на отсутствие проколов (надуть)",
          "Протереть спиртом",
          "Нагреть до +20°C",
        ],
        ans: 1,
        hint: "Надуть перчатку и скрутить — так проверяют герметичность. Прокол = смертельная опасность.",
      },
    ],
  },
  emergency1: {
    title: "🚨 Чрезвычайные ситуации",
    time: 900,
    questions: [
      {
        q: "РСЧС расшифровывается как:",
        opts: [
          "Российская служба чрезвычайных ситуаций",
          "Единая государственная система предупреждения и ликвидации ЧС",
          "Региональная система чрезвычайной службы",
          "Расширенная служба ЧС",
        ],
        ans: 1,
        hint: "РСЧС — Единая государственная система предупреждения и ликвидации чрезвычайных ситуаций.",
      },
      {
        q: "Услышав сигнал «Внимание всем!» нужно:",
        opts: [
          "Немедленно покинуть здание",
          "Включить радио или ТВ для получения информации",
          "Позвонить в полицию",
          "Спрятаться в подвале",
        ],
        ans: 1,
        hint: "Сигнал — команда прослушать официальное сообщение. Включите радио, ждите инструкций.",
      },
      {
        q: "К техногенным ЧС относится:",
        opts: [
          "Землетрясение",
          "Наводнение",
          "Авария на химическом заводе",
          "Лесной пожар",
        ],
        ans: 2,
        hint: "Техногенные ЧС — аварии на производстве, транспорте, энергосистемах.",
      },
      {
        q: 'Режим "Чрезвычайная ситуация" в РСЧС вводится при:',
        opts: [
          "Угрозе возникновения ЧС",
          "Непосредственном возникновении и ликвидации ЧС",
          "Ежедневном функционировании",
          "Плановых учениях",
        ],
        ans: 1,
        hint: "Режим ЧС — высший уровень реагирования, вводится при реальной ЧС и её ликвидации.",
      },
      {
        q: "Средство индивидуальной защиты органов дыхания от АХОВ:",
        opts: [
          "Ватно-марлевая повязка (сухая)",
          "Противогаз ГП-7",
          "Респиратор Р-2",
          "Медицинская маска",
        ],
        ans: 1,
        hint: "Только противогаз с фильтрующей коробкой защищает от АХОВ.",
      },
    ],
  },
  rad1: {
    title: "☢️ Радиационная защита",
    time: 900,
    questions: [
      {
        q: "Какой вид ионизирующего излучения обладает наибольшей проникающей способностью?",
        opts: [
          "Альфа-излучение",
          "Бета-излучение",
          "Гамма-излучение",
          "Нейтронное излучение",
        ],
        ans: 2,
        hint: "Гамма-излучение — электромагнитные волны высокой энергии. Проникают через стены, требуют свинца.",
      },
      {
        q: "Единица измерения поглощённой дозы радиации в системе СИ:",
        opts: ["Рентген", "Бэр", "Грей", "Зиверт"],
        ans: 2,
        hint: "Грей (Гр) — поглощённая доза. Зиверт — эффективная доза.",
      },
      {
        q: "При радиационном заражении местности в первую очередь необходимо:",
        opts: [
          "Находиться на улице минимум 6 часов",
          "Укрыться в здании и загерметизировать помещение",
          "Открыть окна для проветривания",
          "Принять йодид калия в максимальной дозе",
        ],
        ans: 1,
        hint: "Убежище снижает дозу облучения в 10-1000 раз. Герметизация предотвращает попадание пыли.",
      },
      {
        q: "Йодид калия принимается для защиты:",
        opts: [
          "Всего организма",
          "Щитовидной железы",
          "Костного мозга",
          "Лёгких",
        ],
        ans: 1,
        hint: "Щитовидная железа накапливает йод. Стабильный йод блокирует поглощение радиоактивного I-131.",
      },
      {
        q: "Допустимая годовая эффективная доза для населения (норма НРБ-99):",
        opts: ["0.1 мЗв", "1 мЗв", "5 мЗв", "20 мЗв"],
        ans: 1,
        hint: "По НРБ-99 норматив для населения — 1 мЗв/год.",
      },
    ],
  },
  nature1: {
    title: "🌊 Природные катастрофы",
    time: 600,
    questions: [
      {
        q: "При землетрясении в здании нужно:",
        opts: [
          "Выбегать на улицу через лифт",
          "Встать в дверном проёме или под капитальной балкой",
          "Лечь у окна",
          "Подняться на верхний этаж",
        ],
        ans: 1,
        hint: "Дверные проёмы и несущие балки — наиболее устойчивые конструкции при обрушении.",
      },
      {
        q: "Предупреждение о цунами — сколько времени обычно есть для эвакуации?",
        opts: ["30 секунд", "5-10 минут", "20-40 минут", "2-3 часа"],
        ans: 2,
        hint: "Системы оповещения дают 20-40 минут. Необходимо немедленно уйти на возвышенность.",
      },
      {
        q: "При урагане на открытой местности нужно:",
        opts: [
          "Спрятаться у высокого дерева",
          "Лечь в яму или канаву",
          "Укрыться под мостом",
          "Встать на возвышенность",
        ],
        ans: 1,
        hint: "Нужно лечь в углубление — это снизит ветровую нагрузку.",
      },
      {
        q: "Первый признак приближения лесного верхового пожара:",
        opts: [
          "Запах дыма",
          "Гул и треск, быстро надвигающееся пламя в кронах",
          "Потемнение неба",
          "Бегущие животные",
        ],
        ans: 1,
        hint: "Верховой пожар распространяется со скоростью 20-25 км/ч. Гул и пламя в кронах — бежать!",
      },
      {
        q: "При наводнении нельзя:",
        opts: [
          "Подняться на возвышенность",
          "Подавать световые сигналы",
          "Пытаться вплавь добраться до берега в быстром течении",
          "Ждать спасателей",
        ],
        ans: 2,
        hint: "Быстрое течение сбивает с ног даже опытных пловцов. Оставайтесь на возвышенности.",
      },
    ],
  },
};

// ── 3. ЛОГИКА ТЕСТИРОВАНИЯ ──
let state = {
  testId: null,
  questions: [],
  current: 0,
  score: 0,
  wrong: 0,
  answered: false,
  timer: null,
  timeLeft: 0,
  startTime: 0,
};

function filterTests(cat, btn) {
  document
    .querySelectorAll(".cat-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".test-card").forEach((card) => {
    card.style.display =
      cat === "all" || card.dataset.cat === cat ? "" : "none";
  });
}

function startTest(id) {
  const t = TESTS[id];
  if (!t) return;
  state = {
    testId: id,
    questions: t.questions,
    current: 0,
    score: 0,
    wrong: 0,
    answered: false,
    timer: null,
    timeLeft: t.time,
    startTime: Date.now(),
  };
  document.getElementById("mTitle").textContent = t.title;
  document.getElementById("resultsScreen").classList.remove("show");
  document.getElementById("questionScreen").style.display = "";
  document.getElementById("testModal").classList.add("open");
  buildDots();
  renderQuestion();
  startTimer();
}

function buildDots() {
  const c = document.getElementById("qDots");
  if (!c) return;
  c.innerHTML = "";
  state.questions.forEach((_, i) => {
    const d = document.createElement("div");
    d.className = "q-dot" + (i === 0 ? " current" : "");
    c.appendChild(d);
  });
}

function updateDots() {
  const dots = document.querySelectorAll(".q-dot");
  dots.forEach((d, i) => {
    d.className = "q-dot";
    if (i < state.current) d.classList.add("done");
    else if (i === state.current) d.classList.add("current");
  });
}

function renderQuestion() {
  const q = state.questions[state.current];
  const total = state.questions.length;
  state.answered = false;

  document.getElementById("qNum").textContent =
    `Вопрос ${state.current + 1} / ${total}`;
  document.getElementById("mSub").textContent =
    `Вопрос ${state.current + 1} из ${total}`;
  document.getElementById("progressFill").style.width =
    (state.current / total) * 100 + "%";
  document.getElementById("qText").textContent = q.q;

  const fb = document.getElementById("feedbackRow");
  fb.className = "feedback-row";
  fb.innerHTML = "";

  document.getElementById("nextBtn").classList.remove("ready");

  const opts = document.getElementById("optionsContainer");
  opts.innerHTML = "";

  const letters = ["A", "B", "C", "D"];
  q.opts.forEach((o, i) => {
    const btn = document.createElement("button");
    btn.className = "opt-btn";
    btn.innerHTML = `<span class="opt-letter">${letters[i]}</span>${o}`;
    btn.onclick = () => selectAnswer(i);
    opts.appendChild(btn);
  });
  updateDots();
}

function selectAnswer(idx) {
  if (state.answered) return;
  state.answered = true;
  const q = state.questions[state.current];
  const btns = document.querySelectorAll(".opt-btn");
  btns.forEach((b) => (b.disabled = true));

  const fb = document.getElementById("feedbackRow");
  const isCorrect = idx === q.ans;

  if (isCorrect) {
    btns[idx].classList.add("correct");
    state.score++;
    fb.className = "feedback-row show ok";
    fb.innerHTML = `<span class="fb-icon">✅</span><span><strong>Верно!</strong> ${q.hint}</span>`;
  } else {
    btns[idx].classList.add("wrong");
    btns[q.ans].classList.add("correct");
    state.wrong++;
    fb.className = "feedback-row show bad";
    fb.innerHTML = `<span class="fb-icon">❌</span><span><strong>Неверно.</strong> ${q.hint}</span>`;
  }
  document.getElementById("nextBtn").classList.add("ready");
}

function skipQuestion() {
  if (!state.answered) {
    state.wrong++;
    state.answered = true;
  }
  nextQuestion();
}

function nextQuestion() {
  if (!state.answered) return;
  state.current++;
  if (state.current >= state.questions.length) {
    showResults();
    return;
  }
  renderQuestion();
}

function showResults() {
  clearInterval(state.timer);
  const pct = Math.round((state.score / state.questions.length) * 100);
  const elapsed = Math.round((Date.now() - state.startTime) / 1000);
  const m = Math.floor(elapsed / 60),
    s = elapsed % 60;

  document.getElementById("questionScreen").style.display = "none";
  document.getElementById("resultsScreen").classList.add("show");
  document.getElementById("resultsScore").innerHTML = `${pct}<sup>%</sup>`;
  document.getElementById("progressFill").style.width = "100%";
  document.getElementById("rsCorrect").textContent = state.score;
  document.getElementById("rsWrong").textContent = state.wrong;
  document.getElementById("rsTime").textContent =
    `${m}:${s.toString().padStart(2, "0")}`;

  const circle = document.getElementById("resultsCircle");
  const deg = Math.round(pct * 3.6);
  circle.style.background = `conic-gradient(${pct >= 70 ? "#22d3a5" : pct >= 40 ? "#fbbf24" : "#ff6b35"} ${deg}deg, rgba(255,255,255,.06) ${deg}deg)`;

  const titles =
    pct >= 90
      ? ["🏆 Отличный результат!", "Вы отлично знаете этот раздел БЖД"]
      : pct >= 70
        ? ["👍 Хороший результат", "Небольшое повторение — и будет отлично"]
        : pct >= 40
          ? ["📚 Нужно повторить", "Изучи теорию и попробуй снова"]
          : ["💪 Не сдавайся!", "Прочитай модуль ещё раз — всё получится"];

  document.getElementById("resultsTitle").textContent = titles[0];
  document.getElementById("resultsSub").textContent = titles[1];

  // 🟢 СОХРАНЕНИЕ БАЛЛОВ В БАЗУ ДАННЫХ 🟢
  const currentUser = localStorage.getItem("currentUser");
  if (currentUser && state.score > 0) {
    const user = JSON.parse(currentUser);
    const earnedPoints = state.score * 50;

    fetch("http://127.0.0.1:3000/api/update-score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: user.name, points: earnedPoints }),
    })
      .then((res) => res.json())
      .then((data) => console.log("Баллы сохранены на сервере:", data))
      .catch((err) => console.error("Ошибка сохранения баллов:", err));
  }
}

function retryTest() {
  startTest(state.testId);
}
function closeModal() {
  clearInterval(state.timer);
  document.getElementById("testModal").classList.remove("open");
}

function startTimer() {
  clearInterval(state.timer);
  updateTimerDisplay();
  state.timer = setInterval(() => {
    state.timeLeft--;
    updateTimerDisplay();
    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      showResults();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(state.timeLeft / 60),
    s = state.timeLeft % 60;
  const el = document.getElementById("timerDisplay");
  if (el) {
    el.textContent = `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    if (state.timeLeft <= 30) el.style.color = "#ff8080";
  }
}

// ── 4. АВТОРИЗАЦИЯ И РЕГИСТРАЦИЯ ──
function switchTab(t) {
  const isReg = t === "reg";
  document.getElementById("tabReg")?.classList.toggle("active", isReg);
  document.getElementById("tabLogin")?.classList.toggle("active", !isReg);

  const formReg = document.getElementById("formReg");
  const formLogin = document.getElementById("formLogin");
  if (formReg) formReg.style.display = isReg ? "" : "none";
  if (formLogin) formLogin.style.display = isReg ? "none" : "";

  const footerNote = document.getElementById("footerNote");
  if (footerNote) {
    footerNote.innerHTML = isReg
      ? 'Уже есть аккаунт? <a href="#" onclick="switchTab(\'login\');return false">Войти</a>'
      : 'Нет аккаунта? <a href="#" onclick="switchTab(\'reg\');return false">Зарегистрироваться</a>';
  }
}

function toggleEye(id, btn) {
  const inp = document.getElementById(id);
  if (!inp) return;
  inp.type = inp.type === "password" ? "text" : "password";
  btn.textContent = inp.type === "password" ? "👁" : "🙈";
}

let agreed = false;
function toggleCheck(id) {
  agreed = !agreed;
  document.getElementById(id)?.classList.toggle("checked", agreed);
}

function setField(inputId, errId, valid) {
  const inp = document.getElementById(inputId);
  const err = document.getElementById(errId);
  if (!inp || !err) return false;
  if (inp.value === "") {
    inp.className = "";
    err.classList.remove("show");
    return null;
  }
  inp.className = valid ? "ok" : "err";
  err.classList.toggle("show", !valid);
  return valid;
}

function validateName() {
  const v = document.getElementById("regName").value.trim();
  return setField(
    "regName",
    "errName",
    v.split(" ").filter(Boolean).length >= 2,
  );
}
function validateEmail() {
  const v = document.getElementById("regEmail").value;
  return setField("regEmail", "errEmail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
}
function validatePass() {
  const v = document.getElementById("regPass").value;
  const len = v.length;
  const colors = ["#ff5050", "#ff5050", "#fbbf24", "#22d3a5"];
  const level = len === 0 ? 0 : len < 4 ? 1 : len < 6 ? 2 : len < 10 ? 3 : 4;
  for (let i = 1; i <= 4; i++) {
    const sb = document.getElementById("sb" + i);
    if (sb)
      sb.style.background =
        i <= level ? colors[level - 1] || colors[3] : "rgba(255,255,255,.08)";
  }
  return setField("regPass", "errPass", len >= 6);
}

async function submitReg() {
  const nameVal = document.getElementById("regName")?.value;
  const emailVal = document.getElementById("regEmail")?.value;
  const passVal = document.getElementById("regPass")?.value;

  if (!nameVal || !emailVal || !passVal) {
    alert("Пожалуйста, заполните все поля!");
    return;
  }

  const btn = document.getElementById("regBtn");
  if (btn) btn.innerHTML = "Загрузка...";

  try {
    const response = await fetch("http://127.0.0.1:3000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: nameVal,
        email: emailVal,
        password: passVal,
      }),
    });

    const data = await response.json();
    if (btn) btn.innerHTML = "Зарегистрироваться →";

    if (!response.ok) {
      alert(data.error || "Ошибка при регистрации");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(data.user));
    alert("Регистрация прошла успешно!");
    window.location.href = "bjd_main.html";
  } catch (error) {
    if (btn) btn.innerHTML = "Зарегистрироваться →";
    console.error("Ошибка регистрации:", error);
    alert("Не удалось связаться с сервером бэкенда");
  }
}

async function submitLogin() {
  const emailVal = document.getElementById("loginEmail")?.value;
  const passVal = document.getElementById("loginPass")?.value;

  if (!emailVal || !passVal) {
    alert("Пожалуйста, заполните все поля");
    return;
  }

  const btn = document.getElementById("loginBtn");
  if (btn) btn.innerHTML = "Загрузка...";

  try {
    const response = await fetch("http://127.0.0.1:3000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: emailVal, password: passVal }),
    });

    const data = await response.json();
    if (btn) btn.innerHTML = "Войти →";

    if (!response.ok) {
      alert(data.error || "Неверные данные для входа");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(data.user));
    alert(`Добро пожаловать, ${data.user.name}!`);
    window.location.href = "bjd_main.html";
  } catch (error) {
    if (btn) btn.innerHTML = "Войти →";
    console.error("Ошибка входа:", error);
    alert("Не удалось связаться с сервером");
  }
}

// ── 5. ДИНАМИЧЕСКИЙ ПРОФИЛЬ В НАВИГАЦИИ ──
function updateNavbarProfile() {
  const currentUser = localStorage.getItem("currentUser");
  const navRight = document.querySelector(".nav-right");

  if (currentUser && navRight) {
    const user = JSON.parse(currentUser);

    const nameParts = user.name.split(" ").filter(Boolean);
    let initials = "";
    if (nameParts.length >= 2) {
      initials = (nameParts[0][0] + nameParts[1][0]).toUpperCase();
    } else if (nameParts.length === 1) {
      initials = nameParts[0].substring(0, 2).toUpperCase();
    } else {
      initials = "??";
    }

    navRight.innerHTML = `
      <div class="nav-user" style="display: flex; align-items: center; gap: 0.8rem; cursor: pointer; padding: 0.2rem 0.6rem; border-radius: 12px; transition: background 0.2s;" onclick="logout()" title="Нажмите, чтобы выйти">
        <div class="nav-avatar" style="width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, #4f6ef7, #22d3a5); display: flex; align-items: center; justify-content: center; font-family: 'Unbounded', sans-serif; font-weight: 700; font-size: 0.85rem; color: #fff; box-shadow: 0 4px 12px rgba(79, 110, 247, 0.3);">
          ${initials}
        </div>
        <span style="font-family: 'Golos Text', sans-serif; font-size: 0.9rem; font-weight: 600; color: var(--text);">
          ${user.name} <span style="font-size: 0.75rem; color: var(--muted); font-weight: 400; margin-left: 4px;">(Выйти)</span>
        </span>
      </div>
    `;
  }
}

function logout() {
  if (confirm("Вы уверены, что хотите выйти?")) {
    localStorage.removeItem("currentUser");
    window.location.reload();
  }
}

// ── 6. СИСТЕМА ДИНАМИЧЕСКОГО РЕЙТИНГА ИЗ БД ──
async function loadLeaderboard() {
  const podiumContainer = document.getElementById("podiumContainer");
  const listContainer = document.getElementById("ratingListContainer");
  if (!podiumContainer || !listContainer) return;

  try {
    const response = await fetch("http://127.0.0.1:3000/api/rating");
    const students = await response.json();

    podiumContainer.innerHTML = "";
    listContainer.innerHTML = "";

    if (students.length === 0) {
      listContainer.innerHTML =
        '<p style="text-align:center; color:var(--muted); padding: 2rem;">Рейтинг пока пуст</p>';
      return;
    }

    const top1 = students[0];
    const top2 = students[1];
    const top3 = students[2];

    if (top2) {
      podiumContainer.innerHTML += `
        <div class="podium-card podium-2">
          <div class="p-rank">2</div>
          <div class="p-avatar" style="background: linear-gradient(135deg, #94a3b8, #64748b);">${top2.name.substring(0, 2).toUpperCase()}</div>
          <div class="p-name">${top2.name}</div>
          <div class="p-score">${top2.score} <span>баллов</span></div>
        </div>`;
    }

    if (top1) {
      podiumContainer.innerHTML += `
        <div class="podium-card podium-1">
          <div class="p-crown">👑</div>
          <div class="p-rank">1</div>
          <div class="p-avatar" style="background: linear-gradient(135deg, #fbbf24, #f59e0b);">${top1.name.substring(0, 2).toUpperCase()}</div>
          <div class="p-name">${top1.name}</div>
          <div class="p-score">${top1.score} <span>баллов</span></div>
        </div>`;
    }

    if (top3) {
      podiumContainer.innerHTML += `
        <div class="podium-card podium-3">
          <div class="p-rank">3</div>
          <div class="p-avatar" style="background: linear-gradient(135deg, #d97706, #b45309);">${top3.name.substring(0, 2).toUpperCase()}</div>
          <div class="p-name">${top3.name}</div>
          <div class="p-score">${top3.score} <span>баллов</span></div>
        </div>`;
    }

    const remainder = students.slice(3);
    remainder.forEach((student, index) => {
      const rank = index + 4;
      listContainer.innerHTML += `
        <div class="rating-item">
          <div class="r-rank">${rank}</div>
          <div class="r-user">
            <div class="r-avatar">${student.name.substring(0, 2).toUpperCase()}</div>
            <div class="r-info">
              <div class="r-name">${student.name}</div>
              ${student.badge ? `<div class="r-badges">${student.badge}</div>` : ""}
            </div>
          </div>
          <div class="r-score">${student.score} <span>баллов</span></div>
        </div>`;
    });
  } catch (error) {
    console.error("Ошибка при получении рейтинга с сервера:", error);
    listContainer.innerHTML =
      '<p style="text-align:center; color:var(--red); padding: 2rem;">Не удалось загрузить данные рейтинга</p>';
  }
}
// ── ЛОГИКА РАСКРЫТИЯ УЧЕБНЫХ МОДУЛЕЙ (АККОРДЕОН) ──
function toggleModule(headerEl) {
  const card = headerEl.parentElement;

  // Этот блок автоматически закрывает другие темы, когда ты открываешь новую
  document.querySelectorAll(".module-card").forEach((c) => {
    if (c !== card) c.classList.remove("open");
  });

  // Открываем или закрываем ту карточку, на которую кликнули
  card.classList.toggle("open");
}
