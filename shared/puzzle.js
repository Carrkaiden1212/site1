/**
 * Liberty Cipher — 4 sites only.
 * Sites 1–3: questions (global #1–15)
 * Site 4: grand finale — meta questions about earlier answers
 */
window.PUZZLE = {
  sites: {
    site1: {
      brand: "Liberty Cipher",
      tag: "Site 01 — ERLC",
      next: "../site2/",
      questionOffset: 0,
      questions: [
        {
          headline: "Three letters. Inventory computer for plates, records, and wanted lists — not the radio.",
          lede: "Abbreviation only. Remember this — you’ll need every answer later.",
          answer: "MDT",
        },
        {
          headline: "RCPD HQ is at 305 on this Boulevard. Name the Boulevard — not the city.",
          lede: "One word. “River City” is wrong.",
          answer: "ORCHARD",
        },
        {
          headline: "Which 300 Robux gamepass unlocks undercover / less-marked packages?",
          lede: "Not SWAT. Not the big customization pass.",
          answer: "DETECTIVE",
        },
        {
          headline: "NPC who loiters at the Chop Shop. First name only.",
          lede: "Not Bayou Bill. Not Ricky.",
          answer: "EDDIE",
        },
        {
          headline: "River City Fire & Rescue — official abbreviation.",
          lede: "Four letters. Not EMS. Not FIRE.",
          answer: "RCFR",
        },
      ],
    },

    site2: {
      brand: "Liberty Cipher",
      tag: "Site 02 — Ciphers",
      next: "../site3/",
      questionOffset: 5,
      questions: [
        {
          headline: "Decrypt: FLSKHU",
          lede: "Key: 3",
          answer: "CIPHER",
        },
        {
          headline: "ROT13 — decode: EBG13",
          lede: "Related to the cipher you just used.",
          answer: "ROT13",
        },
        {
          headline: "Binary → text: 01000001 01001100 01010000 01001000 01000001",
          lede: "One word.",
          answer: "ALPHA",
        },
        {
          headline: "Julius ____ — the cipher’s namesake.",
          lede: "One word.",
          answer: "CAESAR",
        },
        {
          headline: "The secret value that unlocks a cipher is called a ___",
          lede: "One word.",
          answer: "KEY",
        },
      ],
    },

    site3: {
      brand: "Liberty Cipher",
      tag: "Site 03 — Minecraft",
      next: "../site4/",
      questionOffset: 10,
      questions: [
        {
          headline: "Which deep stone variant sits under stone and needs a better pick than wood?",
          lede: "One word. Not “stone.”",
          answer: "DEEPSLATE",
        },
        {
          headline: "Chestplate-slot glide item found in End ships.",
          lede: "One word.",
          answer: "ELYTRA",
        },
        {
          headline: "Music disc Piglins may barter — nether beat, one word title.",
          lede: "As written on the disc.",
          answer: "PIGSTEP",
        },
        {
          headline: "Thrown weapon that returns when enchanted right — drowned drop.",
          lede: "One word.",
          answer: "TRIDENT",
        },
        {
          headline: "Desert zombie variant that does not burn in daylight.",
          lede: "One word. Write everything down before Site 4.",
          answer: "HUSK",
        },
      ],
    },

    // Site 4 = grand finals only (references global questions 1–15)
    site4: {
      brand: "Liberty Cipher",
      tag: "Site 04 — Grand Finals",
      next: null,
      questionOffset: 0,
      isGrand: true,
      questions: [
        {
          headline: "What is the answer to question 4, written backwards?",
          lede: "Letters only.",
          answer: "EIDDE",
        },
        {
          headline: "What is the answer to question 7 in ASCII binary? No spaces.",
          lede: "Every character counts — including digits.",
          // ROT13 → R O T 1 3
          answer: "0101001001001111010101000011000100110011",
        },
        {
          headline: "What’s another word for the answer to question 10? (4 letters, opens locks)",
          lede: "A synonym — not the original answer.",
          answer: "CODE",
        },
        {
          headline: "Take questions 1, 8, and 14. First letter of each answer, in that order.",
          lede: "Three letters.",
          answer: "MAT",
        },
        {
          headline: "Caesar-shift the answer to question 9 forward by 1.",
          lede: "Same length. Letters only.",
          answer: "DBFTBS",
        },
      ],
      reward: true,
    },
  },

  reward: {
    discord: "carrkaiden1212",
    text: "150 Robux",
  },
};

