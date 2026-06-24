//  ИНИЦИАЛИЗАЦИЯ И ОБРАБОТЧИКИ
document.addEventListener("DOMContentLoaded", () => {
  updateNavbarProfile();
  if ($("ratingListContainer")) loadLeaderboard();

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
  $$(".reveal").forEach((el) => io.observe(el));

  setTimeout(() => {
    if ($("heroBar")) $("heroBar").style.width = "72%";
  }, 1200);

  $$(".tc-fill").forEach((el) => {
    const w = el.style.width;
    el.style.width = "0";
    setTimeout(() => (el.style.width = w), 300);
  });
});

const trackMouse = (e, el) => {
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
  el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
};

// ДАННЫЕ ДЛЯ ТЕСТИРОВАНИЯ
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

//  ЛОГИКА ТЕСТИРОВАНИЯ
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

const filterTests = (cat, btn) => {
  $$(".cat-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  $$(".test-card").forEach(
    (card) =>
      (card.style.display =
        cat === "all" || card.dataset.cat === cat ? "" : "none"),
  );
};

const startTest = (id) => {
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

  $("mTitle").textContent = t.title;
  $("resultsScreen").classList.remove("show");
  $("questionScreen").style.display = "";
  $("testModal").classList.add("open");

  if ($("qDots"))
    $("qDots").innerHTML = state.questions
      .map((_, i) => `<div class="q-dot ${i === 0 ? "current" : ""}"></div>`)
      .join("");
  renderQuestion();
  startTimer();
};

const updateDots = () => {
  $$(".q-dot").forEach(
    (d, i) =>
      (d.className = `q-dot ${i < state.current ? "done" : i === state.current ? "current" : ""}`),
  );
};
const $ = (id) => document.getElementById(id);
const $$ = (sel) => document.querySelectorAll(sel);
const renderQuestion = () => {
  const { questions, current } = state;
  const q = questions[current],
    total = questions.length;
  state.answered = false;

  $("qNum").textContent = `Вопрос ${current + 1} / ${total}`;
  $("mSub").textContent = `Вопрос ${current + 1} из ${total}`;
  $("progressFill").style.width = `${(current / total) * 100}%`;
  $("qText").textContent = q.q;

  $("feedbackRow").className = "feedback-row";
  $("feedbackRow").innerHTML = "";
  $("nextBtn").classList.remove("ready");

  const letters = ["A", "B", "C", "D"];
  $("optionsContainer").innerHTML = q.opts
    .map(
      (o, i) =>
        `<button class="opt-btn" onclick="selectAnswer(${i})"><span class="opt-letter">${letters[i]}</span>${o}</button>`,
    )
    .join("");

  updateDots();
};

const selectAnswer = (idx) => {
  if (state.answered) return;
  state.answered = true;
  const q = state.questions[state.current];
  const btns = $$(".opt-btn");

  btns.forEach((b) => (b.disabled = true));

  const isCorrect = idx === q.ans;
  btns[idx].classList.add(isCorrect ? "correct" : "wrong");
  if (!isCorrect) btns[q.ans].classList.add("correct");

  isCorrect ? state.score++ : state.wrong++;

  $("feedbackRow").className = `feedback-row show ${isCorrect ? "ok" : "bad"}`;
  $("feedbackRow").innerHTML =
    `<span class="fb-icon">${isCorrect ? "✅" : "❌"}</span><span><strong>${isCorrect ? "Верно!" : "Неверно."}</strong> ${q.hint}</span>`;
  $("nextBtn").classList.add("ready");
};

const skipQuestion = () => {
  if (!state.answered) {
    state.wrong++;
    state.answered = true;
  }
  nextQuestion();
};

const nextQuestion = () => {
  if (!state.answered) return;
  if (++state.current >= state.questions.length) showResults();
  else renderQuestion();
};

const showResults = () => {
  clearInterval(state.timer);
  const pct = Math.round((state.score / state.questions.length) * 100);
  const elapsed = Math.round((Date.now() - state.startTime) / 1000);

  $("questionScreen").style.display = "none";
  $("resultsScreen").classList.add("show");
  $("resultsScore").innerHTML = `${pct}<sup>%</sup>`;
  $("progressFill").style.width = "100%";
  $("rsCorrect").textContent = state.score;
  $("rsWrong").textContent = state.wrong;
  $("rsTime").textContent =
    `${Math.floor(elapsed / 60)}:${(elapsed % 60).toString().padStart(2, "0")}`;

  const color = pct >= 70 ? "#22d3a5" : pct >= 40 ? "#fbbf24" : "#ff6b35";
  const deg = Math.round(pct * 3.6);
  $("resultsCircle").style.background =
    `conic-gradient(${color} ${deg}deg, rgba(255,255,255,.06) ${deg}deg)`;

  const [title, sub] =
    pct >= 90
      ? ["🏆 Отличный результат!", "Вы отлично знаете этот раздел БЖД"]
      : pct >= 70
        ? ["👍 Хороший результат", "Небольшое повторение — и будет отлично"]
        : pct >= 40
          ? ["📚 Нужно повторить", "Изучи теорию и попробуй снова"]
          : ["💪 Не сдавайся!", "Прочитай модуль ещё раз — всё получится"];

  $("resultsTitle").textContent = title;
  $("resultsSub").textContent = sub;

  const currentUser = localStorage.getItem("currentUser");
  if (currentUser && state.score > 0) {
    fetch("http://127.0.0.1:3000/api/update-score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: JSON.parse(currentUser).name,
        points: state.score * 50,
      }),
    }).catch((err) => console.error("Ошибка сохранения баллов:", err));
  }
};

