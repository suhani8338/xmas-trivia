"use strict";

const points = [10, 20, 30, 40, 50];
const storageKey = "christmas-trivia-played-v1";
const grid = document.getElementById("grid");
const boardTitle = document.getElementById("board-title");
const boardTabs = Array.from(document.querySelectorAll(".board-tab[data-board]"));
const progress = document.getElementById("progress");
const boardNote = document.getElementById("board-note");
const storageWarning = document.getElementById("storage-warning");
const dialog = document.getElementById("clue-dialog");
const categoryTitle = document.getElementById("clue-category");
const clueValue = document.getElementById("clue-value");
const card = document.getElementById("clue-card");
const questionFace = document.getElementById("question-face");
const answerFace = document.getElementById("answer-face");
const questionText = document.getElementById("question-text");
const answerText = document.getElementById("answer-text");
const announcement = document.getElementById("answer-announcement");
const action = document.getElementById("clue-action");
const played = new Set();
let activeBoard = 0;
let activeClue = null;

function warnStorage(error) {
  console.warn("Trivia Night could not access saved progress.", error);
  storageWarning.textContent = "Saved progress is unavailable. Keep this page open to retain your progress.";
  storageWarning.hidden = false;
}

function loadProgress() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === null) return;
    const ids = JSON.parse(saved);
    if (!Array.isArray(ids) || !ids.every((id) => typeof id === "string")) {
      throw new Error("Invalid saved clue list");
    }
    ids.forEach((id) => played.add(id));
  } catch (error) {
    warnStorage(error);
  }
}

function renderBoard() {
  const categories = BOARDS[activeBoard];
  const fragment = document.createDocumentFragment();
  let available = 0;
  let used = 0;

  boardTitle.textContent = `Board ${activeBoard + 1}`;
  boardTabs.forEach((tab, index) => tab.setAttribute("aria-pressed", String(index === activeBoard)));

  categories.forEach((category, index) => {
    const heading = document.createElement("h3");
    heading.className = "category";
    heading.textContent = category.name || `Category ${index + 1}`;
    fragment.append(heading);
  });

  points.forEach((value, row) => {
    categories.forEach((category, column) => {
      const id = `${activeBoard}-${column}-${row}`;
      const tile = document.createElement("button");
      const clue = category.clues[row];
      const isPlayed = Boolean(clue) && played.has(id);
      const label = `${category.name || `Category ${column + 1}`}, ${value} points`;

      tile.type = "button";
      tile.className = "tile";
      tile.dataset.clue = id;
      tile.disabled = !clue || isPlayed;
      tile.classList.toggle("is-played", isPlayed);
      tile.textContent = isPlayed ? "\u2727" : clue ? value : "\u2014";
      tile.setAttribute("aria-label", isPlayed ? `${label}, played` : clue ? label : `${label}, not yet added`);

      if (clue) {
        available += 1;
        if (isPlayed) used += 1;
        else tile.addEventListener("click", () => openClue(id, category.name, value, clue));
      }
      fragment.append(tile);
    });
  });

  grid.replaceChildren(fragment);
  progress.textContent = available ? `${used} / ${available} played` : "No questions added yet";
  boardNote.hidden = available !== 0;
}

function openClue(id, category, value, [question, answer]) {
  activeClue = id;
  categoryTitle.textContent = category;
  clueValue.textContent = `${value} points`;
  questionText.textContent = question;
  answerText.textContent = answer;
  announcement.textContent = "";
  card.classList.remove("is-flipped");
  questionFace.removeAttribute("aria-hidden");
  answerFace.setAttribute("aria-hidden", "true");
  action.textContent = "Show answer";
  dialog.showModal();
}

action.addEventListener("click", () => {
  if (played.has(activeClue)) {
    dialog.close();
    return;
  }

  played.add(activeClue);
  card.classList.add("is-flipped");
  questionFace.setAttribute("aria-hidden", "true");
  answerFace.removeAttribute("aria-hidden");
  announcement.textContent = `Answer: ${answerText.textContent}`;
  action.textContent = "Back to board";

  try {
    localStorage.setItem(storageKey, JSON.stringify([...played]));
    storageWarning.hidden = true;
  } catch (error) {
    warnStorage(error);
  }
});

document.getElementById("close-clue").addEventListener("click", () => dialog.close());
dialog.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  event.preventDefault();
  dialog.close();
});
dialog.addEventListener("close", () => {
  const priorClue = activeClue;
  activeClue = null;
  if (played.has(priorClue)) {
    renderBoard();
    (grid.querySelector(".tile:enabled") || boardTabs[activeBoard]).focus();
  } else {
    grid.querySelector(`[data-clue="${priorClue}"]`)?.focus();
  }
});

boardTabs.forEach((tab, index) => tab.addEventListener("click", () => {
  if (index === activeBoard) return;
  activeBoard = index;
  renderBoard();
}));

document.getElementById("reset-game").addEventListener("click", () => {
  if (!confirm("Start a new game? All played questions on both boards will be restored.")) return;
  played.clear();
  try {
    localStorage.removeItem(storageKey);
  } catch (error) {
    warnStorage(error);
  }
  activeBoard = 0;
  renderBoard();
});

loadProgress();
renderBoard();
