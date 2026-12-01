// Small, dependency-free activity primitives shared by the iframe slides.
export const escapeHTML = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
const keyFor = (id) => `bec:a2:u4:l2:v1:${id}`;
export function readSaved(id, fallback) {
  try {
    return JSON.parse(localStorage.getItem(keyFor(id))) ?? fallback;
  } catch {
    return fallback;
  }
}
export function save(id, value) {
  try {
    localStorage.setItem(keyFor(id), JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const actions =
  '<div class="activity-actions"><button class="button" type="submit">Check answers</button><button class="button secondary" type="reset">Try again</button><p class="result" role="status" aria-live="polite"></p></div>';

// Used for multiple choice, sentence completion and all matching exercises.
export function mountQuestions(root, questions, id, { matching = false } = {}) {
  const restored = readSaved(id, []);
  const answers = Array.isArray(restored) ? restored : [];
  root.innerHTML = `<form class="question-form ${matching ? "matching-form" : ""}"><div class="questions">${questions
    .map(
      (q, i) => `
    <fieldset class="question" data-question="${i}"><legend><span class="question-number">${String(i + 1).padStart(2, "0")}</span>${escapeHTML(q.question)}</legend>
    ${q.options ? (matching ? `<label class="sr-only" for="answer-${i}">Response for ${escapeHTML(q.question)}</label><select id="answer-${i}" name="answer-${i}"><option value="">Choose a response…</option>${q.options.map((option, j) => `<option value="${j}">${escapeHTML(option)}</option>`).join("")}</select>` : `<div class="options">${q.options.map((option, j) => `<label class="option"><input type="radio" name="answer-${i}" value="${j}"><span>${escapeHTML(option)}</span></label>`).join("")}</div>`) : `<label class="sr-only" for="answer-${i}">Missing word</label><input id="answer-${i}" name="answer-${i}" type="text" class="word-input" placeholder="Type the missing word" autocomplete="off">`}
    <p class="answer-feedback" aria-live="polite"></p></fieldset>`,
    )
    .join("")}</div>${actions}
    <details class="answer-key"><summary>Show answer key</summary><ol>${questions.map((q) => `<li>${escapeHTML(q.options ? q.options[q.answer] : q.answer)}</li>`).join("")}</ol></details></form>`;
  const form = root.querySelector("form");
  questions.forEach((q, i) => {
    if (q.options && !matching) {
      const radio = [...form.querySelectorAll(`[name="answer-${i}"]`)].find(
        (el) => el.value === String(answers[i]),
      );
      if (radio) radio.checked = true;
    } else form.elements[`answer-${i}`].value = answers[i] ?? "";
  });
  const clearFeedback = () => {
    root.querySelectorAll(".question").forEach((el) => {
      el.classList.remove("correct", "incorrect");
      el.querySelector(".answer-feedback").textContent = "";
    });
    root.querySelector(".result").textContent = "";
  };
  form.addEventListener("input", () => {
    clearFeedback();
    save(
      id,
      questions.map((_, i) => form.elements[`answer-${i}`].value),
    );
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let score = 0;
    questions.forEach((q, i) => {
      const value = form.elements[`answer-${i}`].value;
      const correct =
        value.trim().toLocaleLowerCase() ===
        String(q.answer).toLocaleLowerCase();
      score += Number(correct);
      const fieldset = root.querySelector(`[data-question="${i}"]`);
      fieldset.classList.toggle("correct", correct);
      fieldset.classList.toggle("incorrect", !correct);
      fieldset.querySelector(".answer-feedback").textContent = correct
        ? "✓ Correct"
        : value
          ? "Try again."
          : "Choose or enter an answer.";
    });
    root.querySelector(".result").textContent =
      `${score} / ${questions.length} correct${score === questions.length ? " — well done!" : ". Review your answers and try again."}`;
  });
  form.addEventListener("reset", () => {
    save(id, []);
    clearFeedback();
    root.querySelector(".answer-key").open = false;
  });
}

export function mountMatching(root, pairs, id, order, prefix = "") {
  const options = order.map(
    (index, i) =>
      `${prefix ? String.fromCharCode(97 + i) + ") " : ""}${pairs[index][1]}`,
  );
  mountQuestions(
    root,
    pairs.map(([question], i) => ({
      question,
      options,
      answer: order.indexOf(i),
    })),
    id,
    { matching: true },
  );
}

export function mountUnjumble(root, sentences) {
  let current = 0;
  let selected = [];
  let words = [];
  const answers = readSaved("unjumble", {});
  const completed =
    answers && typeof answers === "object" && !Array.isArray(answers)
      ? answers
      : {};
  function render() {
    const correct = sentences[current].split(" ");
    // Rotate the words rather than randomising on every render: stable for keyboard users.
    const offset = Math.max(1, Math.floor(correct.length / 2));
    words = [...correct.slice(offset), ...correct.slice(0, offset)];
    selected = [];
    root.innerHTML = `<div class="sentence-progress"><span>Sentence ${current + 1} of ${sentences.length}</span><span>${Object.keys(completed).filter((k) => completed[k]).length} completed</span></div>
      <p id="word-instructions" class="hint">Tap words in order, or drag them into the sentence. Tap an answer word to return it.</p>
      <div class="sentence-answer" aria-label="Your sentence" aria-describedby="word-instructions"><span class="placeholder">Build your sentence here…</span></div>
      <div class="word-bank" aria-label="Available words"></div>
      <div class="activity-actions"><button class="button" data-check>Check sentence</button><button class="button secondary" data-clear>Start over</button><p class="result" role="status"></p></div>
      <div class="sentence-navigation"><button class="text-button" data-prev ${current === 0 ? "disabled" : ""}>← Previous sentence</button><button class="text-button" data-next ${current === sentences.length - 1 ? "disabled" : ""}>Next sentence →</button></div>`;
    update();
    root.querySelector("[data-check]").onclick = () => {
      const correctAnswer =
        selected.map((i) => words[i]).join(" ") === sentences[current];
      completed[current] = correctAnswer;
      save("unjumble", completed);
      root.querySelector(".result").textContent = correctAnswer
        ? "✓ Correct — read it aloud!"
        : "Not quite. Check the word order and try again.";
      root.querySelector(".sentence-progress span:last-child").textContent =
        `${Object.values(completed).filter(Boolean).length} completed`;
    };
    root.querySelector("[data-clear]").onclick = () => {
      selected = [];
      update();
    };
    root.querySelector("[data-prev]").onclick = () => {
      current--;
      render();
    };
    root.querySelector("[data-next]").onclick = () => {
      current++;
      render();
    };
    const target = root.querySelector(".sentence-answer");
    target.addEventListener("dragover", (event) => event.preventDefault());
    target.addEventListener("drop", (event) => {
      event.preventDefault();
      const index = Number(event.dataTransfer.getData("text/plain"));
      if (
        Number.isInteger(index) &&
        index >= 0 &&
        index < words.length &&
        !selected.includes(index)
      ) {
        selected.push(index);
        update();
      }
    });
  }
  function update() {
    const bank = root.querySelector(".word-bank");
    const answer = root.querySelector(".sentence-answer");
    bank.replaceChildren();
    answer.replaceChildren();
    words.forEach((word, i) => {
      if (selected.includes(i)) return;
      const button = document.createElement("button");
      button.className = "word-chip";
      button.textContent = word;
      button.draggable = true;
      button.onclick = () => {
        selected.push(i);
        update();
        root.querySelector(".word-bank button")?.focus();
      };
      button.ondragstart = (event) =>
        event.dataTransfer.setData("text/plain", String(i));
      bank.append(button);
    });
    selected.forEach((i) => {
      const button = document.createElement("button");
      button.className = "word-chip placed";
      button.textContent = words[i];
      button.setAttribute("aria-label", `Remove ${words[i]} from sentence`);
      button.onclick = () => {
        selected = selected.filter((index) => index !== i);
        update();
      };
      answer.append(button);
    });
    if (!selected.length) {
      const placeholder = document.createElement("span");
      placeholder.className = "placeholder";
      placeholder.textContent = "Build your sentence here…";
      answer.append(placeholder);
    }
    root.querySelector(".result").textContent = "";
  }
  render();
}

export function mountWriting(
  root,
  { id = "writing", reflection = false } = {},
) {
  const stored = readSaved(id, "");
  const text = typeof stored === "string" ? stored : "";
  root.innerHTML = `<div class="writing-paper"><div class="email-header">${reflection ? "My new word or expression" : "To: The restaurant manager"}</div><label class="sr-only" for="draft">${reflection ? "Write a word or expression you learnt today" : "Your complaint email"}</label><textarea id="draft" spellcheck="true" placeholder="${reflection ? "Today I learnt…" : "Dear Manager,\n\nI visited your restaurant on…"}"></textarea><div class="writing-meta"><span class="word-count" aria-live="polite"></span><span class="save-status" role="status"></span></div></div><div class="activity-actions"><button class="button" data-download>Download ${reflection ? "my note" : "email"}</button><button class="button secondary" data-clear>Clear draft</button></div>`;
  const textarea = root.querySelector("textarea");
  textarea.value = text;
  function update(persist = true) {
    const count = textarea.value.trim().match(/\S+/gu)?.length || 0;
    const counter = root.querySelector(".word-count");
    counter.textContent = `${count} word${count === 1 ? "" : "s"}${reflection ? "" : " · target 40–60"}`;
    counter.classList.toggle(
      "in-range",
      !reflection && count >= 40 && count <= 60,
    );
    const saved = persist ? save(id, textarea.value) : true;
    root.querySelector(".save-status").textContent = persist
      ? saved
        ? "Saved on this device"
        : "Could not save · download your draft"
      : text
        ? "Restored from this device"
        : "";
  }
  textarea.addEventListener("input", () => update());
  root.querySelector("[data-clear]").onclick = () => {
    // A second click confirms clearing a potentially valuable draft.
    const button = root.querySelector("[data-clear]");
    if (button.dataset.confirm !== "true" && textarea.value) {
      button.dataset.confirm = "true";
      button.textContent = "Confirm clear draft";
      return;
    }
    textarea.value = "";
    button.dataset.confirm = "";
    button.textContent = "Clear draft";
    update();
    textarea.focus();
  };
  textarea.addEventListener("input", () => {
    const button = root.querySelector("[data-clear]");
    button.dataset.confirm = "";
    button.textContent = "Clear draft";
  });
  root.querySelector("[data-download]").onclick = () => {
    const url = URL.createObjectURL(
      new Blob([textarea.value], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = reflection
      ? "my-new-expression.txt"
      : "restaurant-complaint-email.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  update(false);
}
