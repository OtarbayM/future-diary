// ==========================================================================
// Данные предков
// ==========================================================================
const ANCESTORS = [
    {
        id: "great-grandfather",
        name: "Иван Петрович",
        emoji: "👴",
        years: "1920 – 1995",
        relation: "Прадед",
        cardClass: "gold-card",
        avatarBg: "rgba(245,196,83,.1)",
        bio: "Родился в небольшом селе под Самарой. Прошел Великую Отечественную войну, был ранен под Варшавой. После войны работал кузнецом, вырастил четверых детей. Любил петь народные песни и разводить пчел.",
        quote: "Жизнь — это величайший дар. Не растрачивай её на ненависть.",
        letter: {
            locked: false,
            text: "Здравствуй, мой далекий потомок! Я пишу это короткое письмо в окопе под Варшавой, осенью сорок четвертого. Мне всего 24 года. Вокруг грохот, но на душе странное спокойствие.\n\nЯ не знаю, выживу ли завтра, увижу ли свою новорожденную дочку. Но я хочу сказать тебе одно: жизнь — это величайший дар. Не растрачивай её на ненависть и мелочные обиды. Люби свою землю, береги людей вокруг и никогда не теряй надежду.\n\nЕсли ты читаешь это — значит, мы победили, и ты живешь под мирным небом. Улыбнись за меня.",
            signature: "Твой прадед Иван, октябрь 1944 года"
        }
    },
    {
        id: "great-grandmother",
        name: "Мария Семёновна",
        emoji: "👵",
        years: "1924 – 2001",
        relation: "Прабабушка",
        cardClass: "pink-card",
        avatarBg: "rgba(244,114,182,.1)",
        bio: "Уроженка Казани. В войну работала медсестрой в эвакогоспитале. Была удостоена медали «За доблестный труд». Всю жизнь посвятила семье, замечательно готовила, знала множество старинных рецептов.",
        quote: "Семья — это корни. Без корней даже самое высокое дерево падет.",
        letter: {
            locked: false,
            text: "Дорогой мой правнук или правнучка, не знаю даже, как тебя зовут. Но сердцем чувствую — ты где-то есть, и когда-нибудь прочтёшь эти строки.\n\nЯ прожила долгую и непростую жизнь. Пережила войну, голод, потери. Но я никогда не переставала верить в доброту людей. Даже в самые тёмные времена находился кто-то, кто протягивал руку помощи.\n\nПомни: счастье не в деньгах и не в славе. Счастье — это когда вечером за столом собирается семья, и всем тепло.",
            signature: "С любовью через годы, твоя прабабушка Мария"
        }
    },
    {
        id: "grandfather",
        name: "Михаил Иванович",
        emoji: "🧓",
        years: "1946 – настоящее время",
        relation: "Дедушка",
        cardClass: "gold-card",
        avatarBg: "rgba(245,196,83,.1)",
        bio: "Инженер-механик, всю жизнь проработал на заводе. Любитель шахмат и рыбалки. В молодости играл на гитаре. Объехал весь Советский Союз в командировках. Человек прямой и честный.",
        quote: "Без мечты и риска жизнь становится серой. Не бойся начинать с нуля.",
        letter: {
            locked: false,
            text: "Привет из 1976 года! Мне сегодня исполнилось 30 лет. Мы отметили это на даче, пели песни под гитару, и я весь вечер думал о будущем.\n\nКаким будет XXI век? Летают ли уже пассажирские ракеты на Марс? Наверное, у вас там роботы делают всю работу, а люди занимаются только искусством и наукой.\n\nНо больше всего мне интересно: сохранил ли ты нашу семейную тягу к приключениям? Стабильность — это хорошо, но без мечты жизнь становится серой. Не бойся менять профессию, переезжать и начинать с нуля.\n\nЯ верю в тебя.",
            signature: "Твой дед Михаил, 1976 год"
        }
    },
    {
        id: "grandmother",
        name: "Анна Николаевна",
        emoji: "👩‍🦳",
        years: "1948 – 2018",
        relation: "Бабушка",
        cardClass: "pink-card",
        avatarBg: "rgba(244,114,182,.1)",
        bio: "Учительница русского языка и литературы с 35-летним стажем. Обожала Чехова и Толстого. Воспитала сотни учеников, многие из которых до сих пор вспоминают её с теплотой. Писала стихи.",
        quote: "Книги — это машины времени. Читай — и ты будешь жить несколько жизней одновременно.",
        letter: {
            locked: false,
            text: "Мой дорогой, когда ты будешь читать это письмо, меня уже давно не будет рядом. Но слова остаются.\n\nЯ всю жизнь верила, что образование — это единственное, что нельзя отнять. Учись не ради диплома, а ради того, чтобы понимать мир глубже. Читай настоящую литературу — она научит тебя сочувствию.\n\nИ ещё одно: не бойся говорить близким, что любишь их. Прямо сейчас. Не завтра. Прямо сейчас.",
            signature: "Твоя бабушка Анна, с любовью"
        }
    },
    {
        id: "father",
        name: "Дмитрий Михайлович",
        emoji: "👨",
        years: "1971 – настоящее время",
        relation: "Отец",
        cardClass: "purple-card",
        avatarBg: "rgba(139,92,246,.1)",
        bio: "Предприниматель. Начинал с нуля в 90-е, пережил несколько кризисов. Увлекается фотографией и походами в горы. Человек, который верит, что любую проблему можно решить, если не сдаваться.",
        quote: "Ошибаться — это нормально. Главное — подниматься и идти дальше.",
        letter: {
            locked: false,
            text: "Лёшка, привет! Тебе сегодня исполнился ровно один год, ты сделал свои первые три шага и упал прямо в мамин пирог. Мы смеялись до слёз.\n\nА я поймал себя на мысли, что мне страшно. Мне 31 год, я пытаюсь строить бизнес и постоянно боюсь: смогу ли обеспечить тебя? Стану ли хорошим примером?\n\nЕсли у тебя сейчас трудный период, знай: твой отец тоже сомневался во всём, ошибался и спотыкался. Ошибаться — это нормально. Главное — подниматься и идти дальше.\n\nЯ горжусь тобой. Уже сейчас. Ещё до того, как ты сделал что-то великое.",
            signature: "Твой батя, 2002 г."
        }
    },
    {
        id: "mother",
        name: "Елена Сергеевна",
        emoji: "👩",
        years: "1974 – настоящее время",
        relation: "Мать",
        cardClass: "pink-card",
        avatarBg: "rgba(244,114,182,.1)",
        bio: "Врач-педиатр. Посвятила жизнь заботе о детях. Любит садоводство, акварель и путешествия. Её пациенты и их родители до сих пор звонят поблагодарить спустя годы.",
        quote: "Моя любовь всегда с тобой, она защищает тебя сквозь время.",
        letter: {
            locked: false,
            text: "Алёшенька, мой дорогой мальчик. Пишу это прямо в роддоме, на третий день после твоего рождения. Ты такой крошечный, смешно морщишь носик во сне.\n\nЯ смотрю на тебя и плачу от счастья. Мир сейчас такой неспокойный, но для меня вся вселенная сжалась до размеров твоей крохотной ручки.\n\nЯ обещаю сделать всё, чтобы ты вырос добрым, сильным и честным человеком. Где бы ты ни был через 20, 30 или 50 лет — помни: моя любовь всегда с тобой, она защищает тебя сквозь время.",
            signature: "Твоя мама, июль 2001 года"
        }
    }
];

