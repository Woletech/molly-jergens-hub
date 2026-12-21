// MOLLY JERGENS HUB LTD — starter interactions
// Replace the email below with your official company email before launch.
const COMPANY_EMAIL = "adewoleadegbemiro7@gmail.com";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle?.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Website enquiry — ${data.get("division")}`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nContact: ${data.get("contact")}\nArea: ${data.get("division")}\n\nMessage:\n${data.get("message")}`
  );
  if (COMPANY_EMAIL === "YOUR-EMAIL@example.com") {
    document.getElementById("formNote").textContent =
      "Before using this form, open script.js and replace YOUR-EMAIL@example.com with your official company email.";
    return;
  }
  window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;
});
