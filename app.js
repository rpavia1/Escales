document.addEventListener("DOMContentLoaded", () => {
  const allQuestions = Array.isArray(window.questions) ? window.questions : [];

  // Configuració visual dels nivells
  const LEVEL_META = {
    novell: {
      label: "Nivell Novell",
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
      modeTitle: "Només Novell",
    },
    intermedi: {
      label: "Nivell Intermedi",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
      modeTitle: "Només Intermedi",
    },
    avancat: {
      label: "Nivell Avançat",
      badgeClass: "bg-purple-100 text-purple-800 border-purple-200",
      modeTitle: "Només Avançat",
    },
    all: {
      modeTitle: "Tots els nivells",
    },
  };

  // Estat de l'aplicació
  const state = {
    selectedMode: "all",
    shuffle: false,
    sessionQuestions: [],
    currentIndex: 0,
    answers: {}, // { [questionId]: string }
    evaluatedResults: [],
    resultsFilter: "all", // "all" | "wrong"
    pendingModalAction: null,
  };

  // Referències al DOM
  const screens = {
    start: document.getElementById("screen-start"),
    quiz: document.getElementById("screen-quiz"),
    results: document.getElementById("screen-results"),
  };

  const headerBankBadge = document.getElementById("header-bank-badge");
  const btnHome = document.getElementById("btn-home");
  const modeCards = Array.from(document.querySelectorAll(".mode-card"));
  const toggleShuffle = document.getElementById("toggle-shuffle");
  const shuffleLabel = document.getElementById("shuffle-label");
  const startSummary = document.getElementById("start-summary");
  const btnStart = document.getElementById("btn-start");

  const progressLabel = document.getElementById("progress-label");
  const answeredLabel = document.getElementById("answered-label");
  const progressBar = document.getElementById("progress-bar");
  const questionDots = document.getElementById("question-dots");
  const exerciseLevelBadge = document.getElementById("exercise-level-badge");
  const exerciseCategoryBadge = document.getElementById("exercise-category-badge");
  const exerciseQuestion = document.getElementById("exercise-question");
  const graphicScaleWrapper = document.getElementById("graphic-scale-wrapper");
  const graphicScaleSvg = document.getElementById("graphic-scale-svg");
  const answerArea = document.getElementById("answer-area");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnFinish = document.getElementById("btn-finish");

  const resultsTitle = document.getElementById("results-title");
  const resultsSubtitle = document.getElementById("results-subtitle");
  const resultsScore = document.getElementById("results-score");
  const resultsPercent = document.getElementById("results-percent");
  const resultsLevelBreakdown = document.getElementById("results-level-breakdown");
  const breakdownNovell = document.getElementById("breakdown-novell");
  const breakdownIntermedi = document.getElementById("breakdown-intermedi");
  const breakdownAvancat = document.getElementById("breakdown-avancat");
  const btnFilterAll = document.getElementById("btn-filter-all");
  const btnFilterWrong = document.getElementById("btn-filter-wrong");
  const resultsList = document.getElementById("results-list");
  const btnRetry = document.getElementById("btn-retry");
  const btnNewConfig = document.getElementById("btn-new-config");

  const modalConfirm = document.getElementById("modal-confirm");
  const modalTitle = document.getElementById("modal-title");
  const modalMessage = document.getElementById("modal-message");
  const modalCancel = document.getElementById("modal-cancel");
  const modalAccept = document.getElementById("modal-accept");

  // =========================================================================
  // UTILITATS
  // =========================================================================
  function formatCatalanNumber(value) {
    return Number(value).toLocaleString("ca-ES");
  }

  function shuffleArray(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function getQuestionsByMode(mode) {
    if (mode === "all") return allQuestions.slice();
    return allQuestions.filter((q) => q.level === mode);
  }

  function isAnswered(questionId) {
    const val = state.answers[questionId];
    return typeof val === "string" && val.trim().length > 0;
  }

  function countAnswered() {
    return state.sessionQuestions.filter((q) => isAnswered(q.id)).length;
  }

  // Genera l'SVG vectorial d'una escala gràfica amb segments blancs i negres alterns
  function createGraphicScaleSVG(graphicData) {
    const { segments, stepValue, unit } = graphicData;
    const segWidth = 76;
    const barHeight = 18;
    const padLeft = 24;
    const padRight = 64;
    const barWidth = segments * segWidth;
    const totalWidth = padLeft + barWidth + padRight;
    const totalHeight = 68;
    const barTop = 34;

    let ticksAndLabels = "";
    for (let i = 0; i <= segments; i += 1) {
      const x = padLeft + i * segWidth;
      const val = formatCatalanNumber(i * stepValue);
      ticksAndLabels += `
        <line x1="${x}" y1="${barTop - 7}" x2="${x}" y2="${barTop}" stroke="#1E293B" stroke-width="1.6" />
        <text x="${x}" y="${barTop - 12}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1E293B">${val}</text>
      `;
    }

    let bars = "";
    for (let i = 0; i < segments; i += 1) {
      const x = padLeft + i * segWidth;
      const fill = i % 2 === 0 ? "#1E293B" : "#FFFFFF";
      bars += `
        <rect x="${x}" y="${barTop}" width="${segWidth}" height="${barHeight}" fill="${fill}" stroke="#1E293B" stroke-width="1.6" />
      `;
    }

    const unitX = padLeft + barWidth + 12;
    const unitY = barTop + barHeight - 4;

    return `
      <svg
        viewBox="0 0 ${totalWidth} ${totalHeight}"
        class="h-auto w-full max-w-lg select-none"
        role="img"
        aria-label="Escala gràfica de ${segments} segments de ${stepValue} ${unit} cadascun"
      >
        ${ticksAndLabels}
        ${bars}
        <text x="${unitX}" y="${unitY}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#334E68">${escapeHtml(unit)}</text>
      </svg>
    `;
  }

  // Normalització i validació blindada de respostes
  const TRAILING_UNIT_REGEX =
    /\s*(quil[òo]metres?|kil[òo]metres?|kil[òo]metros?|cent[íi]metres?|cent[íi]metros?|metres?|metros?|kms?\.?|cms?\.?|mts?\.?|m\.?)$/i;

  function normalizeNumericValue(raw) {
    if (typeof raw !== "string") return NaN;
    let cleaned = raw.trim().toLowerCase();
    if (!cleaned) return NaN;

    // Elimina qualsevol unitat escrita per error dins la caixa (ex: "4 km", "4km", "50 metres")
    cleaned = cleaned.replace(TRAILING_UNIT_REGEX, "");

    // Elimina espais interns (ex: "1 750" -> "1750")
    cleaned = cleaned.replace(/\s+/g, "");
    if (!cleaned) return NaN;

    if (cleaned.includes(".") && cleaned.includes(",")) {
      // Format europeu amb punt de milers i coma decimal (ex: "1.750,5")
      cleaned = cleaned.replace(/\./g, "").replace(/,/g, ".");
    } else if (/^\d{1,3}(\.\d{3})+$/.test(cleaned)) {
      // Format amb punts de milers sense decimals (ex: "1.100", "1.750")
      cleaned = cleaned.replace(/\./g, "");
    } else {
      // Converteix comes decimals a punts (ex: "2,5" -> "2.5")
      cleaned = cleaned.replace(/,/g, ".");
    }

    if (!/^[+-]?\d+(\.\d+)?$/.test(cleaned)) {
      return NaN;
    }

    return Number(cleaned);
  }

  function normalizeScaleDenominator(raw) {
    if (typeof raw !== "string") return NaN;
    let cleaned = raw.trim().replace(/\s+/g, "");
    if (!cleaned) return NaN;

    // Elimina qualsevol prefix "1:" simple o duplicat (ex: "1:50.000", "1:1:50000")
    cleaned = cleaned.replace(/^(1:)+/, "");

    // Elimina punts i comes separadors de milers (ex: "50.000" o "50,000")
    cleaned = cleaned.replace(/[.,]/g, "");

    if (!/^\d+$/.test(cleaned)) {
      return NaN;
    }

    const numericDenom = Number(cleaned);
    return numericDenom > 0 ? numericDenom : NaN;
  }

  function checkAnswer(question, rawUserAnswer) {
    if (typeof rawUserAnswer !== "string" || !rawUserAnswer.trim()) {
      return false;
    }

    if (question.inputType === "choice") {
      return rawUserAnswer.trim() === question.correctAnswer.trim();
    }

    if (question.inputType === "scale") {
      const userDenom = normalizeScaleDenominator(rawUserAnswer);
      const expectedDenom = normalizeScaleDenominator(question.correctAnswer);
      if (Number.isNaN(userDenom) || Number.isNaN(expectedDenom)) {
        return false;
      }
      return userDenom === expectedDenom;
    }

    // inputType === "number" amb tolerància decimal de 0.01
    const userNum = normalizeNumericValue(rawUserAnswer);
    const expectedNum = normalizeNumericValue(question.correctAnswer);
    if (Number.isNaN(userNum) || Number.isNaN(expectedNum)) {
      return false;
    }
    return Math.abs(userNum - expectedNum) <= 0.01 + 1e-9;
  }

  function formatDisplayAnswer(question, rawAnswer) {
    if (typeof rawAnswer !== "string" || !rawAnswer.trim()) {
      return "";
    }

    const trimmed = rawAnswer.trim();

    if (question.inputType === "scale") {
      const denom = normalizeScaleDenominator(trimmed);
      if (!Number.isNaN(denom)) {
        return `1:${denom}`;
      }
      const withoutPrefix = trimmed.replace(/^(1\s*:\s*)+/, "").trim();
      return withoutPrefix ? `1:${withoutPrefix}` : "";
    }

    if (question.inputType === "number" && question.unit) {
      if (TRAILING_UNIT_REGEX.test(trimmed)) {
        return trimmed;
      }
      return `${trimmed} ${question.unit}`;
    }

    return trimmed;
  }

  // =========================================================================
  // CANVI DE PANTALLES I MODAL
  // =========================================================================
  function showScreen(screenKey) {
    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle("hidden", key !== screenKey);
    });

    const isStart = screenKey === "start";
    btnHome.classList.toggle("hidden", isStart);
    headerBankBadge.classList.toggle("hidden", !isStart);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openModal({ title, message, cancelText, acceptText, onAccept }) {
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modalCancel.textContent = cancelText;
    modalAccept.textContent = acceptText;
    state.pendingModalAction = onAccept;
    modalConfirm.classList.remove("hidden");
    modalConfirm.classList.add("flex");
  }

  function closeModal() {
    modalConfirm.classList.add("hidden");
    modalConfirm.classList.remove("flex");
    state.pendingModalAction = null;
  }

  // =========================================================================
  // PANTALLA D'INICI
  // =========================================================================
  function updateStartCounts() {
    const counts = {
      novell: allQuestions.filter((q) => q.level === "novell").length,
      intermedi: allQuestions.filter((q) => q.level === "intermedi").length,
      avancat: allQuestions.filter((q) => q.level === "avancat").length,
      all: allQuestions.length,
    };

    headerBankBadge.textContent = `${counts.all} exercicis`;

    Object.entries(counts).forEach(([key, count]) => {
      const el = document.querySelector(`[data-count-for="${key}"]`);
      if (el) el.textContent = `${count} exercicis`;
    });
  }

  function updateStartSelectionUI() {
    modeCards.forEach((card) => {
      const mode = card.dataset.mode;
      const isSelected = mode === state.selectedMode;
      card.setAttribute("aria-checked", String(isSelected));

      card.classList.remove(
        "border-carto-slate",
        "bg-carto-slateLight/60",
        "shadow-sm",
        "border-slate-200",
        "bg-white"
      );

      if (isSelected) {
        card.classList.add("border-carto-slate", "bg-carto-slateLight/60", "shadow-sm");
      } else {
        card.classList.add("border-slate-200", "bg-white");
      }
    });

    shuffleLabel.textContent = state.shuffle ? "Activat" : "Desactivat";
    shuffleLabel.className = state.shuffle
      ? "text-sm font-bold text-carto-sageDark"
      : "text-sm font-semibold text-slate-600";

    const count = getQuestionsByMode(state.selectedMode).length;
    const modeTitle = LEVEL_META[state.selectedMode].modeTitle;
    const orderText = state.shuffle ? "Ordre aleatori" : "Ordre seqüencial";
    startSummary.textContent = `Seleccionat: ${modeTitle} (${count} exercicis) · ${orderText}`;
  }

  function startSession() {
    const filtered = getQuestionsByMode(state.selectedMode);
    if (filtered.length === 0) return;

    state.sessionQuestions = state.shuffle ? shuffleArray(filtered) : filtered;
    state.currentIndex = 0;
    state.answers = {};

    showScreen("quiz");
    renderCurrentExercise();
  }

  // =========================================================================
  // PANTALLA D'EXERCICI ACTIU
  // =========================================================================
  function renderProgressHeader() {
    const total = state.sessionQuestions.length;
    const current = state.currentIndex + 1;
    const answered = countAnswered();
    const pct = Math.round((current / total) * 100);

    progressLabel.textContent = `Exercici ${current} de ${total}`;
    answeredLabel.textContent =
      answered === 1
        ? "1 resposta desada"
        : `${answered} respostes desades`;
    progressBar.style.width = `${pct}%`;

    // Renderitza botons de salt ràpid
    questionDots.innerHTML = "";
    state.sessionQuestions.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = String(idx + 1);
      btn.setAttribute("aria-label", `Anar a l'exercici ${idx + 1}`);

      const isCurrent = idx === state.currentIndex;
      const done = isAnswered(q.id);

      let classes =
        "flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold transition focus:outline-none focus:ring-2 focus:ring-carto-slate/40 ";
      if (isCurrent) {
        classes += "bg-carto-slate text-white ring-2 ring-carto-slate/25";
      } else if (done) {
        classes +=
          "bg-carto-sageLight text-carto-sageDark border border-carto-sage/30 hover:bg-carto-sage/20";
      } else {
        classes +=
          "bg-slate-100 text-slate-600 hover:bg-slate-200";
      }

      btn.className = classes;
      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        renderCurrentExercise();
      });
      questionDots.appendChild(btn);
    });
  }

  function renderAnswerInput(question) {
    const savedValue = state.answers[question.id] || "";
    answerArea.innerHTML = "";

    if (question.inputType === "number") {
      const wrapper = document.createElement("div");
      wrapper.className = "space-y-2";

      const label = document.createElement("label");
      label.setAttribute("for", "answer-input");
      label.className = "block text-sm font-semibold text-slate-700";
      label.textContent = "Escriu la teva resposta:";

      const group = document.createElement("div");
      group.className = "flex max-w-sm items-stretch overflow-hidden rounded-xl border-2 border-slate-300 bg-white transition focus-within:border-carto-slate focus-within:ring-2 focus-within:ring-carto-slate/20";

      const input = document.createElement("input");
      input.id = "answer-input";
      input.type = "text";
      input.inputMode = "decimal";
      input.autocomplete = "off";
      input.placeholder = "Ex: 25 o 12,5";
      input.value = savedValue;
      input.className =
        "min-h-[54px] w-full flex-1 border-0 bg-transparent px-4 py-3 text-lg font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:outline-none";

      input.addEventListener("input", (e) => {
        state.answers[question.id] = e.target.value;
        renderProgressHeader();
      });

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && state.currentIndex < state.sessionQuestions.length - 1) {
          e.preventDefault();
          state.currentIndex += 1;
          renderCurrentExercise();
        }
      });

      group.appendChild(input);

      if (question.unit) {
        const unitSpan = document.createElement("span");
        unitSpan.className =
          "flex items-center border-l border-slate-200 bg-slate-100 px-4 text-base font-bold text-carto-slate select-none";
        unitSpan.textContent = question.unit;
        group.appendChild(unitSpan);
      }

      const hint = document.createElement("p");
      hint.className = "text-xs text-slate-500";
      hint.textContent = "Pots fer servir coma o punt per als decimals (ex: 3,5).";

      wrapper.appendChild(label);
      wrapper.appendChild(group);
      wrapper.appendChild(hint);
      answerArea.appendChild(wrapper);
      input.focus();
      return;
    }

    if (question.inputType === "scale") {
      const wrapper = document.createElement("div");
      wrapper.className = "space-y-2";

      const label = document.createElement("label");
      label.setAttribute("for", "answer-input");
      label.className = "block text-sm font-semibold text-slate-700";
      label.textContent = "Completa l'escala numèrica:";

      const group = document.createElement("div");
      group.className =
        "flex max-w-sm items-stretch overflow-hidden rounded-xl border-2 border-slate-300 bg-white transition focus-within:border-carto-slate focus-within:ring-2 focus-within:ring-carto-slate/20";

      const prefix = document.createElement("span");
      prefix.className =
        "flex items-center border-r border-slate-200 bg-slate-100 px-4 text-lg font-extrabold text-carto-slateDark select-none";
      prefix.textContent = "1 :";

      const input = document.createElement("input");
      input.id = "answer-input";
      input.type = "text";
      input.inputMode = "numeric";
      input.autocomplete = "off";
      input.placeholder = "50000";
      input.value = savedValue.replace(/^(1\s*:\s*)+/, "");
      input.className =
        "min-h-[54px] w-full flex-1 border-0 bg-transparent px-4 py-3 text-lg font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:outline-none";

      input.addEventListener("input", (e) => {
        const cleaned = e.target.value.replace(/^(1\s*:\s*)+/, "");
        if (cleaned !== e.target.value) {
          e.target.value = cleaned;
        }
        state.answers[question.id] = cleaned.trim() ? `1:${cleaned.trim()}` : "";
        renderProgressHeader();
      });

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && state.currentIndex < state.sessionQuestions.length - 1) {
          e.preventDefault();
          state.currentIndex += 1;
          renderCurrentExercise();
        }
      });

      group.appendChild(prefix);
      group.appendChild(input);

      const hint = document.createElement("p");
      hint.className = "text-xs text-slate-500";
      hint.textContent =
        "Escriu només el denominador (el prefix 1: ja hi és). Ex: 50000 o 50.000.";

      wrapper.appendChild(label);
      wrapper.appendChild(group);
      wrapper.appendChild(hint);
      answerArea.appendChild(wrapper);
      input.focus();
      return;
    }

    if (question.inputType === "choice" && Array.isArray(question.options)) {
      const wrapper = document.createElement("div");
      wrapper.className = "space-y-3";

      const label = document.createElement("p");
      label.className = "text-sm font-semibold text-slate-700";
      label.textContent = "Tria l'opció correcta:";
      wrapper.appendChild(label);

      const grid = document.createElement("div");
      grid.className = "grid grid-cols-1 gap-3 sm:grid-cols-2";
      grid.setAttribute("role", "radiogroup");

      const letters = ["A", "B", "C", "D"];

      question.options.forEach((option, idx) => {
        const isSelected = savedValue === option;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", String(isSelected));

        btn.className = isSelected
          ? "flex min-h-[58px] items-center gap-3.5 rounded-xl border-2 border-carto-slate bg-carto-slateLight/70 px-4 py-3.5 text-left font-semibold text-slate-900 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-carto-slate/30"
          : "flex min-h-[58px] items-center gap-3.5 rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-left font-medium text-slate-800 transition hover:border-carto-slate/50 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-carto-slate/30";

        const badge = document.createElement("span");
        badge.className = isSelected
          ? "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-carto-slate text-xs font-bold text-white"
          : "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600";
        badge.textContent = letters[idx] || String(idx + 1);

        const textSpan = document.createElement("span");
        textSpan.className = "text-base leading-snug";
        textSpan.textContent = option;

        btn.appendChild(badge);
        btn.appendChild(textSpan);

        btn.addEventListener("click", () => {
          state.answers[question.id] = option;
          renderCurrentExercise();
        });

        grid.appendChild(btn);
      });

      wrapper.appendChild(grid);
      answerArea.appendChild(wrapper);
    }
  }

  function renderCurrentExercise() {
    const question = state.sessionQuestions[state.currentIndex];
    if (!question) return;

    const total = state.sessionQuestions.length;
    const levelInfo = LEVEL_META[question.level] || LEVEL_META.novell;

    renderProgressHeader();

    // Badge de nivell i categoria
    exerciseLevelBadge.textContent = levelInfo.label;
    exerciseLevelBadge.className = `inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold tracking-wide ${levelInfo.badgeClass}`;
    exerciseCategoryBadge.textContent = question.category;

    // Enunciat
    exerciseQuestion.textContent = question.question;

    // Escala gràfica SVG
    if (question.graphicData) {
      graphicScaleSvg.innerHTML = createGraphicScaleSVG(question.graphicData);
      graphicScaleWrapper.classList.remove("hidden");
    } else {
      graphicScaleSvg.innerHTML = "";
      graphicScaleWrapper.classList.add("hidden");
    }

    // Entrada de resposta
    renderAnswerInput(question);

    // Botons de navegació
    const isFirst = state.currentIndex === 0;
    const isLast = state.currentIndex === total - 1;

    btnPrev.disabled = isFirst;
    btnNext.classList.toggle("hidden", isLast);

    // A l'últim exercici el botó "Acabar i corregir" és el principal; abans es mostra discret si vol acabar
    if (isLast) {
      btnFinish.className =
        "inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-carto-sage px-6 py-3 text-base font-bold text-white shadow-sm transition hover:bg-carto-sageDark focus:outline-none focus:ring-2 focus:ring-carto-sage/40";
    } else {
      btnFinish.className =
        "inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-carto-sage/40 bg-carto-sageLight/70 px-5 py-3 text-sm font-bold text-carto-sageDark transition hover:bg-carto-sageLight focus:outline-none focus:ring-2 focus:ring-carto-sage/30";
    }
  }

  // =========================================================================
  // CORRECCIÓ I RESULTATS
  // =========================================================================
  function requestFinishSession() {
    const total = state.sessionQuestions.length;
    const answered = countAnswered();
    const missing = total - answered;

    if (missing > 0) {
      const textMissing =
        missing === 1
          ? "Tens 1 exercici sense respondre."
          : `Tens ${missing} exercicis sense respondre.`;
      openModal({
        title: "Encara queden exercicis en blanc",
        message: `${textMissing} Pots tornar enrere per completar-los o corregir la tanda ara mateix.`,
        cancelText: "Tornar a revisar",
        acceptText: "Corregir igualment",
        onAccept: () => renderResults(),
      });
    } else {
      renderResults();
    }
  }

  function updateResultsFilterUI() {
    const isAll = state.resultsFilter === "all";

    btnFilterAll.setAttribute("aria-pressed", String(isAll));
    btnFilterWrong.setAttribute("aria-pressed", String(!isAll));

    btnFilterAll.className = isAll
      ? "min-h-[40px] rounded-lg bg-carto-slate px-4 py-1.5 text-sm font-bold text-white transition focus:outline-none focus:ring-2 focus:ring-carto-slate/30"
      : "min-h-[40px] rounded-lg px-4 py-1.5 text-sm font-semibold text-slate-600 transition hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-carto-slate/30";

    btnFilterWrong.className = !isAll
      ? "min-h-[40px] rounded-lg bg-rose-600 px-4 py-1.5 text-sm font-bold text-white transition focus:outline-none focus:ring-2 focus:ring-rose-500/30"
      : "min-h-[40px] rounded-lg px-4 py-1.5 text-sm font-semibold text-slate-600 transition hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-carto-slate/30";
  }

  function renderResultsList() {
    const items =
      state.resultsFilter === "wrong"
        ? state.evaluatedResults.filter((item) => !item.isCorrect)
        : state.evaluatedResults;

    resultsList.innerHTML = "";

    if (items.length === 0) {
      resultsList.innerHTML = `
        <div class="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
          <p class="text-lg font-bold text-emerald-900">
            Cap exercici fallat!
          </p>
          <p class="mt-1 text-sm text-emerald-800">
            Has encertat totes les preguntes d'aquesta tanda. Pots clicar «Veure totes» per repassar les explicacions.
          </p>
        </div>
      `;
      return;
    }

    items.forEach(({ question, number, rawAnswer, isCorrect }) => {
      const levelInfo = LEVEL_META[question.level] || LEVEL_META.novell;
      const card = document.createElement("article");
      card.className = `rounded-2xl border bg-white p-5 shadow-sm sm:p-6 ${
        isCorrect ? "border-emerald-200" : "border-rose-200"
      }`;

      const userDisplay = formatDisplayAnswer(question, rawAnswer);
      const isBlank = !userDisplay;
      const expectedDisplay = formatDisplayAnswer(question, question.correctAnswer);

      const statusBadge = isCorrect
        ? `<span class="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">✓ Correcte</span>`
        : `<span class="inline-flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-800">✕ Incorrecte</span>`;

      const graphicMarkup = question.graphicData
        ? `<div class="mt-4 flex justify-center rounded-xl border border-slate-200 bg-slate-50 p-3">${createGraphicScaleSVG(
            question.graphicData
          )}</div>`
        : "";

      const userAnswerMarkup = isBlank
        ? `<p class="mt-1 text-base italic text-slate-500">Sense respondre</p>`
        : `<p class="mt-1 text-base font-bold text-slate-900">${escapeHtml(userDisplay)}</p>`;

      card.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs font-bold text-slate-500">#${number}</span>
            <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${levelInfo.badgeClass}">${escapeHtml(levelInfo.label)}</span>
            <span class="inline-flex items-center rounded-full bg-carto-slateLight px-2.5 py-0.5 text-xs font-semibold text-carto-slate">${escapeHtml(question.category)}</span>
          </div>
          ${statusBadge}
        </div>

        <p class="mt-3 text-base font-semibold leading-relaxed text-slate-900">
          ${escapeHtml(question.question)}
        </p>

        ${graphicMarkup}

        <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div class="rounded-xl border ${
            isCorrect
              ? "border-emerald-200 bg-emerald-50/50"
              : "border-rose-200 bg-rose-50/70"
          } px-4 py-3">
            <p class="text-xs font-semibold uppercase tracking-wide ${
              isCorrect ? "text-emerald-700" : "text-rose-700"
            }">La teva resposta</p>
            ${userAnswerMarkup}
          </div>
          <div class="rounded-xl border border-emerald-300 bg-emerald-50/90 px-4 py-3">
            <p class="text-xs font-bold uppercase tracking-wide text-emerald-700">✓ Resposta correcta</p>
            <p class="mt-1 text-base font-extrabold text-emerald-950">${escapeHtml(expectedDisplay)}</p>
          </div>
        </div>

        <div class="mt-4 rounded-xl border border-slate-200 border-l-4 border-l-carto-slate bg-carto-slateLight/60 px-4 py-3.5 text-sm leading-relaxed text-slate-700">
          <p class="text-xs font-bold uppercase tracking-wider text-carto-slateDark">
            Explicació pas a pas
          </p>
          <p class="mt-1">${escapeHtml(question.explanation)}</p>
        </div>
      `;

      resultsList.appendChild(card);
    });
  }

  function renderResults() {
    const total = state.sessionQuestions.length;

    state.evaluatedResults = state.sessionQuestions.map((question, idx) => {
      const rawAnswer = state.answers[question.id] || "";
      return {
        question,
        number: idx + 1,
        rawAnswer,
        isCorrect: checkAnswer(question, rawAnswer),
      };
    });

    const correctCount = state.evaluatedResults.filter((r) => r.isCorrect).length;
    const wrongCount = total - correctCount;
    const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    resultsScore.textContent = `${correctCount} / ${total}`;
    resultsPercent.textContent = `${percent}%`;

    if (percent === 100) {
      resultsTitle.textContent = "Excel·lent! Tots els exercicis perfectes!";
      resultsSubtitle.textContent =
        "Domines molt bé les escales numèriques i gràfiques.";
    } else if (percent >= 75) {
      resultsTitle.textContent = "Molt bona feina!";
      resultsSubtitle.textContent =
        "Has resolt la majoria d'exercicis correctament. Revisa els detalls per arribar al 100%.";
    } else if (percent >= 50) {
      resultsTitle.textContent = "Bon progrés!";
      resultsSubtitle.textContent =
        "Revisa les explicacions pas a pas dels exercicis que has fallat i torna-ho a provar.";
    } else {
      resultsTitle.textContent = "Continua practicant!";
      resultsSubtitle.textContent =
        "Llegeix amb calma les explicacions de cada exercici; segur que a la propera tanda millores molt.";
    }

    // Desglossament per nivell quan s'ha fet la tanda de "Tots els nivells"
    if (state.selectedMode === "all") {
      const stats = {
        novell: { ok: 0, total: 0 },
        intermedi: { ok: 0, total: 0 },
        avancat: { ok: 0, total: 0 },
      };

      state.evaluatedResults.forEach(({ question, isCorrect }) => {
        if (stats[question.level]) {
          stats[question.level].total += 1;
          if (isCorrect) stats[question.level].ok += 1;
        }
      });

      breakdownNovell.textContent = `${stats.novell.ok}/${stats.novell.total}`;
      breakdownIntermedi.textContent = `${stats.intermedi.ok}/${stats.intermedi.total}`;
      breakdownAvancat.textContent = `${stats.avancat.ok}/${stats.avancat.total}`;
      resultsLevelBreakdown.classList.remove("hidden");
    } else {
      resultsLevelBreakdown.classList.add("hidden");
    }

    // Reinicia el filtre i actualitza comptadors dels botons
    state.resultsFilter = "all";
    btnFilterAll.textContent = `Veure totes (${total})`;
    btnFilterWrong.textContent = `Veure només les fallades (${wrongCount})`;
    updateResultsFilterUI();
    renderResultsList();

    showScreen("results");
  }

  // =========================================================================
  // ESDEVENIMENTS
  // =========================================================================
  modeCards.forEach((card) => {
    card.addEventListener("click", () => {
      state.selectedMode = card.dataset.mode;
      updateStartSelectionUI();
    });
  });

  toggleShuffle.addEventListener("change", () => {
    state.shuffle = toggleShuffle.checked;
    updateStartSelectionUI();
  });

  btnStart.addEventListener("click", startSession);

  btnPrev.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderCurrentExercise();
    }
  });

  btnNext.addEventListener("click", () => {
    if (state.currentIndex < state.sessionQuestions.length - 1) {
      state.currentIndex += 1;
      renderCurrentExercise();
    }
  });

  btnFinish.addEventListener("click", requestFinishSession);

  btnFilterAll.addEventListener("click", () => {
    state.resultsFilter = "all";
    updateResultsFilterUI();
    renderResultsList();
  });

  btnFilterWrong.addEventListener("click", () => {
    state.resultsFilter = "wrong";
    updateResultsFilterUI();
    renderResultsList();
  });

  btnRetry.addEventListener("click", startSession);

  btnNewConfig.addEventListener("click", () => {
    showScreen("start");
  });

  btnHome.addEventListener("click", () => {
    const inQuizWithProgress =
      !screens.quiz.classList.contains("hidden") && countAnswered() > 0;
    if (inQuizWithProgress) {
      openModal({
        title: "Vols tornar a la pantalla d'inici?",
        message:
          "Si surts ara, es perdran les respostes d'aquesta tanda sense corregir.",
        cancelText: "Continuar la tanda",
        acceptText: "Sortir a l'inici",
        onAccept: () => showScreen("start"),
      });
    } else {
      showScreen("start");
    }
  });

  modalCancel.addEventListener("click", closeModal);
  modalAccept.addEventListener("click", () => {
    const action = state.pendingModalAction;
    closeModal();
    if (typeof action === "function") action();
  });

  modalConfirm.addEventListener("click", (e) => {
    if (e.target === modalConfirm) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalConfirm.classList.contains("hidden")) {
      closeModal();
    }
  });

  // Inicialització
  updateStartCounts();
  updateStartSelectionUI();
  showScreen("start");
});