// Краткие справки для тултипа дерева
const TREE_TOOLTIP_DATA = {
    "great-grandfather": {
        emoji: "👴",
        name: "Иван Петрович",
        years: "1920–1995",
        quote: "«Люби свою землю и никогда не теряй надежду»"
    },
    "great-grandmother": {
        emoji: "👵",
        name: "Мария Семёновна",
        years: "1924–2001",
        quote: "«Счастье — когда за столом собирается семья»"
    },
    "grandfather": {
        emoji: "🧓",
        name: "Михаил Иванович",
        years: "род. 1946",
        quote: "«Без мечты жизнь становится серой»"
    },
    "grandmother": {
        emoji: "👩‍🦳",
        name: "Анна Николаевна",
        years: "1948–2018",
        quote: "«Книги — это машины времени»"
    },
    "father": {
        emoji: "👨",
        name: "Дмитрий Михайлович",
        years: "род. 1971",
        quote: "«Ошибаться нормально. Главное — подниматься»"
    },
    "mother": {
        emoji: "👩",
        name: "Елена Сергеевна",
        years: "род. 1974",
        quote: "«Моя любовь защищает тебя сквозь время»"
    }
};

// ИИ ответы (умные шаблоны по ключевым словам)
const AI_RESPONSES = {
    happy:      ["Как здорово слышать это! Что именно сделало вас счастливым сегодня? Запишите эту деталь — будущее вы скажет спасибо.", "Радость — это важно фиксировать. Что стало причиной этого ощущения?"],
    sad:        ["Грусть — это тоже часть жизни, и она заслуживает внимания. Хотите рассказать подробнее, что происходит?", "Вы не одни. Ваш прадед тоже писал о грусти — и всё же нашёл силы идти вперёд. Что сейчас тяжелее всего?"],
    anxious:    ["Тревога часто говорит нам о том, что нам важно. Чего именно вы боитесь потерять или не успеть?", "Попробуйте описать тревогу как образ. Это помогает её «выпустить». На что она похожа?"],
    lonely:     ["Одиночество бывает разным. Иногда это тишина, которая нужна. Но иногда — знак, что пора протянуть руку. Кому бы вы хотели написать прямо сейчас?", "Ваши предки тоже переживали одиночество. Дед Михаил часто бывал в командировках и скучал по семье. Вы чувствуете себя оторванным от близких?"],
    angry:      ["Злость — это сигнал. Обычно за ней стоит что-то важное: обида, несправедливость, ощущение бессилия. Что именно вас задело?", "Позвольте себе злиться — это честно. Но потом спросите: что именно нарушено, и что можно с этим сделать?"],
    grateful:   ["Благодарность — это одна из самых целительных эмоций. За что конкретно вы благодарны? Напишите три вещи.", "Прекрасно! Запишите это подробнее — это послание, которое ваши потомки будут перечитывать с теплом."],
    dream:      ["Мечты важно записывать — иначе они растворяются. Расскажите подробнее. Что именно вы хотите, и почему это важно для вас?", "Это вдохновляет! Ваши предки тоже мечтали. Дед Михаил в 30 лет представлял, каким будет XXI век. Что вы представляете о будущем?"],
    future:     ["Вы думаете о будущем — это глубоко. Что вас притягивает в нём, а что пугает?", "Интересно! Расскажите подробнее, каким вы видите себя через 10 лет?"],
    family:     ["Семья — это наши корни. Что вас связывает с ней сильнее всего?", "Прочитайте письма ваших предков в разделе «Семейное Эхо» — они могут ответить на многие вопросы."],
    default:    [
        "Продолжайте, я слушаю. Что ещё вы хотите сказать об этом?",
        "Интересная мысль. А если бы вы объясняли это своему ребёнку через 20 лет — как бы вы это описали?",
        "Запишите это в дневник — эти мысли важны. Иногда мы понимаем себя, только увидев свои слова на бумаге.",
        "Как вы думаете, что посоветовал бы вам ваш дед или отец в этой ситуации?",
        "Это стоит сохранить. Ваши потомки однажды прочтут эти строки и лучше поймут, каким был их предок."
    ]
};

