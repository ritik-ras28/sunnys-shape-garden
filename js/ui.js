(function (global) {
  "use strict";

  const FLOWER_COLORS = ["#FF6B6B", "#FF9F43", "#4EA8DE", "#F06595", "#9B72CF"];

  function getElements() {
    return {
      homeBtn: document.getElementById("home-btn"),
      progressGarden: document.getElementById("progress-garden"),
      soundBtn: document.getElementById("sound-btn"),
      soundOnIcon: document.querySelector("#sound-btn .icon-sound-on"),
      soundOffIcon: document.querySelector("#sound-btn .icon-sound-off"),

      screenStart: document.getElementById("screen-start"),
      screenGame: document.getElementById("screen-game"),
      screenComplete: document.getElementById("screen-complete"),

      startSunny: document.getElementById("start-sunny"),
      gameSunny: document.getElementById("game-sunny"),
      completeSunny: document.getElementById("complete-sunny"),

      playBtn: document.getElementById("play-btn"),
      playAgainBtn: document.getElementById("play-again-btn"),
      repeatCueBtn: document.getElementById("repeat-cue-btn"),
      targetSign: document.getElementById("target-sign"),
      targetShapeSlot: document.getElementById("target-shape-slot"),
      choicesGrid: document.getElementById("choices-grid"),
      gameStatus: document.getElementById("game-status"),

      completeFlowers: document.getElementById("complete-flowers"),
      celebrationLayer: document.getElementById("celebration-layer")
    };
  }

  function showScreen(els, screenName) {
    els.screenStart.classList.toggle("hidden", screenName !== "start");
    els.screenGame.classList.toggle("hidden", screenName !== "game");
    els.screenComplete.classList.toggle("hidden", screenName !== "complete");

    const showNav = screenName !== "start";
    els.homeBtn.classList.toggle("hidden", !showNav);
    els.progressGarden.classList.toggle("hidden", screenName !== "game");
  }

  function renderSunnyCharacters(els, Shapes) {
    els.startSunny.innerHTML = Shapes.createSunnySvg("calm");
    els.gameSunny.innerHTML = Shapes.createSunnySvg("calm");
    els.completeSunny.innerHTML = Shapes.createSunnySvg("happy");
  }

  function setSunnyMood(container, moodClass) {
    const svg = container.querySelector(".sunny-svg");
    if (!svg) return;
    svg.classList.remove("is-happy", "is-nudge");
    // Force reflow so repeating the animation works cleanly
    void svg.offsetWidth;
    if (moodClass) {
      svg.classList.add(moodClass);
    }
  }

  function renderProgress(els, Shapes, completedCount, totalRounds) {
    els.progressGarden.setAttribute("aria-valuemax", String(totalRounds));
    els.progressGarden.setAttribute("aria-valuenow", String(completedCount));

    let html = "";
    for (let i = 0; i < totalRounds; i++) {
      const bloomed = i < completedCount;
      const color = FLOWER_COLORS[i % FLOWER_COLORS.length];
      html += `<span class="progress-flower ${bloomed ? "is-bloomed" : ""}">${Shapes.createFlowerSvg(
        bloomed,
        color
      )}</span>`;
    }
    els.progressGarden.innerHTML = html;
  }

  function renderCompleteFlowers(els, Shapes, totalRounds) {
    let html = "";
    for (let i = 0; i < totalRounds; i++) {
      const color = FLOWER_COLORS[i % FLOWER_COLORS.length];
      html += `<span class="progress-flower is-bloomed">${Shapes.createFlowerSvg(
        true,
        color
      )}</span>`;
    }
    els.completeFlowers.innerHTML = html;
  }

  function renderRound(els, Shapes, targetShape, choices, onChoiceSelect) {
    els.targetShapeSlot.innerHTML = Shapes.createShapeSvg(targetShape);
    els.targetSign.setAttribute(
      "aria-label",
      `Find the ${targetShape.label}. Tap to hear again.`
    );

    els.choicesGrid.innerHTML = "";
    choices.forEach((shape, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-card";
      btn.dataset.shapeId = shape.id;
      btn.dataset.choiceIndex = String(index);
      btn.setAttribute("aria-label", shape.label);
      btn.innerHTML = Shapes.createShapeSvg(shape);

      btn.addEventListener("click", () => {
        onChoiceSelect(shape, btn);
      });

      els.choicesGrid.appendChild(btn);
    });
  }

  function setChoicesDisabled(els, disabled) {
    const cards = els.choicesGrid.querySelectorAll(".choice-card");
    cards.forEach((card) => {
      card.disabled = disabled;
    });
  }

  function markChoiceCorrect(btn) {
    btn.classList.add("is-correct");
  }

  function markChoiceTryAgain(btn) {
    btn.classList.remove("is-try-again");
    void btn.offsetWidth;
    btn.classList.add("is-try-again");
  }

  function updateSoundButton(els, isMuted) {
    els.soundBtn.classList.toggle("is-muted", isMuted);
    els.soundBtn.setAttribute("aria-pressed", String(isMuted));
    els.soundBtn.setAttribute("aria-label", isMuted ? "Unmute sound" : "Mute sound");
    els.soundOnIcon.classList.toggle("hidden", isMuted);
    els.soundOffIcon.classList.toggle("hidden", !isMuted);
  }

  function announce(els, message) {
    els.gameStatus.textContent = message;
  }

  function spawnPetals(els, count) {
    if (
      global.matchMedia &&
      global.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const colors = ["#FF6B6B", "#FFD166", "#FF9F43", "#F06595", "#4EA8DE"];
    const total = count || 12;

    for (let i = 0; i < total; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${12 + Math.random() * 76}%`;
      petal.style.bottom = `${18 + Math.random() * 28}%`;
      petal.style.backgroundColor = colors[i % colors.length];
      petal.style.animationDelay = `${Math.random() * 0.25}s`;
      els.celebrationLayer.appendChild(petal);

      petal.addEventListener(
        "animationend",
        () => {
          petal.remove();
        },
        { once: true }
      );
    }
  }

  global.SunnyGarden = global.SunnyGarden || {};
  global.SunnyGarden.UI = {
    getElements,
    showScreen,
    renderSunnyCharacters,
    setSunnyMood,
    renderProgress,
    renderCompleteFlowers,
    renderRound,
    setChoicesDisabled,
    markChoiceCorrect,
    markChoiceTryAgain,
    updateSoundButton,
    announce,
    spawnPetals
  };
})(window);
