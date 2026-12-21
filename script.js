
// MOLLY JERGENS HUB LTD — starter interactions
const COMPANY_EMAIL = "adewoleadegbemiro7@gmail.com";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle?.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

mainNav?.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  })
);

document.getElementById("year").textContent =
  new Date().getFullYear();

document.getElementById("contactForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const data = new FormData(event.currentTarget);

  const subject = encodeURIComponent(
    `Website enquiry — ${data.get("division")}`
  );

  const body = encodeURIComponent(
    `Name: ${data.get("name")}\n` +
    `Contact: ${data.get("contact")}\n` +
    `Area: ${data.get("division")}\n\n` +
    `Message:\n${data.get("message")}`
  );

  window.location.href =
    `mailto:${adewoleadegbemiro7@gmail.com}?subject=${subject}&body=${body}`;
});

