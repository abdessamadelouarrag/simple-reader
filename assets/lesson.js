import {
  slides,
  objectives,
  discussion,
  dialogues,
  vocabulary,
  pastaQuestions,
  steakQuestions,
  neighbours,
  definitions,
  sentences,
  groups,
  sorting,
  situations,
  language,
  activities,
} from "./lesson-data.js";
import {
  escapeHTML as esc,
  mountQuestions,
  mountMatching,
  mountUnjumble,
  mountWriting,
} from "./activity.js";

const index = Number(document.body.dataset.slide) - 1;
const slide = slides[index];
const root = document.getElementById("lesson");
document.title = `${slide.title} · Boston English Center`;
root.className = `lesson ${slide.kind}`;
const heading = (eyebrow, title, description = "") =>
  `<header class="lesson-heading"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1>${description ? `<p class="intro">${description}</p>` : ""}</header>`;
const activityLink = (kind) =>
  `<a class="original-link" href="${activities[kind]}" target="_blank" rel="noopener noreferrer">Open original Wordwall activity <span aria-hidden="true">↗</span></a>`;
const transcript = (kind) =>
  `<div class="dialogue" data-transcript>${dialogues[kind].map(([role, text]) => `<p><strong class="${role.toLowerCase()}">${role}:</strong> ${esc(text)}</p>`).join("")}</div>`;
const listen = (text, label = "Listen") =>
  `<button class="listen-button" data-speak="${esc(text)}" aria-label="${esc(label)}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 5 6 9H3v6h3l5 4V5Zm4 3a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" stroke-linejoin="round" stroke-linecap="round"/></svg><span>${esc(label)}</span></button>`;
const video = (id, title, portrait = false) =>
  `<div class="video-block ${portrait ? "portrait" : ""}" data-video="${id}"><div class="video-stage"><button class="video-play" aria-label="Play ${esc(title)}"><img src="../assets/images/video-${id}.jpg" alt="" width="480" height="360"><span class="play-icon" aria-hidden="true">▶</span><span class="video-caption">${esc(title)}</span></button></div><a class="original-link" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer">Watch on YouTube <span aria-hidden="true">↗</span></a></div>`;

