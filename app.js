const $ = (id) => document.getElementById(id);

// Mobile navigation
const menuToggle = $("menuToggle");
const nav = $("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Footer year
$("year").textContent = new Date().getFullYear();

// NFC / Google review link demo
let savedReviewUrl = "";
$("saveDemoLink").addEventListener("click", () => {
  const value = $("reviewUrl").value.trim();
  const status = $("demoStatus");
  try {
    const parsed = new URL(value);
    if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Invalid protocol");
    savedReviewUrl = parsed.href;
    status.textContent = "Demo link saved. Tap “Preview review page” to test it.";
  } catch {
    savedReviewUrl = "";
    status.textContent = "Please enter a valid Google review URL starting with https://";
  }
});
$("demoTap").addEventListener("click", () => {
  if (!savedReviewUrl) {
    $("demoStatus").textContent = "Add and save your Google review link first.";
    $("reviewUrl").focus();
    return;
  }
  window.open(savedReviewUrl, "_blank", "noopener,noreferrer");
});

// Review calculator
const visits = $("dailyVisits");
const rate = $("askRate");
const days = $("openDays");
function updateCalculator() {
  const v = Number(visits.value), r = Number(rate.value), d = Number(days.value);
  $("visitsValue").textContent = v;
  $("rateValue").textContent = `${r}%`;
  $("daysValue").textContent = d;
  $("monthlyResult").textContent = Math.round(v * r / 100 * d).toLocaleString();
  $("equation").textContent = `${v} visits × ${r}% × ${d} days`;
}
[visits, rate, days].forEach((el) => el.addEventListener("input", updateCalculator));
updateCalculator();

// Pilot planner
$("generatePlan").addEventListener("click", () => {
  const name = $("businessName").value.trim() || "Your business";
  const type = $("businessType").value;
  const locations = Math.max(1, Math.min(50, Number($("locations").value) || 1));
  const cards = Math.max(1, Math.min(100, Number($("cards").value) || 1));
  const duration = $("pilotLength").value;
  const output = $("pilotOutput");
  output.innerHTML = `
    <div class="plan-title">YOUR UB TAP PILOT OUTLINE</div>
    <h3>${escapeHtml(name)}</h3>
    <div class="plan-meta">${escapeHtml(type)} · ${locations} location${locations === 1 ? "" : "s"} · ${cards} card${cards === 1 ? "" : "s"} · ${escapeHtml(duration)}</div>
    <h4>1. Set up</h4>
    <ul><li>Choose the Google review link for each participating location.</li><li>Test the link on compatible phones before placing the cards.</li><li>Agree on card placement with the team.</li></ul>
    <h4>2. Run the pilot</h4>
    <ul><li>Place cards where customers can notice them without feeling pressured.</li><li>Invite customers to leave honest feedback, with no reward or rating condition.</li><li>Check weekly that each card still opens the correct business page.</li></ul>
    <h4>3. Review what you learned</h4>
    <ul><li>Ask staff whether the setup is easy to explain and use.</li><li>Compare review activity before and during the pilot, while accounting for other factors.</li><li>Decide whether to adjust placement, staff guidance, or the number of cards.</li></ul>
    <p class="small-note">This is a planning template, not a promise of review volume. Customers must always choose freely whether to post.</p>
    <button class="button button-primary" id="copyPlan" type="button">Copy pilot outline ↗</button>
  `;
  $("copyPlan").addEventListener("click", async () => {
    const text = `${name} — UB Tap pilot\n${type} | ${locations} location(s) | ${cards} card(s) | ${duration}\n\nSet up: Choose and test each Google review link; agree on card placement.\nRun: Place cards naturally; invite honest, voluntary feedback; check links weekly.\nReview: Ask staff for feedback; compare review activity cautiously; decide what to adjust.\n\nNo guaranteed results. Customers choose freely whether to post.`;
    const button = $("copyPlan");
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied ✓";
    } catch {
      button.textContent = "Copy unavailable in this browser";
    }
  });
});

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}