window.PuzzleUI = {
  normalize(value) {
    return String(value || "")
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");
  },

  getSiteId() {
    if (document.body.dataset.site) return document.body.dataset.site;
    const parts = window.location.pathname.split("/").filter(Boolean);
    return parts.find((p) => /^site\d+$/i.test(p)) || null;
  },

  bindSite() {
    const siteId = this.getSiteId();
    const site = window.PUZZLE.sites[siteId];
    if (!site) return;

    const brand = document.getElementById("brand");
    const tag = document.getElementById("tag");
    const headline = document.getElementById("headline");
    const lede = document.getElementById("lede");
    const form = document.getElementById("puzzle-form");
    const input = document.getElementById("answer");
    const feedback = document.getElementById("feedback");
    const reward = document.getElementById("reward");
    const progress = document.getElementById("progress");

    if (brand) brand.textContent = site.brand;
    if (tag) tag.textContent = site.tag;

    let index = 0;

    const show = () => {
      const q = site.questions[index];
      if (headline) headline.textContent = q.headline;
      if (lede) lede.textContent = q.lede;
      if (progress) {
        if (site.isGrand) {
          progress.textContent = `Final ${index + 1} / ${site.questions.length}`;
        } else {
          const globalNum = site.questionOffset + index + 1;
          progress.textContent = `Q${globalNum} / 15`;
        }
      }
      if (input) {
        input.value = "";
        input.placeholder = site.isGrand
          ? "From earlier answers"
          : input.getAttribute("data-placeholder") || "Answer";
        input.focus();
      }
      if (feedback) {
        feedback.textContent = "";
        feedback.className = "feedback";
      }
    };

    if (input && !input.getAttribute("data-placeholder")) {
      input.setAttribute("data-placeholder", input.placeholder || "Answer");
    }

    show();

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const guess = this.normalize(input.value);
      const expected = this.normalize(site.questions[index].answer);

      if (!guess) {
        feedback.textContent = "Enter an answer.";
        feedback.className = "feedback error";
        return;
      }

      if (guess !== expected) {
        feedback.textContent = site.isGrand
          ? "Wrong. Dig through your earlier answers."
          : "Denied. Dig deeper.";
        feedback.className = "feedback error";
        input.select();
        return;
      }

      const last = index >= site.questions.length - 1;

      if (!last) {
        feedback.textContent = "Clear.";
        feedback.className = "feedback ok";
        index += 1;
        window.setTimeout(show, 450);
        return;
      }

      // Finished this site
      if (site.reward) {
        form.hidden = true;
        if (headline) headline.textContent = "Prize unlocked";
        if (lede) lede.textContent = "All four sites cleared.";
        if (progress) progress.textContent = "Complete";
        if (reward) {
          reward.hidden = false;
          const prizeText = reward.querySelector(".prize-text");
          const handle = reward.querySelector(".handle");
          const cfg = window.PUZZLE.reward;
          if (handle) handle.textContent = cfg.discord;
          if (prizeText) {
            prizeText.textContent = `DM ${cfg.discord} on Discord for ${cfg.text}!`;
          }
        }
        return;
      }

      feedback.textContent = "Clear. Next site…";
      feedback.className = "feedback ok";
      window.setTimeout(() => {
        window.location.href = site.next;
      }, 700);
    });
  },
};

document.addEventListener("DOMContentLoaded", () => {
  if (document.body.dataset.site) {
    PuzzleUI.bindSite();
  }
});
