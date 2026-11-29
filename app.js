(function () {
  "use strict";

  const form = document.getElementById("lookup-form");
  const input = document.getElementById("number-input");
  const warning = document.getElementById("warning");
  const result = document.getElementById("result");

  const SIDES = [
    { key: "left", prefix: "L" },
    { key: "right", prefix: "R" },
    { key: "bottom", prefix: "B" },
  ];

  // ---------- Build a fast lookup from the config ----------
  // numberIndex: "91911" -> { sectionIndex, side, boxIndex }
  const numberIndex = new Map();
  const rangeIndex = []; // { lo, hi, loc }
  let catchAllLoc = null;

  SECTIONS.forEach((section, sectionIndex) => {
    SIDES.forEach(({ key }) => {
      (section[key] || []).forEach((box, boxIndex) => {
        const loc = { sectionIndex, side: key, boxIndex };
        if (box.catchAll) catchAllLoc = loc;
        (box.numbers || []).forEach((entry) => {
          const parts = String(entry).split("-").map((s) => s.trim());
          if (parts.length === 2) {
            rangeIndex.push({ lo: Number(parts[0]), hi: Number(parts[1]), loc });
          } else {
            numberIndex.set(parts[0], loc);
          }
        });
      });
    });
  });

  function findBox(num) {
    if (numberIndex.has(num)) return numberIndex.get(num);
    const n = Number(num);
    const hit = rangeIndex.find((r) => n >= r.lo && n <= r.hi);
    return hit ? hit.loc : null;
  }

  // ---------- Text shown inside a box ----------
  function boxText(box) {
    if (box.label) return box.label;
    const nums = box.numbers || [];
    if (nums.length === 0) return "";
    if (nums.length <= 2) return nums.join(", ");
    return `${nums[0]} + ${nums.length - 1} more`;
  }

  // ---------- Render ----------
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function renderMessage(text) {
    result.replaceChildren(el("div", "message", text));
  }

  function renderSection(loc, num) {
    const section = SECTIONS[loc.sectionIndex];
    const card = el("div", "section-card");

    const sideLabel = { left: "Left", right: "Right", bottom: "Bottom" }[loc.side];
    const prefix = SIDES.find((s) => s.key === loc.side).prefix;
    const head = el("div", "section-head");
    head.append(
      el("h2", null, section.name),
      el("span", "answer", `${num} → ${sideLabel} OTR ${prefix}${loc.boxIndex + 1}`)
    );

    const u = el("div", "u-shape");
    SIDES.forEach(({ key, prefix }) => {
      const col = el("div", `side ${key}`);
      (section[key] || []).forEach((box, i) => {
        const b = el("div", "box");
        b.append(el("span", "box-id", `${prefix}${i + 1}`));
        const t = boxText(box);
        if (t) b.append(el("span", "box-text", t));
        if (box.numbers && box.numbers.length) b.title = box.numbers.join(", ");
        if (loc.side === key && loc.boxIndex === i) {
          b.classList.add("highlight");
          b.setAttribute("aria-current", "true");
        }
        col.append(b);
      });
      u.append(col);
    });
    u.append(el("div", "middle", section.name));

    card.append(head, u);
    result.replaceChildren(card);
  }

  // ---------- Input handling ----------
  function showWarning(show) {
    warning.hidden = !show;
    input.classList.toggle("invalid", show);
  }

  // Only allow digits to be typed/pasted
  input.addEventListener("input", () => {
    const cleaned = input.value.replace(/\D/g, "").slice(0, 5);
    if (cleaned !== input.value) input.value = cleaned;
    if (!warning.hidden && cleaned.length === 5) showWarning(false);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const num = input.value.trim();

    if (!/^\d{5}$/.test(num)) {
      showWarning(true);
      result.replaceChildren();
      return;
    }
    showWarning(false);

    const prefixed = VALID_PREFIXES.some((p) => num.startsWith(p));
    let loc = null;

    if (!prefixed) {
      loc = catchAllLoc;
      if (!loc) return renderMessage("No catch-all box is configured.");
    } else {
      loc = findBox(num);
      if (!loc) return renderMessage("ZIP Not Found");
    }

    renderSection(loc, num);
    input.select();
  });

  // ---------- Service worker (offline / installable) ----------
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
})();