// ==========================================================================
// Состояние приложения
// ==========================================================================
let pinInput = "";
const CORRECT_PIN = "1234";
let diaryEntries = JSON.parse(localStorage.getItem("fd_diary_entries") || "[]");
let selectedMood = "reflective";
let currentAncestorId = null;

// ==========================================================================
// Инициализация
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // Генерируем звезды в фоне
    generateStars();

    // PIN клавиатура
    initPinKeyboard();

    // Навигация
    initNavigation();

    // Дата в дневнике
    document.getElementById("diary-today-date").textContent = formatDate(new Date());

    // Настроение
    initMoodSelector();

    // Дневник
    initDiary();

    // ИИ-чат
    initAIChat();

    // Семейное Эхо
    renderAncestors();

    // Модальное окно предка
    document.getElementById("modal-ancestor-close").addEventListener("click", () => {
        document.getElementById("modal-ancestor").classList.remove("open");
    });
    document.getElementById("modal-ancestor").addEventListener("click", (e) => {
        if (e.target === e.currentTarget) e.currentTarget.classList.remove("open");
    });

    // Рендерим архив дневника
    renderDiaryEntries();

    // Кнопки блокировки
    document.querySelectorAll(".btn-lock, #btn-lock-app, #btn-lock-app-2, #btn-lock-app-3").forEach(btn => {
        btn.addEventListener("click", lockApp);
    });
});