const retryTest = () => startTest(state.testId);
const closeModal = () => {
  clearInterval(state.timer);
  $("testModal").classList.remove("open");
};

const startTimer = () => {
  clearInterval(state.timer);
  updateTimerDisplay();
  state.timer = setInterval(() => {
    if (--state.timeLeft <= 0) {
      clearInterval(state.timer);
      showResults();
    } else updateTimerDisplay();
  }, 1000);
};

const updateTimerDisplay = () => {
  const el = $("timerDisplay");
  if (!el) return;
  el.textContent = `${Math.floor(state.timeLeft / 60)
    .toString()
    .padStart(2, "0")}:${(state.timeLeft % 60).toString().padStart(2, "0")}`;
  if (state.timeLeft <= 30) el.style.color = "#ff8080";
};

// ── 4. АВТОРИЗАЦИЯ И РЕГИСТРАЦИЯ ──
const switchTab = (t) => {
  const isReg = t === "reg";
  $("tabReg")?.classList.toggle("active", isReg);
  $("tabLogin")?.classList.toggle("active", !isReg);
  if ($("formReg")) $("formReg").style.display = isReg ? "" : "none";
  if ($("formLogin")) $("formLogin").style.display = isReg ? "none" : "";
  if ($("footerNote"))
    $("footerNote").innerHTML = isReg
      ? 'Уже есть аккаунт? <a href="#" onclick="switchTab(\'login\');return false">Войти</a>'
      : 'Нет аккаунта? <a href="#" onclick="switchTab(\'reg\');return false">Зарегистрироваться</a>';
};

const toggleEye = (id, btn) => {
  const inp = $(id);
  if (!inp) return;
  inp.type = inp.type === "password" ? "text" : "password";
  btn.textContent = inp.type === "password" ? "👁" : "🙈";
};

let agreed = false;
const toggleCheck = (id) => {
  agreed = !agreed;
  $(id)?.classList.toggle("checked", agreed);
};

const setField = (inputId, errId, valid) => {
  const inp = $(inputId),
    err = $(errId);
  if (!inp || !err) return false;
  if (!inp.value) {
    inp.className = "";
    err.classList.remove("show");
    return null;
  }
  inp.className = valid ? "ok" : "err";
  err.classList.toggle("show", !valid);
  return valid;
};

const validateName = () =>
  setField(
    "regName",
    "errName",
    $("regName").value.trim().split(" ").filter(Boolean).length >= 2,
  );
const validateEmail = () =>
  setField(
    "regEmail",
    "errEmail",
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("regEmail").value),
  );
const validatePass = () => {
  const len = $("regPass").value.length;
  const level = len < 4 ? (len ? 1 : 0) : len < 6 ? 2 : len < 10 ? 3 : 4;
  const colors = ["#ff5050", "#ff5050", "#fbbf24", "#22d3a5"];
  for (let i = 1; i <= 4; i++) {
    if ($(`sb${i}`))
      $(`sb${i}`).style.background =
        i <= level ? colors[level - 1] || colors[3] : "rgba(255,255,255,.08)";
  }
  return setField("regPass", "errPass", len >= 6);
};

