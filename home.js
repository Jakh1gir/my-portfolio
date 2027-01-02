/* Home page: product screens, the 4–20 mA calculation and the request builder. */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const tr = text => window.JakhonI18n?.translate(text) ?? text;

  document.querySelectorAll("[data-shots]").forEach(box => {
    const buttons = [...box.querySelectorAll(".shot-tabs button")];
    const shots = [...box.querySelectorAll(".shot")];
    buttons.forEach((button, index) => button.addEventListener("click", () => {
      buttons.forEach((other, i) => other.setAttribute("aria-pressed", String(i === index)));
      shots.forEach((shot, i) => { shot.hidden = i !== index; });
      box.querySelectorAll(".shot[hidden] video").forEach(video => video.pause());
    }));
  });

  // Project cards are folded: only the name and the description are visible at first.
  const folds = [...document.querySelectorAll(".case-more")];
  const allButton = $("cases-all");
  function updateAllButton() {
    const open = folds.length > 0 && folds.every(fold => fold.open);
    allButton.setAttribute("aria-pressed", String(open));
    const text = open ? "Свернуть все проекты" : "Развернуть все проекты";
    if (allButton.dataset.text !== text) { allButton.dataset.text = text; allButton.textContent = tr(text); }
  }
  folds.forEach(fold => {
    fold.addEventListener("toggle", event => {
      if (event.target !== fold) return;
      if (!fold.open) fold.querySelectorAll("video").forEach(video => video.pause());
      updateAllButton();
    });
    fold.querySelector(".case-fold").addEventListener("click", () => {
      const card = fold.closest(".case");
      fold.open = false;
      if (card.getBoundingClientRect().top < 80) card.scrollIntoView({block: "start", behavior: "instant"});
      fold.querySelector("summary").focus({preventScroll: true});
    });
  });
  allButton.addEventListener("click", () => {
    const open = !folds.every(fold => fold.open);
    folds.forEach(fold => { fold.open = open; });
  });
  function openLinkedCard(hash) {
    if (!/^#p-[\w-]+$/.test(hash)) return;
    const fold = document.querySelector(hash + " .case-more");
    if (fold) fold.open = true;
  }
  openLinkedCard(location.hash);
  window.addEventListener("hashchange", () => openLinkedCard(location.hash));
  document.addEventListener("click", event => {
    const link = event.target.closest?.('a[href^="#p-"]');
    if (link) openLinkedCard(link.getAttribute("href"));
  });
  document.addEventListener("jakhon:languagechange", () => { allButton.textContent = tr(allButton.dataset.text || "Развернуть все проекты"); });

  // Videos with captions in the picture: Russian for ru, English for the other languages.
  function pickVideoLanguage() {
    const language = document.documentElement.lang.slice(0, 2) === "ru" ? "ru" : "en";
    document.querySelectorAll("video[data-src-ru]").forEach(video => {
      const source = video.dataset[language === "ru" ? "srcRu" : "srcEn"];
      if (video.getAttribute("src") !== source) video.setAttribute("src", source);
    });
  }
  pickVideoLanguage();
  document.addEventListener("jakhon:languagechange", pickVideoLanguage);
  document.addEventListener("play", event => {
    document.querySelectorAll("video").forEach(video => { if (video !== event.target) video.pause(); });
  }, true);

  // Linear 4–20 mA scaling; fault limits follow NAMUR NE 43, as in J1Calc.
  function renderLoop() {
    const current = Number($("loop-current").value);
    const min = parseFloat($("loop-min").value);
    const max = parseFloat($("loop-max").value);
    const valid = Number.isFinite(min) && Number.isFinite(max) && max > min;
    const fault = current <= 3.6 || current >= 21;
    const outside = current < 3.8 || current > 20.5;
    $("loop-ma").textContent = current.toFixed(1);
    const value = min + (current - 4) / 16 * (max - min);
    $("loop-value").textContent = !valid || fault ? "—"
      : String(Number(value.toFixed(2))) + " " + tr($("loop-unit").selectedOptions[0].value);
    const state = !valid ? "Конец шкалы должен быть больше начала"
      : fault ? "Авария или обрыв датчика"
      : outside ? "Сигнал вне рабочей зоны" : "Сигнал в норме";
    if ($("loop-state").dataset.state !== state) {
      $("loop-state").dataset.state = state;
      $("loop-state").textContent = state;
    }
    $("loop-calc").classList.toggle("is-alarm", !valid || fault || outside);
  }

  const prices = {
    "Telegram-бот": "от 1 000 000 сум", "Android-приложение": "от 2 000 000 сум",
    "Сайт": "от 1 000 000 сум", "База данных": "Индивидуально",
    "Локальный ИИ": "По ТЗ", "AI-видео": "$0.8–3.5 за секунду"
  };
  function renderBrief() {
    const data = new FormData($("brief"));
    const kind = data.get("kind"), task = $("brief-text").value.trim();
    $("brief-price").textContent = prices[kind];
    const message = [
      tr("Здравствуйте! Заявка с сайта jakhon.uz"),
      tr("Что нужно сделать") + ": " + tr(kind),
      tr("Когда") + ": " + tr(data.get("when")),
      task && tr("Задача") + ": " + task
    ].filter(Boolean).join("\n");
    $("brief-send").href = "https://t.me/JakhonUZ?text=" + encodeURIComponent(message);
  }

  if ($("loop-calc")) {
    $("loop-calc").addEventListener("input", renderLoop);
    renderLoop();
  }
  if ($("brief")) {
    $("brief").addEventListener("input", renderBrief);
    $("brief").addEventListener("submit", event => event.preventDefault());
    renderBrief();
  }
  document.addEventListener("jakhon:languagechange", () => { renderLoop(); renderBrief(); });
})();
