(function (global) {
  "use strict";

  const TOTAL_ROUNDS = 3;
  const NEXT_ROUND_DELAY_MS = 1350;

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function init() {
    const { Shapes, Audio, UI } = global.SunnyGarden;
    const els = UI.getElements();

    const state = {
      screen: "start",
      roundIndex: 0,
      sessionTargets: [],
      remainingDeck: [],
      targetShape: null,
      isTransitioning: false,
      roundTimerId: null
    };

    UI.renderSunnyCharacters(els, Shapes);
    UI.updateSoundButton(els, Audio.getMuted());
    UI.showScreen(els, "start");

    function clearPendingRoundTimer() {
      if (state.roundTimerId !== null) {
        clearTimeout(state.roundTimerId);
        state.roundTimerId = null;
      }
    }

    function speakTargetCue() {
      if (!state.targetShape) return;
      Audio.speak(`${state.targetShape.label} ढूंढो!`);
    }

    function buildSessionTargets() {
      // Draw from remainingDeck so consecutive sessions never repeat items until all 12 are used.
      const picked = [];
      for (let i = 0; i < TOTAL_ROUNDS; i++) {
        if (state.remainingDeck.length === 0) {
          const pickedIds = new Set(picked.map((item) => item.id));
          state.remainingDeck = shuffle(
            Shapes.LIST.filter((item) => !pickedIds.has(item.id))
          );
        }
        picked.push(state.remainingDeck.pop());
      }
      return picked;
    }

    function pickRoundShapes() {
      const target = state.sessionTargets[state.roundIndex];
      const distractors = shuffle(
        Shapes.LIST.filter((s) => s.id !== target.id)
      ).slice(0, 2);
      const choices = shuffle([target, ...distractors]);
      return { target, choices };
    }

    function startRound() {
      clearPendingRoundTimer();
      state.isTransitioning = false;

      const { target, choices } = pickRoundShapes();
      state.targetShape = target;

      UI.renderProgress(els, Shapes, state.roundIndex, TOTAL_ROUNDS);
      UI.setSunnyMood(els.gameSunny, null);
      UI.renderRound(els, Shapes, target, choices, handleChoiceSelect);
      UI.announce(els, `राउंड ${state.roundIndex + 1} / ${TOTAL_ROUNDS}. ${target.label} ढूंढो।`);

      speakTargetCue();
    }

    function startNewSession() {
      Audio.unlock();
      Audio.playTap();
      state.roundIndex = 0;
      state.sessionTargets = buildSessionTargets();
      state.screen = "game";
      UI.showScreen(els, "game");
      startRound();
    }

    function goToStart() {
      clearPendingRoundTimer();
      Audio.stopSpeech();
      Audio.playTap();
      state.isTransitioning = false;
      state.targetShape = null;
      state.screen = "start";
      UI.showScreen(els, "start");
    }

    function finishSession() {
      clearPendingRoundTimer();
      state.isTransitioning = false;
      state.screen = "complete";
      UI.renderCompleteFlowers(els, Shapes, TOTAL_ROUNDS);
      UI.showScreen(els, "complete");
      UI.spawnPetals(els, 18);
      Audio.playComplete();
      Audio.speak("वाह! तुमने सारे आकार ढूंढ लिए!");
    }

    function handleChoiceSelect(chosenShape, btnEl) {
      if (state.screen !== "game" || state.isTransitioning) return;

      if (chosenShape.id === state.targetShape.id) {
        state.isTransitioning = true;
        UI.setChoicesDisabled(els, true);
        UI.markChoiceCorrect(btnEl);
        UI.setSunnyMood(els.gameSunny, "is-happy");
        UI.spawnPetals(els, 10);

        const nextCompleted = state.roundIndex + 1;
        UI.renderProgress(els, Shapes, nextCompleted, TOTAL_ROUNDS);
        UI.announce(els, `शाबाश! ${chosenShape.label}!`);

        Audio.playCorrect();
        Audio.speak(`शाबाश! ${chosenShape.label}!`);

        state.roundTimerId = setTimeout(() => {
          state.roundIndex += 1;
          if (state.roundIndex >= TOTAL_ROUNDS) {
            finishSession();
          } else {
            startRound();
          }
        }, NEXT_ROUND_DELAY_MS);
      } else {
        UI.markChoiceTryAgain(btnEl);
        UI.setSunnyMood(els.gameSunny, "is-nudge");
        UI.announce(els, `यह ${chosenShape.label} है। फिर से कोशिश करो!`);

        Audio.playTryAgain();
        Audio.speak("फिर से कोशिश करो!");
      }
    }

    function toggleSound() {
      const nextMuted = !Audio.getMuted();
      Audio.setMuted(nextMuted);
      UI.updateSoundButton(els, nextMuted);
      if (!nextMuted) {
        Audio.playTap();
      }
    }

    // Wire UI buttons
    els.playBtn.addEventListener("click", startNewSession);
    els.playAgainBtn.addEventListener("click", startNewSession);
    els.homeBtn.addEventListener("click", goToStart);
    els.soundBtn.addEventListener("click", toggleSound);

    els.repeatCueBtn.addEventListener("click", () => {
      if (state.screen !== "game") return;
      Audio.unlock();
      Audio.playTap();
      speakTargetCue();
    });

    els.targetSign.addEventListener("click", () => {
      if (state.screen !== "game") return;
      Audio.unlock();
      Audio.playTap();
      speakTargetCue();
    });

    // Keyboard accessibility (1/2/3 to pick choices, R to repeat cue, M to mute, Escape for home)
    document.addEventListener("keydown", (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const key = event.key.toLowerCase();

      if (key === "m") {
        toggleSound();
        return;
      }

      if (state.screen === "game") {
        if (key === "1" || key === "2" || key === "3") {
          const idx = Number(key) - 1;
          const card = els.choicesGrid.querySelector(
            `.choice-card[data-choice-index="${idx}"]`
          );
          if (card && !card.disabled) {
            card.click();
          }
        } else if (key === "r") {
          Audio.unlock();
          speakTargetCue();
        } else if (key === "escape") {
          goToStart();
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})(window);