const handleAuth = async (url, payload, btnId, successMsg) => {
  const btn = $(btnId);
  const origText = btn ? btn.innerHTML : "";
  if (btn) btn.innerHTML = "Загрузка...";

  try {
    const res = await fetch(`http://127.0.0.1:3000/api/${url}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (btn) btn.innerHTML = origText;

    if (!res.ok) return alert(data.error || "Ошибка");

    localStorage.setItem("currentUser", JSON.stringify(data.user));
    alert(successMsg || `Добро пожаловать, ${data.user.name}!`);
    window.location.href = "bjd_main.html";
  } catch (err) {
    if (btn) btn.innerHTML = origText;
    console.error(err);
    alert("Не удалось связаться с сервером");
  }
};

const submitReg = () => {
  const name = $("regName")?.value,
    email = $("regEmail")?.value,
    pass = $("regPass")?.value;
  if (!name || !email || !pass) return alert("Пожалуйста, заполните все поля!");
  handleAuth(
    "register",
    { name, email, password: pass },
    "regBtn",
    "Регистрация прошла успешно!",
  );
};

const submitLogin = () => {
  const email = $("loginEmail")?.value,
    pass = $("loginLogin")?.value || $("loginPass")?.value;
  if (!email || !pass) return alert("Пожалуйста, заполните все поля");
  handleAuth("login", { email, password: pass }, "loginBtn");
};

// ДИНАМИЧЕСКИЙ ПРОФИЛЬ В НАВИГАЦИИ
const updateNavbarProfile = () => {
  const userStr = localStorage.getItem("currentUser");
  const navRight = document.querySelector(".nav-right");

  if (userStr && navRight) {
    const { name } = JSON.parse(userStr);
    const parts = name.split(" ").filter(Boolean);
    const initials =
      parts.length > 1
        ? (parts[0][0] + parts[1][0]).toUpperCase()
        : parts.length
          ? parts[0].substring(0, 2).toUpperCase()
          : "??";

    navRight.innerHTML = `
      <div class="nav-user" style="display: flex; align-items: center; gap: 0.8rem; cursor: pointer; padding: 0.2rem 0.6rem; border-radius: 12px; transition: background 0.2s;" onclick="logout()" title="Нажмите, чтобы выйти">
        <div class="nav-avatar" style="width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, #4f6ef7, #22d3a5); display: flex; align-items: center; justify-content: center; font-family: 'Unbounded', sans-serif; font-weight: 700; font-size: 0.85rem; color: #fff; box-shadow: 0 4px 12px rgba(79, 110, 247, 0.3);">
          ${initials}
        </div>
        <span style="font-family: 'Golos Text', sans-serif; font-size: 0.9rem; font-weight: 600; color: var(--text);">
          ${name} <span style="font-size: 0.75rem; color: var(--muted); font-weight: 400; margin-left: 4px;">(Выйти)</span>
        </span>
      </div>
    `;
  }
};

const logout = () => {
  if (confirm("Вы уверены, что хотите выйти?")) {
    localStorage.removeItem("currentUser");
    window.location.reload();
  }
};

//  ДИНАМИЧЕСКОГО РЕЙТИНГА ИЗ БД
const loadLeaderboard = async () => {
  const podium = $("podiumContainer"),
    list = $("ratingListContainer");
  if (!podium || !list) return;

  try {
    const res = await fetch("http://127.0.0.1:3000/api/rating");
    const students = await res.json();
    podium.innerHTML = list.innerHTML = "";

    if (!students.length) {
      list.innerHTML =
        '<p style="text-align:center; color:var(--muted); padding: 2rem;">Рейтинг пока пуст</p>';
      return;
    }

    const getAvatar = (name) => name.substring(0, 2).toUpperCase();
    const [t1, t2, t3] = students;

    if (t2)
      podium.innerHTML += `<div class="podium-card podium-2"><div class="p-rank">2</div><div class="p-avatar" style="background: linear-gradient(135deg, #94a3b8, #64748b);">${getAvatar(t2.name)}</div><div class="p-name">${t2.name}</div><div class="p-score">${t2.score} <span>баллов</span></div></div>`;
    if (t1)
      podium.innerHTML += `<div class="podium-card podium-1"><div class="p-crown">👑</div><div class="p-rank">1</div><div class="p-avatar" style="background: linear-gradient(135deg, #fbbf24, #f59e0b);">${getAvatar(t1.name)}</div><div class="p-name">${t1.name}</div><div class="p-score">${t1.score} <span>баллов</span></div></div>`;
    if (t3)
      podium.innerHTML += `<div class="podium-card podium-3"><div class="p-rank">3</div><div class="p-avatar" style="background: linear-gradient(135deg, #d97706, #b45309);">${getAvatar(t3.name)}</div><div class="p-name">${t3.name}</div><div class="p-score">${t3.score} <span>баллов</span></div></div>`;

    list.innerHTML = students
      .slice(3)
      .map(
        (s, i) => `
      <div class="rating-item">
        <div class="r-rank">${i + 4}</div>
        <div class="r-user">
          <div class="r-avatar">${getAvatar(s.name)}</div>
          <div class="r-info">
            <div class="r-name">${s.name}</div>
            ${s.badge ? `<div class="r-badges">${s.badge}</div>` : ""}
          </div>
        </div>
        <div class="r-score">${s.score} <span>баллов</span></div>
      </div>`,
      )
      .join("");
  } catch (error) {
    list.innerHTML =
      '<p style="text-align:center; color:var(--red); padding: 2rem;">Не удалось загрузить данные рейтинга</p>';
  }
};

//  ЛОГИКА РАСКРЫТИЯ УЧЕБНЫХ МОДУЛЕЙ
const toggleModule = (headerEl) => {
  const card = headerEl.parentElement;
  $$(".module-card").forEach((c) => {
    if (c !== card) c.classList.remove("open");
  });
  card.classList.toggle("open");
};
