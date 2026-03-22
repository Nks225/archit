const header = document.getElementById("mainHeader");
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelectorAll(".nav__link");

const finderForm = document.getElementById("finderForm");
const searchInput = document.getElementById("searchInput");
const roleSelect = document.getElementById("roleSelect");
const stageSelect = document.getElementById("stageSelect");
const formatSelect = document.getElementById("formatSelect");
const resetFiltersButton = document.getElementById("resetFilters");
const resultCounter = document.getElementById("resultCounter");
const emptyState = document.getElementById("emptyState");
const cards = Array.from(document.querySelectorAll(".partner-card"));

const waitlistForm = document.getElementById("waitlistForm");
const emailInput = document.getElementById("emailInput");
const ctaMessage = document.getElementById("ctaMessage");

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .trim();
}

function openMenu() {
  header.classList.add("header--menu-open");
  navToggle.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  header.classList.remove("header--menu-open");
  navToggle.setAttribute("aria-expanded", "false");
}

function toggleMenu() {
  if (header.classList.contains("header--menu-open")) {
    closeMenu();
  } else {
    openMenu();
  }
}

function matchesCard(card) {
  const query = normalize(searchInput.value);
  const selectedRole = normalize(roleSelect.value);
  const selectedStage = normalize(stageSelect.value);
  const selectedFormat = normalize(formatSelect.value);

  const role = normalize(card.dataset.role);
  const stage = normalize(card.dataset.stage);
  const format = normalize(card.dataset.format);
  const keywords = normalize(card.dataset.keywords);
  const content = normalize(card.textContent);

  const queryMatch = !query || keywords.includes(query) || content.includes(query);
  const roleMatch = !selectedRole || role === selectedRole;
  const stageMatch = !selectedStage || stage === selectedStage;
  const formatMatch = !selectedFormat || format === selectedFormat;

  return queryMatch && roleMatch && stageMatch && formatMatch;
}

function updateCards() {
  let visibleCount = 0;

  cards.forEach((card) => {
    const isMatch = matchesCard(card);
    card.classList.toggle("partner-card--hidden", !isMatch);
    if (isMatch) {
      visibleCount += 1;
    }
  });

  resultCounter.textContent = `Найдено профилей: ${visibleCount}`;
  emptyState.hidden = visibleCount !== 0;
}

function resetFilters() {
  finderForm.reset();
  updateCards();
}

function handleWaitlistSubmit(event) {
  event.preventDefault();
  const email = emailInput.value.trim();

  if (!email || !email.includes("@")) {
    ctaMessage.textContent = "Введите корректный email.";
    ctaMessage.classList.remove("cta__message--success");
    return;
  }

  ctaMessage.textContent = "Готово. Приглашение отправлено на ваш email.";
  ctaMessage.classList.add("cta__message--success");
  waitlistForm.reset();
}

function setupRevealAnimation() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

if (navToggle) {
  navToggle.addEventListener("click", toggleMenu);
}

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 820) {
    closeMenu();
  }
});

if (finderForm) {
  finderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    updateCards();
  });
}

[searchInput, roleSelect, stageSelect, formatSelect].forEach((control) => {
  if (control) {
    control.addEventListener("input", updateCards);
    control.addEventListener("change", updateCards);
  }
});

if (resetFiltersButton) {
  resetFiltersButton.addEventListener("click", resetFilters);
}

if (waitlistForm) {
  waitlistForm.addEventListener("submit", handleWaitlistSubmit);
}

setupRevealAnimation();
updateCards();