const renderers = {
  cover() {
    root.innerHTML = `<div class="cover-stripe" aria-hidden="true"></div><div class="cover-content"><p class="unit-label">A2 advanced<br>UNIT 4: “COMMON COMPLAINTS”</p><div class="cover-title"><p class="eyebrow">Lesson 2</p><h1>Restaurant<br>Complaints</h1></div><button class="text-button cover-start" data-reader-next>Start the lesson <span aria-hidden="true">→</span></button></div>`;
  },
  objectives() {
    root.innerHTML = `<div class="objectives-stripe" aria-hidden="true"></div><h1>Learning<br>Objectives</h1><div class="objectives-content"><p><strong>By the end of the lesson, students will be able to:</strong></p><ul>${objectives.map((o) => `<li>${o}</li>`).join("")}</ul></div>`;
  },
  neighbours() {
    root.innerHTML = `${heading("Practice 1 · Warm-up revision activity", "Neighbour Complaints", "Match the complaints with the responses.")}<div id="activity"></div>${activityLink("neighbours")}`;
    mountMatching(
      root.querySelector("#activity"),
      neighbours,
      "neighbours",
      [2, 4, 0, 3, 1],
    );
  },
  discussion() {
    root.innerHTML = `${heading("Discussion", "Restaurant Complaints")}<div class="discussion-content"><h2>Let’s talk.</h2><ol class="discussion-list">${discussion.map((q, i) => `<li><span class="discussion-number">0${i + 1}</span><p>${q}</p></li>`).join("")}</ol><p class="hint">Think about your own experiences and share with a partner.</p></div>`;
  },
  pasta() {
    root.innerHTML = `${heading("Let’s watch this video", "Restaurant Complaints")}<div class="dialogue-grid"><section aria-label="Restaurant complaints transcript">${transcript("pasta")}</section><aside class="media-aside">${video("xrjELw1ZKe8", "Restaurant Complaints")}<p class="hint">Listen for the problem, the apology, and the solution.</p>${listen(dialogues.pasta.map((p) => p.join(": ")).join(". "), "Listen to transcript")}</aside></div>`;
  },
  vocabulary() {
    const n = index === 5 ? 0 : 1;
    root.innerHTML = `${heading("Vocabulary", `New Vocabulary ${n + 1}`)}<div class="vocabulary-grid"><div class="vocabulary-art"><img src="../assets/images/${n ? "audio-icon" : "microphone"}.png" alt="" width="150" height="180"><p>Listen. Repeat.<br>Use it in a sentence.</p>${listen(vocabulary[n].map(([w, m]) => `${w}. ${m}`).join(". "), "Listen to all words")}</div><div class="vocabulary-table-wrap"><table class="vocabulary-table"><caption class="sr-only">New vocabulary ${n + 1}: words and meanings</caption><thead><tr><th scope="col">Word / Phrase</th><th scope="col">Meaning</th><th scope="col"><span class="sr-only">Pronunciation</span></th></tr></thead><tbody>${vocabulary[n].map(([word, meaning]) => `<tr><th scope="row">${word}</th><td>${meaning}</td><td>${listen(word, `Hear ${word}`)}</td></tr>`).join("")}</tbody></table></div></div>`;
  },
  "pasta-quiz"() {
    root.innerHTML = `${heading("Practice 2", "Watch Again & Do the Quiz", "Choose the correct answers, complete the sentences, then decide: true or false.")}<div id="activity"></div>`;
    mountQuestions(
      root.querySelector("#activity"),
      pastaQuestions,
      "pasta-quiz",
    );
  },
  definitions() {
    root.innerHTML = `${heading("Practice 2 · Vocabulary review", "Match the Words with Their Definitions")}<div id="activity"></div>`;
    mountMatching(
      root.querySelector("#activity"),
      definitions,
      "definitions",
      [3, 2, 0, 4, 1],
      "letters",
    );
  },
  sandwich() {
    root.innerHTML = `${heading("Restaurant Problems", "Handling Complaints About Food Orders", "After watching the video, practise reading it and role-play it.")}<div class="dialogue-grid"><section aria-label="Food order complaints transcript">${transcript("sandwich")}<div class="role-play"><strong>Your turn</strong><p>A: Customer · B: Waiter. Practise together, then swap roles.</p></div></section><aside class="media-aside">${video("sHpARrjhGj4", "A mistake with my order", true)}${listen(dialogues.sandwich.map((p) => p.join(": ")).join(". "), "Listen to transcript")}</aside></div>`;
  },
  steak() {
    root.innerHTML = `${heading("Listening", "Undercooked Steak Surprise", "Listen and choose the correct answer.")}<div class="listening-grid"><section><div class="speech-controls">${listen(dialogues.steak.map((p) => p.join(": ")).join(". "), "Listen to dialogue")}<span class="hint">Device voice</span></div>${transcript("steak")}</section><div id="activity"></div></div>`;
    mountQuestions(
      root.querySelector("#activity"),
      steakQuestions,
      "steak-quiz",
    );
  },
  language() {
    root.innerHTML = `${heading("New Language", "Apologies in a Restaurant", "Complaints & resolutions")}<div class="language-layout"><div class="language-art"><img src="../assets/images/microphone.png" alt="" width="110" height="140"><p>Apologize.<br>Respond politely.<br>Find a solution.</p></div><figure class="infographic"><button class="infographic-open" aria-label="Enlarge the restaurant apologies infographic"><img src="../assets/images/restaurant-apologies.png" alt="Illustrated restaurant conversations: apologizing, accepting an apology, and refusing an apology. All useful expressions are also available in the text below." width="1024" height="1536"></button><figcaption>Apologizing · Accepting an apology · Refusing an apology <button class="text-button" data-enlarge>View full image ↗</button></figcaption></figure></div><details class="language-text"><summary>Useful expressions · accessible text version</summary><div class="language-cards">${language.map((l) => `<section class="language-card ${l.color}"><h2>${l.title}</h2><p>${l.description}</p><ul>${l.expressions.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>${listen(l.expressions.join(" "), "Listen to expressions")}</section>`).join("")}</div></details><dialog class="image-dialog"><button class="button" data-close>Close image ×</button><img src="../assets/images/restaurant-apologies.png" alt="Full restaurant apologies infographic, including example scenarios and tips for great service" width="1024" height="1536"></dialog>`;
    const dialog = root.querySelector("dialog");
    const open = () => dialog.showModal();
    root.querySelector(".infographic-open").onclick = open;
    root.querySelector("[data-enlarge]").onclick = open;
    root.querySelector("[data-close]").onclick = () => dialog.close();
    dialog.onclick = (event) => {
      if (event.target === dialog) dialog.close();
    };
  },
  unjumble() {
    root.innerHTML = `${heading("Practice 3", "Complaining at a Restaurant", "Put the words in the correct order.")}<div class="unjumble-layout"><div id="activity"></div><details class="sentence-reference"><summary>Review the seven sentences</summary><ul>${sentences.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></details></div>${activityLink("unjumble")}`;
    mountUnjumble(root.querySelector("#activity"), sentences);
  },
  sort() {
    root.innerHTML = `${heading("Practice 4", "Sort the Sentences", "Sort out the sentences into the right group.")}<div class="group-labels">${groups.map((g, i) => `<span class="group-label group-${i}">${g}</span>`).join("")}</div><div id="activity"></div>${activityLink("sort")}`;
    mountQuestions(
      root.querySelector("#activity"),
      sorting.map(([question, answer]) => ({
        question,
        answer,
        options: groups,
      })),
      "sorting",
      { matching: true },
    );
  },
  situations() {
    const options = situations.map(([s]) => s);
    const questions = situations.flatMap(([, expressions], answer) =>
      expressions.map((question) => ({ question, answer, options })),
    );
    root.innerHTML = `${heading("Practice 5", "Restaurant Problems", "Match each polite expression to the situation where you would use it.")}<div id="activity"></div>${activityLink("situations")}`;
    mountQuestions(root.querySelector("#activity"), questions, "situations", {
      matching: true,
    });
  },
  writing() {
    root.innerHTML = `${heading("Writing", "A Complaint Email", "You had a problem at a restaurant last weekend. Write a short complaint email to the restaurant manager.")}<div class="writing-grid"><section class="writing-prompt"><h2>Include:</h2><ul><li>where you went</li><li>what the problem was</li><li>what the waiter did</li><li>what you want the restaurant to do</li></ul><p><strong>Use 40–60 words.</strong></p><h2>You can use these expressions:</h2><ul class="expression-list"><li>I visited your restaurant on…</li><li>There was a problem with…</li><li>The food was…</li><li>The waiter…</li><li>I would like…</li></ul></section><div id="activity"></div></div>`;
    mountWriting(root.querySelector("#activity"));
  },
  reflection() {
    root.innerHTML = `<div class="reflection-content"><p class="eyebrow">Before you go</p><h1>What is a new word / expression<br>you have learnt today?</h1><div id="activity"></div><p class="thanks">Thanks</p><button class="text-button" data-restart>↶ Back to the beginning</button></div>`;
    mountWriting(root.querySelector("#activity"), {
      id: "reflection",
      reflection: true,
    });
  },
};

renderers[slide.kind]();
root.insertAdjacentHTML(
  "beforeend",
  `<footer class="slide-footer"><span>Boston English Center · A2 · Unit 4</span><span>${String(index + 1).padStart(2, "0")} / 17</span></footer>`,
);

// These hooks are the reader's existing iframe contract. Re-entering a slide keeps
// answers and drafts; it only stops media and resets the scroll position.
window.setTheme = (theme) =>
  document.documentElement.classList.toggle("dark", theme === "dark");
window.stopSlideAudio = () => {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  root.querySelectorAll("[data-speak]").forEach((button) => {
    button.classList.remove("speaking");
    button.setAttribute("aria-pressed", "false");
  });
  root
    .querySelectorAll(".video-stage iframe")
    .forEach((frame) => frame.remove());
  root.querySelectorAll(".video-play").forEach((button) => {
    button.hidden = false;
  });
  root.querySelectorAll("dialog[open]").forEach((dialog) => dialog.close());
};
window.resetSlide = () => {
  window.stopSlideAudio();
  window.scrollTo(0, 0);
};
try {
  const parentTheme =
    window.parent !== window
      ? window.parent.document.documentElement.classList.contains("dark")
      : localStorage.getItem("editor-theme-preference") === "dark";
  window.setTheme(parentTheme ? "dark" : "light");
} catch {
  window.setTheme("light");
}

function navigate(action, targetIndex) {
  if (window.parent !== window)
    window.parent.postMessage(
      { type: "BEC_NAV", action, index: targetIndex },
      window.location.origin,
    );
  else
    window.location.href = `slide-${action === "first" ? 1 : Math.min(index + 2, slides.length)}.html`;
}
root
  .querySelector("[data-reader-next]")
  ?.addEventListener("click", () => navigate("next"));
root
  .querySelector("[data-restart]")
  ?.addEventListener("click", () => navigate("first"));
document.addEventListener("keydown", (event) => {
  if (
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.target.closest(
      'input, textarea, select, button, a, summary, [contenteditable="true"]',
    ) ||
    root.querySelector("dialog[open]")
  )
    return;
  if (
    ["ArrowRight", "ArrowLeft", " "].includes(event.key) &&
    window.parent !== window
  ) {
    event.preventDefault();
    navigate(event.key === "ArrowLeft" ? "prev" : "next");
  }
});

root.querySelectorAll("[data-video]").forEach((block) => {
  block.querySelector(".video-play").onclick = () => {
    window.stopSlideAudio();
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${block.dataset.video}?autoplay=1&rel=0`;
    frame.title = block.querySelector(".video-play").getAttribute("aria-label");
    frame.allow =
      "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    block.querySelector(".video-play").hidden = true;
    block.querySelector(".video-stage").append(frame);
  };
});

root.querySelectorAll("[data-speak]").forEach((button) => {
  button.setAttribute("aria-pressed", "false");
  if (!("speechSynthesis" in window)) {
    button.disabled = true;
    button.title =
      "Read the transcript: speech playback is unavailable in this browser.";
    return;
  }
  button.onclick = () => {
    const wasPlaying = button.classList.contains("speaking");
    window.stopSlideAudio();
    if (wasPlaying) return;
    const utterance = new SpeechSynthesisUtterance(button.dataset.speak);
    utterance.lang = "en-GB";
    utterance.rate = 0.88;
    const voices = speechSynthesis.getVoices();
    utterance.voice =
      voices.find((v) => v.lang === "en-GB") ||
      voices.find((v) => v.lang.startsWith("en")) ||
      null;
    utterance.onend = utterance.onerror = () => {
      button.classList.remove("speaking");
      button.setAttribute("aria-pressed", "false");
    };
    button.classList.add("speaking");
    button.setAttribute("aria-pressed", "true");
    speechSynthesis.speak(utterance);
  };
});
window.addEventListener("pagehide", () => window.stopSlideAudio());