// ==========================================================================
// Звездный фон (генерация через JS)
// ==========================================================================
function generateStars() {
    const container = document.getElementById("bg-stars");
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 120; i++) {
        const star = document.createElement("div");
        const size = Math.random() * 2.5 + 0.5;
        Object.assign(star.style, {
            position: "absolute",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${size}px`,
            height: `${size}px`,
            background: `rgba(255,255,255,${Math.random() * 0.7 + 0.3})`,
            borderRadius: "50%",
            animation: `twinkle ${Math.random() * 5 + 3}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 4}s`
        });
        fragment.appendChild(star);
    }
    container.appendChild(fragment);
}

// ==========================================================================
// PIN-экран
// ==========================================================================
function initPinKeyboard() {
    const keys = document.querySelectorAll(".pin-key[data-num]");
    const delBtn = document.getElementById("pin-del");

    keys.forEach(key => {
        key.addEventListener("click", () => {
            if (pinInput.length < 4) {
                pinInput += key.getAttribute("data-num");
                updatePinDots();
                if (pinInput.length === 4) {
                    setTimeout(checkPin, 200);
                }
            }
        });
    });

    delBtn.addEventListener("click", () => {
        pinInput = pinInput.slice(0, -1);
        updatePinDots();
        clearPinError();
    });
}

function updatePinDots() {
    for (let i = 0; i < 4; i++) {
        const dot = document.getElementById(`dot-${i}`);
        dot.classList.toggle("filled", i < pinInput.length);
        dot.classList.remove("error");
    }
}

function checkPin() {
    if (pinInput === CORRECT_PIN) {
        const lockScreen = document.getElementById("lock-screen");
        lockScreen.style.transition = "opacity .5s ease, transform .5s ease";
        lockScreen.style.opacity = "0";
        lockScreen.style.transform = "scale(1.05)";
        setTimeout(() => {
            lockScreen.classList.add("hidden");
            showScreen("home-screen");
        }, 500);
    } else {
        // Ошибка
        for (let i = 0; i < 4; i++) {
            document.getElementById(`dot-${i}`).classList.add("error");
        }
        const errEl = document.getElementById("pin-error");
        errEl.classList.remove("hidden");
        setTimeout(() => {
            pinInput = "";
            updatePinDots();
            clearPinError();
        }, 1200);
    }
}

function clearPinError() {
    document.getElementById("pin-error").classList.add("hidden");
}

function lockApp() {
    pinInput = "";
    updatePinDots();
    clearPinError();
    const lockScreen = document.getElementById("lock-screen");
    lockScreen.style.opacity = "0";
    lockScreen.style.transform = "scale(1.05)";
    lockScreen.classList.remove("hidden");
    setTimeout(() => {
        lockScreen.style.transition = "opacity .4s ease, transform .4s ease";
        lockScreen.style.opacity = "1";
        lockScreen.style.transform = "scale(1)";
    }, 10);
    // Скрываем все экраны
    document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
}

// ==========================================================================
// Навигация между экранами
// ==========================================================================
function initNavigation() {
    document.querySelectorAll(".nav-tab[data-screen]").forEach(tab => {
        tab.addEventListener("click", () => {
            const screen = tab.getAttribute("data-screen");
            goToScreen(screen);
        });
    });
}

function goToScreen(screenId) {
    document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
    document.getElementById(screenId).classList.remove("hidden");
    // Обновляем активный таб во всех навбарах
    document.querySelectorAll(".nav-tab[data-screen]").forEach(tab => {
        tab.classList.toggle("active", tab.getAttribute("data-screen") === screenId);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showScreen(screenId) {
    goToScreen(screenId);
}

// ==========================================================================
// Главный экран: тултип на дереве
// ==========================================================================
function highlightAncestor(id) {
    const data = TREE_TOOLTIP_DATA[id];
    if (!data) return;

    document.getElementById("tt-photo").textContent = data.emoji;
    document.getElementById("tt-name").textContent = data.name;
    document.getElementById("tt-years").textContent = data.years;
    document.getElementById("tt-quote").textContent = data.quote;

    document.getElementById("tree-tooltip").classList.remove("hidden");
}

function hideTooltip() {
    document.getElementById("tree-tooltip").classList.add("hidden");
}

// ==========================================================================
// Настроение в дневнике
// ==========================================================================
function initMoodSelector() {
    const pills = document.querySelectorAll(".mood-pill");
    pills.forEach(pill => {
        pill.addEventListener("click", () => {
            pills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            selectedMood = pill.getAttribute("data-mood");
        });
    });
}

// ==========================================================================
// Дневник
// ==========================================================================
function initDiary() {
    const textarea = document.getElementById("diary-textarea");
    const charCount = document.getElementById("char-count");
    const saveBtn = document.getElementById("btn-save-entry");

    textarea.addEventListener("input", () => {
        charCount.textContent = textarea.value.length;
    });

    saveBtn.addEventListener("click", () => {
        const text = textarea.value.trim();
        if (!text) {
            showToast("Напишите хотя бы несколько слов...", "⚠️");
            return;
        }

        const entry = {
            id: Date.now(),
            date: new Date().toISOString(),
            text: text,
            mood: selectedMood
        };

        diaryEntries.unshift(entry);
        localStorage.setItem("fd_diary_entries", JSON.stringify(diaryEntries));

        textarea.value = "";
        charCount.textContent = "0";
        renderDiaryEntries();
        showToast("Запись сохранена в вашем личном архиве 🔒");
    });
}

function renderDiaryEntries() {
    const container = document.getElementById("diary-entries-list");
    if (!diaryEntries.length) {
        container.innerHTML = `<div class="no-entries glass-panel">
            <i class="fa-solid fa-feather-pointed"></i>
            <p>Ваши записи появятся здесь. Начните вести дневник прямо сейчас!</p>
        </div>`;
        return;
    }

    const moodNames = {
        happy: "😊 Радость", sad: "😔 Грусть",
        reflective: "🤔 Раздумья", anxious: "😰 Тревога", grateful: "🙏 Благодарность"
    };

    container.innerHTML = diaryEntries.map(entry => `
        <div class="entry-card glass-panel">
            <div class="entry-card-date">${formatDate(new Date(entry.date))}</div>
            <p class="entry-card-text">${escapeHtml(entry.text)}</p>
            <div class="entry-card-mood">${moodNames[entry.mood] || ""}</div>
        </div>
    `).join("");
}

// ==========================================================================
// ИИ-чат
// ==========================================================================
function initAIChat() {
    const sendBtn = document.getElementById("btn-ai-send");
    const analyzeBtn = document.getElementById("btn-ai-analyze");
    const input = document.getElementById("ai-user-input");

    sendBtn.addEventListener("click", handleAISend);
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") handleAISend();
    });

    analyzeBtn.addEventListener("click", () => {
        const text = document.getElementById("diary-textarea").value.trim();
        if (!text) {
            showToast("Сначала напишите что-нибудь в дневнике", "💡");
            return;
        }
        addUserMessage(`Проанализируй мою запись: "${text.slice(0, 100)}${text.length > 100 ? "..." : ""}"`);
        showAITyping();
        setTimeout(() => {
            removeTyping();
            const response = getAIResponse(text);
            addBotMessage(response);
        }, 1500);
    });
}

function handleAISend() {
    const input = document.getElementById("ai-user-input");
    const text = input.value.trim();
    if (!text) return;
    input.value = "";

    addUserMessage(text);
    showAITyping();

    setTimeout(() => {
        removeTyping();
        const response = getAIResponse(text);
        addBotMessage(response);
    }, 1200 + Math.random() * 800);
}

function getAIResponse(text) {
    const lower = text.toLowerCase();
    if (lower.includes("счастли") || lower.includes("радост") || lower.includes("весел")) return pick(AI_RESPONSES.happy);
    if (lower.includes("грустн") || lower.includes("плохо") || lower.includes("уныни")) return pick(AI_RESPONSES.sad);
    if (lower.includes("тревог") || lower.includes("страшн") || lower.includes("боюс")) return pick(AI_RESPONSES.anxious);
    if (lower.includes("одинок") || lower.includes("никого")) return pick(AI_RESPONSES.lonely);
    if (lower.includes("злюс") || lower.includes("злой") || lower.includes("бесит")) return pick(AI_RESPONSES.angry);
    if (lower.includes("благодар") || lower.includes("спасибо") || lower.includes("призна")) return pick(AI_RESPONSES.grateful);
    if (lower.includes("мечт") || lower.includes("хочу") || lower.includes("мечтаю")) return pick(AI_RESPONSES.dream);
    if (lower.includes("будущ") || lower.includes("завтра") || lower.includes("через год")) return pick(AI_RESPONSES.future);
    if (lower.includes("семь") || lower.includes("родит") || lower.includes("дет")) return pick(AI_RESPONSES.family);
    return pick(AI_RESPONSES.default);
}

function addUserMessage(text) {
    const container = document.getElementById("ai-messages");
    const msg = document.createElement("div");
    msg.className = "ai-msg ai-msg-user";
    msg.innerHTML = `<p>${escapeHtml(text)}</p>`;
    container.appendChild(msg);
    container.scrollTop = container.scrollHeight;
}

function addBotMessage(text) {
    const container = document.getElementById("ai-messages");
    const msg = document.createElement("div");
    msg.className = "ai-msg ai-msg-bot";
    msg.innerHTML = `<p>${escapeHtml(text)}</p>`;
    container.appendChild(msg);
    container.scrollTop = container.scrollHeight;
}

function showAITyping() {
    const container = document.getElementById("ai-messages");
    const typing = document.createElement("div");
    typing.className = "ai-msg ai-msg-bot ai-typing";
    typing.id = "ai-typing-indicator";
    typing.innerHTML = `<p><span class="dot-anim"></span><span class="dot-anim"></span><span class="dot-anim"></span></p>`;
    container.appendChild(typing);
    container.scrollTop = container.scrollHeight;
}

function removeTyping() {
    const typing = document.getElementById("ai-typing-indicator");
    if (typing) typing.remove();
}

// ==========================================================================
// Семейное Эхо — рендер карточек предков
// ==========================================================================
function renderAncestors() {
    const grid = document.getElementById("ancestors-grid");
    grid.innerHTML = ANCESTORS.map(a => `
        <div class="ancestor-card glass-panel ${a.cardClass}" onclick="openAncestorModal('${a.id}')">
            <div class="ancestor-top">
                <div class="ancestor-avatar" style="background: ${a.avatarBg};">
                    ${a.emoji}
                </div>
                <div class="ancestor-meta">
                    <h3>${a.name}</h3>
                    <div class="years">${a.years}</div>
                    <div class="relation-badge">${a.relation}</div>
                </div>
            </div>
            <p class="ancestor-bio">${a.bio}</p>
            <div class="ancestor-quote">«${a.quote}»</div>
            <div class="ancestor-card-footer">
                <span><i class="fa-solid fa-envelope-open-text"></i> Послание доступно</span>
                <span>Нажмите, чтобы открыть →</span>
            </div>
        </div>
    `).join("");
}

function openAncestorModal(id) {
    const ancestor = ANCESTORS.find(a => a.id === id);
    if (!ancestor) return;

    const body = document.getElementById("ancestor-modal-body");
    body.innerHTML = `
        <div class="ancestor-modal-header">
            <div class="ancestor-modal-avatar" style="background: ${ancestor.avatarBg};">
                ${ancestor.emoji}
            </div>
            <div class="ancestor-modal-info">
                <h2>${ancestor.name}</h2>
                <div class="years">${ancestor.years}</div>
                <div class="relation">${ancestor.relation}</div>
            </div>
        </div>

        <div class="ancestor-section">
            <h4><i class="fa-solid fa-scroll"></i> Биография</h4>
            <p>${ancestor.bio}</p>
        </div>

        <div class="ancestor-section">
            <h4><i class="fa-solid fa-envelope-open-text"></i> Послание потомкам</h4>
            ${ancestor.letter.locked
                ? `<div class="locked-msg"><i class="fa-solid fa-lock"></i><p>Это письмо ещё заблокировано. Оно откроется позже.</p></div>`
                : `<div class="letter-paper-mini">${ancestor.letter.text.replace(/\n/g, "<br>")}<br><br><em>— ${ancestor.letter.signature}</em></div>`
            }
        </div>
    `;

    document.getElementById("modal-ancestor").classList.add("open");
}

// ==========================================================================
// Утилиты
// ==========================================================================
function formatDate(date) {
    return date.toLocaleDateString("ru-RU", {
        day: "numeric", month: "long", year: "numeric",
        hour: "2-digit", minute: "2-digit"
    });
}

function escapeHtml(str) {
    return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}

function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function showToast(message, icon = "✨") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast glass-panel";
    toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(10px)";
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}
