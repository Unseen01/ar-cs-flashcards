/**
 * hud.js
 * Shared interactive HUD state reducer and DOM renderer for both ar.html and preview.html.
 * Handles card info facts, Play/Pause, clamped Scale (-/+/Reset), and 1-question Mini-Quiz.
 */

import { getCardById } from './cards-data.js';

export const SCALE_MIN = 0.5;
export const SCALE_MAX = 1.8;
export const SCALE_STEP = 0.15;

/**
 * Clamps a numeric scale factor to [SCALE_MIN, SCALE_MAX] and removes float drift.
 */
export function clampScale(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return 1.0;
  const clamped = Math.min(SCALE_MAX, Math.max(SCALE_MIN, num));
  return Math.round(clamped * 100) / 100;
}

/**
 * Returns the initial HUD state object.
 */
export function createHudState() {
  return {
    activeCardId: null,
    isPaused: false,
    scale: 1.0,
    quizOpen: false,
    selectedOption: null
  };
}

/**
 * Pure state reducer so HUD transitions are 100% predictable and unit-testable.
 */
export function reduceHudAction(state, action) {
  switch (action.type) {
    case 'SELECT_CARD': {
      const card = getCardById(action.cardId);
      if (!card) return state;
      const isSwitching = state.activeCardId !== card.id;
      return {
        ...state,
        activeCardId: card.id,
        selectedOption: isSwitching ? null : state.selectedOption
      };
    }
    case 'MARKER_LOST': {
      // Only clear HUD if the lost marker is the currently active one
      if (state.activeCardId !== Number(action.cardId)) return state;
      return {
        ...state,
        activeCardId: null,
        quizOpen: false,
        selectedOption: null
      };
    }
    case 'TOGGLE_PAUSE':
      return { ...state, isPaused: !state.isPaused };
    case 'SCALE_DELTA':
      return { ...state, scale: clampScale(state.scale + Number(action.delta || 0)) };
    case 'SCALE_RESET':
      return { ...state, scale: 1.0 };
    case 'TOGGLE_QUIZ':
      return { ...state, quizOpen: !state.quizOpen };
    case 'ANSWER_QUIZ':
      return { ...state, selectedOption: Number(action.optionIndex) };
    default:
      return state;
  }
}

/**
 * Initializes the interactive HUD inside `rootEl`.
 */
export function initHud({ rootEl, mode = 'ar', onStateChange = () => {} }) {
  let state = createHudState();

  function render() {
    const card = getCardById(state.activeCardId);

    if (!card) {
      rootEl.innerHTML = `
        <div class="hud-card hud-idle">
          <div class="hud-idle-dot"></div>
          <div>
            <strong>${mode === 'ar' ? 'Point camera at a Card 0–3 marker' : 'Select a CS/IT Card above'}</strong>
            <p class="hud-muted">${mode === 'ar' ? 'Need markers? Open Printable Cards or switch to 3D Preview.' : 'Drag on the 3D viewport to inspect the model.'}</p>
          </div>
        </div>
      `;
      return;
    }

    const factsHtml = card.facts.map((fact) => `<li>${fact}</li>`).join('');
    const quizHtml = state.quizOpen
      ? `
        <div class="hud-quiz">
          <p class="hud-quiz-q">${card.quiz.question}</p>
          <div class="hud-quiz-options">
            ${card.quiz.options
              .map((opt, idx) => {
                let cls = 'hud-quiz-opt';
                if (state.selectedOption !== null) {
                  if (idx === card.quiz.answerIndex) cls += ' is-correct';
                  else if (idx === state.selectedOption) cls += ' is-wrong';
                }
                return `<button type="button" class="${cls}" data-action="answer" data-index="${idx}">${opt}</button>`;
              })
              .join('')}
          </div>
          ${
            state.selectedOption !== null
              ? `<p class="hud-quiz-feedback ${state.selectedOption === card.quiz.answerIndex ? 'ok' : 'err'}">
                  ${state.selectedOption === card.quiz.answerIndex ? 'Correct! ' : 'Not quite — '}
                  ${card.quiz.explanation}
                </p>`
              : ''
          }
        </div>
      `
      : '';

    rootEl.innerHTML = `
      <div class="hud-card" style="--card-accent: ${card.accent}">
        <div class="hud-header">
          <div>
            <span class="hud-badge">${card.badge} · ${card.subtitle}</span>
            <h2 class="hud-title">${card.title}</h2>
          </div>
          <span class="hud-scale-readout">${state.scale.toFixed(2)}×</span>
        </div>

        <ul class="hud-facts">${factsHtml}</ul>

        <div class="hud-controls">
          <button type="button" class="hud-btn" data-action="toggle-pause">
            ${state.isPaused ? '▶ Play' : '⏸ Pause'}
          </button>
          <button type="button" class="hud-btn" data-action="scale-down" aria-label="Scale down">−</button>
          <button type="button" class="hud-btn" data-action="scale-reset" aria-label="Reset scale">1×</button>
          <button type="button" class="hud-btn" data-action="scale-up" aria-label="Scale up">+</button>
          <button type="button" class="hud-btn hud-btn-accent" data-action="toggle-quiz">
            ${state.quizOpen ? 'Hide Quiz' : 'Mini Quiz'}
          </button>
        </div>

        ${quizHtml}
      </div>
    `;
  }

  function dispatch(action) {
    state = reduceHudAction(state, action);
    render();
    onStateChange(state);
    return state;
  }

  // Event delegation for HUD buttons
  rootEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'toggle-pause') dispatch({ type: 'TOGGLE_PAUSE' });
    else if (action === 'scale-down') dispatch({ type: 'SCALE_DELTA', delta: -SCALE_STEP });
    else if (action === 'scale-up') dispatch({ type: 'SCALE_DELTA', delta: SCALE_STEP });
    else if (action === 'scale-reset') dispatch({ type: 'SCALE_RESET' });
    else if (action === 'toggle-quiz') dispatch({ type: 'TOGGLE_QUIZ' });
    else if (action === 'answer') dispatch({ type: 'ANSWER_QUIZ', optionIndex: Number(btn.dataset.index) });
  });

  render();

  return {
    dispatch,
    getState: () => state
  };
}
