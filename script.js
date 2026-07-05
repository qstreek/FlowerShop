const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const menuLinks = document.querySelectorAll(".nav-links a, .nav-actions a");
const revealNodes = document.querySelectorAll(".reveal");
const chipGroups = document.querySelectorAll("[data-chip-group]");
const favorites = document.querySelectorAll(".favorite");
const form = document.querySelector("[data-order-form]");
const formStatus = document.querySelector("[data-form-status]");

const syncHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

menuToggle.addEventListener("click", () => {
  document.body.classList.toggle("menu-open");
});

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealNodes.forEach((node) => revealObserver.observe(node));

chipGroups.forEach((group) => {
  group.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    group.querySelectorAll(".chip").forEach((item) => item.classList.remove("is-active"));
    chip.classList.add("is-active");
  });
});

favorites.forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("is-active");
    button.textContent = button.classList.contains("is-active") ? "♥" : "♡";
  });
});

document.querySelectorAll(".magnet").forEach((button) => {
  button.addEventListener("mousemove", (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.06}px, ${y * 0.08}px) scale(1.03)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "";
  });
});

if (form) {
  const completeOrder = (event) => {
    event.preventDefault();
    formStatus.textContent = "Заявка готова к отправке. Флорист свяжется с вами совсем скоро.";
    form.reset();
  };

  form.addEventListener("submit", completeOrder);

  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.addEventListener("click", (event) => {
    if (form.checkValidity()) {
      completeOrder(event);
    }
  });
}
